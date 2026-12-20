
import { createClient } from
'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm';

const SUPABASE_URL =
    'https://ofphlbjaawobbmgfegxe.supabase.co';

const SUPABASE_KEY =
    'sb_publishable_54ZGORSesv8-RBoGrf1cYw_sztWLePz';

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
