import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zfybjmnxdkcsadecfbwq.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpmeWJqbW54ZGtjc2FkZWNmYndxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk2ODI5MjksImV4cCI6MjA3NTI1ODkyOX0.tvitcmnATiuao3pLYSlXQy6RDzkHCog9e29w0NbfZXY'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)