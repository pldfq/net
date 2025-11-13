import { createClient } from '@supabase/supabase-js'

// 请替换为你的 Supabase 项目 URL 和 API Key
// 你可以在 Supabase 项目设置中找到这些信息
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'YOUR_SUPABASE_URL'
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'YOUR_SUPABASE_ANON_KEY'

export const supabase = createClient(supabaseUrl, supabaseKey)

