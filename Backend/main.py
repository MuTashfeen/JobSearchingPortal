import io
import os
import re
import json
import tempfile
from fastapi import FastAPI, HTTPException, UploadFile, File
from pydantic import BaseModel, Field
from openai import AsyncOpenAI
from datetime import datetime, UTC
from uuid import uuid4
import pdfplumber
from docx import Document
import httpx
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from agents import function_tool, Agent, Runner, OpenAIChatCompletionsModel, ModelSettings

load_dotenv()

# --- API Keys ---
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
GOOGLE_CX = os.getenv("GOOGLE_CX")

# Check if API key is loaded
if not GEMINI_API_KEY:
    print("WARNING: GEMINI_API_KEY not found in environment variables!")

client = AsyncOpenAI(
    api_key=GEMINI_API_KEY,
    base_url="https://generativelanguage.googleapis.com/v1beta/openai/"
)

# --- Initialize FastAPI ---
app = FastAPI(
    title="DACA Chatbot API",
    description="A FastAPI-based API for job search and ATS analysis.",
    version="0.1.0",
)

# --- CORS ---
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Models ---
class Metadata(BaseModel):
    timestamp: datetime = Field(default_factory=lambda: datetime.now(UTC))
    session_id: str = Field(default_factory=lambda: str(uuid4()))

class Message(BaseModel):
    user_id: str
    text: str
    metadata: Metadata | None = None
    tags: list[str] | None = None

class Response(BaseModel):
    user_id: str
    reply: str
    metadata: Metadata

# ---------- Tools ----------
@function_tool
def get_current_time() -> str:
    """Returns current UTC time."""
    return datetime.now(UTC).strftime("%Y-%m-%d %H:%M:%S UTC")

@function_tool
async def google_job_search(query: str, location: str = "Karachi, Pakistan") -> str:
    """Search Google Jobs."""
    if not GOOGLE_API_KEY or not GOOGLE_CX:
        raise HTTPException(status_code=500, detail="Google API key or CX missing")

    url = "https://www.googleapis.com/customsearch/v1"
    params = {"q": f"{query} jobs in {location}", "key": GOOGLE_API_KEY, "cx": GOOGLE_CX, "num": 5}

    async with httpx.AsyncClient() as http:
        resp = await http.get(url, params=params)
        if resp.status_code != 200:
            raise HTTPException(status_code=resp.status_code, detail=resp.text)
        data = resp.json()

    if "items" not in data:
        return "⚠️ No job results found."

    jobs_md = "### 🔎 Top Job Listings\n\n"
    for i, item in enumerate(data["items"], 1):
        title = item.get("title", "No Title")
        link = item.get("link", "#")
        snippet = item.get("snippet", "No description available")
        jobs_md += f"**{i}. {title}**\n_{snippet}_\n[👉 Apply Here]({link})\n\n"
    return jobs_md

# ---------- ATS Score Function ----------
def calculate_ats_score(parsed_data: dict) -> int:
    """
    Simple ATS score based on presence of fields in parsed resume.
    Returns a score out of 100.
    """
    if not parsed_data:
        return 0

    fields = ["name", "email", "phone", "education", "skills", "experience", "projects", "summary"]
    filled_count = sum(1 for f in fields if parsed_data.get(f))
    score = int((filled_count / len(fields)) * 100)
    return score

# --- Add this function to call the agent when needed ---

async def get_course_recommendations(parsed_data: dict, ats_score: int) -> list[str]:
    """
    If ATS score is less than 86, use an LLM to suggest relevant online courses
    based on the skills and experience in the resume.
    """
    if ats_score >= 86:
        return []

    # Combine relevant resume sections for context
    skills = parsed_data.get("skills", "Not provided")
    experience = parsed_data.get("experience", "Not provided")
    summary = parsed_data.get("summary", "Not provided")

    # Create a concise prompt for the agent
    resume_context = (
        f"Here is a summary of a resume:\n"
        f"**Summary/Objective:** {summary}\n"
        f"**Skills:** {skills}\n"
        f"**Experience:** {experience}\n\n"
        "Based on this, suggest some online courses to improve the candidate's profile."
    )

    # ✅ Initialize llm_output to prevent the unbound variable warning
    llm_output = ""
    try:
        # Run the agent
        result = await Runner.run(course_recommender_agent, input=resume_context)
        llm_output = result.final_output

        # Clean and parse the JSON output from the LLM
        clean_output = re.sub(r"^```json|```$", "", llm_output.strip(), flags=re.MULTILINE).strip()
        
        # Load the string as a Python list
        courses = json.loads(clean_output)
        
        # Ensure it's a list of strings
        if isinstance(courses, list) and all(isinstance(c, str) for c in courses):
            return courses
        else:
            return [] # Return empty if format is incorrect

    except (json.JSONDecodeError, TypeError) as e:
        print(f"Error decoding course recommendations: {e}")
        # Fallback: if JSON fails, try to split by newline
        if llm_output:
            return [line.strip("- ").strip() for line in llm_output.split('\n') if line.strip()]
        return []
    except Exception as e:
        print(f"An unexpected error occurred during course recommendation: {e}")
        return []

# ---------- Agents ----------
model = OpenAIChatCompletionsModel(model="gemini-2.0-flash", openai_client=client)

chat_agent = Agent(
    name="Job Searching Agent",
    instructions=  "You are a professional job search assistant. "
        "When a user asks about jobs, extract the **role**, **location**, and optionally **skills or experience**. "
        "Then call the `google_job_search` tool using the extracted role and location. "
        "After receiving the results, summarize and clean them into **short, readable listings** "
        "with the following format for each job:\n\n"
        "💼 **{Job Title} – {Company} ({Location})**\n"
        "{Short description of what the job involves}\n"
        "🔗 [Apply Here]({Job Link})\n\n"
        "Only return 5–7 of the most relevant results. Avoid generic site summaries, job board counts, or unrelated info. "
        "Do NOT return JSON. Do NOT include words like 'Python.org' or 'Indeed.com' unless they are the actual employer.",
    model=model,
    model_settings=ModelSettings(temperature=0.9, max_tokens=1000),
    tools=[get_current_time, google_job_search],
)

cv_agent_model = OpenAIChatCompletionsModel(
    model="gemini-2.5-flash-lite",
    openai_client=client
)

cv_agent = Agent(
    name="CV Parsing Agent",
    instructions=(
        "You are a professional ATS and resume parsing assistant. "
        "Given raw extracted text from a resume, extract structured information such as "
        "name, email, phone, education, skills, experience, projects, and summary. "
        "If data is missing, leave fields empty rather than guessing. "
        "Return output in clean JSON format."
    ),
    model=cv_agent_model,
    model_settings=ModelSettings(temperature=0.3, max_tokens=1000),
    tools=[get_current_time]
)

# --- Add this new Agent for Course Recommendations ---

course_recommender_model = OpenAIChatCompletionsModel(
    model="gemini-2.5-flash",
    openai_client=client
)


course_recommender_agent = Agent(
    name="Course Recommendation Agent",
    instructions=(
        "You are a professional career advisor. Based on the provided resume text, "
        "identify key skills that are mentioned but could be strengthened with a formal certification, "
        "or identify skills that are completely missing for a typical role in this field. "
        "Then, recommend 3 to 5 specific online courses from platforms like Coursera, Udemy, or LinkedIn Learning. "
        "Your response **must be a valid JSON array of strings**. Each string should be a course title. "
        "For example: [\"Advanced Python for Data Science\", \"React - The Complete Guide (incl Hooks, React Router, Redux)\"]"
    ),
    model=course_recommender_model,
    model_settings=ModelSettings(temperature=0.7, max_tokens=800),
    tools=[], # No tools needed for this agent
)

# ---------- Routes ----------
@app.get("/")
async def root():
    return {"message": "Welcome to DACA Chatbot API"}

@app.get("/users/{user_id}")
async def get_user(user_id: str, role: str | None = None):
    return {"user_id": user_id, "role": role or "guest"}

@app.post("/chat/", response_model=Response)
async def chat(message: Message):
    """
    Chat endpoint that processes user messages through the job search agent.
    """
    try:
        if not message.text.strip():
            raise HTTPException(status_code=400, detail="Message text cannot be empty")
        
        print(f"[CHAT] Received message from user {message.user_id}: {message.text}")
        
        # Run the chat agent
        result = await Runner.run(chat_agent, input=message.text)
        
        print(f"[CHAT] Agent response: {result.final_output[:100]}...")
        
        return Response(
            user_id=message.user_id, 
            reply=result.final_output, 
            metadata=Metadata()
        )
    
    except HTTPException:
        raise
    except Exception as e:
        print(f"[CHAT ERROR] {type(e).__name__}: {str(e)}")
        import traceback
        traceback.print_exc()
        raise HTTPException(
            status_code=500, 
            detail=f"Chat processing failed: {str(e)}"
        )

# -- ---------- Resume Analysis ----------
# -- ---------- Resume Analysis ----------
@app.post("/resume/analysis")
async def resume_analysis(file: UploadFile = File(...)):
    if not file.filename or not file.filename.lower().endswith(('.pdf', '.docx')):
        raise HTTPException(status_code=400, detail="A valid PDF or DOCX file is required.")

    # --- Step 1: Extract text (No changes here) ---
    text_content = ""
    file_bytes = await file.read()

    if file.filename.lower().endswith('.pdf'):
        with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text_content += page_text + "\n"
    else:  # .docx
        doc = Document(io.BytesIO(file_bytes))
        for para in doc.paragraphs:
            text_content += para.text + "\n"

    if not text_content.strip():
        raise HTTPException(status_code=400, detail="Could not extract text from the uploaded resume.")

    # --- Steps 2, 3, 4 & 5 (Parsing and Scoring) ---
    parsed_dict = {}
    ats_score = 0
    flaws = [] # We'll add flaws/suggestions later
    recommended_courses = []

    try:
        llm_result = await Runner.run(
            cv_agent,
            input=f"Extract structured resume data (name, email, phone, education, skills, experience, projects, summary) from the following text:\n{text_content}"
        )
        structured_output = llm_result.final_output
        structured_output_clean = re.sub(r"^```json|```$", "", structured_output.strip(), flags=re.MULTILINE).strip()
        parsed_dict = json.loads(structured_output_clean)
        ats_score = calculate_ats_score(parsed_dict)

        # --- ✅ NEW: Step 6: Get Course Recommendations ---
        recommended_courses = await get_course_recommendations(parsed_dict, ats_score)

        # (Optional) You can create another agent to find flaws
        # For now, we'll use a placeholder
        if ats_score < 75:
            flaws.append("Consider adding a more detailed project section.")
        if "summary" not in parsed_dict or not parsed_dict["summary"]:
             flaws.append("A professional summary is missing. Add one to the top of your resume.")


    except Exception as e:
        print(f"LLM processing error: {e}")
        raise HTTPException(status_code=500, detail=f"Failed to process resume: {e}")

    # --- Step 7: Return the final, combined response ---
    return {
        "status": "success",
        "message": "Resume analyzed successfully.",
        "ats_score": ats_score,
        "flaws": flaws, # Add flaws to the response
        "recommended_courses": recommended_courses, # ✅ Add courses to the response
        "llm_structured_output": parsed_dict,
    }