import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const supabaseUrl = 'https://ofphlbjaawobbmgfegxe.supabase.co';

const supabaseKey = 'sb_publishable_54ZGORSesv8-RBoGrf1cYw_sztWLePz';

export const supabase = createClient(
    supabaseUrl,
    supabaseKey
);