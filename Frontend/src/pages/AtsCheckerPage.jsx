import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FiUpload,
  FiFileText,
  FiTrendingUp,
  FiAlertCircle,
  FiBookOpen,
} from "react-icons/fi";

const AtsCheckerPage = () => {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showCourses, setShowCourses] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null); // Reset results on new file selection
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Please upload a resume first.");

    setLoading(true);
    setResult(null);
    setShowCourses(false); // Hide courses on new analysis

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("http://127.0.0.1:8000/resume/analysis", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Analysis failed. The server might be down.");

      const data = await res.json();
      setResult(data);

      // ✅ Automatically show courses if the score is low
      if (data.ats_score < 86 && data.recommended_courses?.length > 0) {
        setShowCourses(true);
      }

    } catch (err) {
      console.error(err);
      alert("Failed to analyze resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full px-4 py-10 bg-gray-50 dark:bg-dark-bg text-gray-800 dark:text-gray-100">
      <motion.div
        className="max-w-3xl w-full bg-white dark:bg-dark-bg-secondary shadow-lg rounded-2xl p-8 border border-gray-200 dark:border-gray-700"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="py-2 text-3xl font-bold justify-center gap-2 flex items-center bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
          <FiFileText className="text-indigo-500" /> ATS Resume Analyzer
        </h1>

        <p className="text-center text-gray-600 dark:text-gray-400 mt-2 mb-6">
          Upload your resume to see your ATS score and get instant feedback.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
          <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-indigo-400 hover:bg-indigo-50 dark:hover:bg-gray-800 cursor-pointer rounded-xl transition">
            <FiUpload className="text-4xl text-indigo-500 mb-2" />
            <span className="text-gray-600 dark:text-gray-300 text-center px-2">
              {file ? file.name : "Click or drop your resume here (.pdf, .docx)"}
            </span>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          <button
            type="submit"
            disabled={loading || !file}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 py-3 rounded-lg shadow transition disabled:bg-gray-400 disabled:cursor-not-allowed mt-4"
          >
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
        </form>

        {/* --- Results Section --- */}
        {result && (
          <motion.div
            className="mt-8 space-y-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {/* ATS Score */}
            <div className="bg-green-50 dark:bg-gray-800 p-5 rounded-lg border border-green-200 dark:border-green-700">
              <h2 className="flex items-center gap-3 text-green-800 dark:text-green-300 text-xl font-semibold">
                <FiTrendingUp /> ATS Compatibility Score
              </h2>
              <p className="text-4xl mt-2 font-bold text-green-700 dark:text-green-200">
                {result.ats_score !== undefined ? `${result.ats_score}%` : "Not Available"}
              </p>
            </div>
            
            {/* ✅ NEW: Course Recommendations Section (Conditionally Rendered) */}
            {result.ats_score < 86 &&
              result.recommended_courses &&
              result.recommended_courses.length > 0 && (
                <motion.div
                  className="bg-blue-50 dark:bg-gray-800 p-5 rounded-lg border border-blue-200 dark:border-blue-700"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h2 className="flex items-center gap-3 text-blue-800 dark:text-blue-300 text-xl font-semibold">
                    <FiBookOpen /> Course Recommendations
                  </h2>
                  <p className="text-sm mt-1 text-blue-700 dark:text-blue-200">
                    Your score is below 86%. These courses could help boost your profile:
                  </p>
                  <ul className="list-disc list-inside ml-2 mt-3 space-y-2 text-blue-900 dark:text-blue-100">
                    {result.recommended_courses.map((course, i) => (
                      <li key={i}>{course}</li>
                    ))}
                  </ul>
                </motion.div>
              )}

            {/* Resume Improvements */}
            {result.flaws && result.flaws.length > 0 && (
              <div className="bg-red-50 dark:bg-gray-800 p-5 rounded-lg border border-red-200 dark:border-red-700">
                <h2 className="flex items-center gap-3 text-red-800 dark:text-red-300 text-xl font-semibold">
                  <FiAlertCircle /> Resume Improvements
                </h2>
                <ul className="list-disc list-inside ml-2 mt-3 space-y-2 text-red-900 dark:text-red-100">
                  {result.flaws.map((flaw, i) => (
                    <li key={i}>{flaw}</li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default AtsCheckerPage;