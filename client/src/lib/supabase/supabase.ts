import { createClient } from "@supabase/supabase-js"

const supabaseKey = import.meta.env.VITE_SUPABASE_KEY || ""

const supabase = createClient("https://bkoudaqipewgtrvrlayz.supabase.co", supabaseKey)

export { supabase }
