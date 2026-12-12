import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://chwqqysjbngedahnebbf.supabase.co'
const supabaseKey = 'sb_publishable_HfvQqwoI01li_-OQlt2wAg_S1znu3x6'

export const supabase = createClient(supabaseUrl, supabaseKey)
