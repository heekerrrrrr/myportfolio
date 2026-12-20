const SUPABASE_URL =
  "https://ofphlbjaawobbmgfegxe.supabase.co/rest/v1/";

const SUPABASE_KEY =
  "sb_publishable_54ZGORSesv8-RBoGrf1cYw_sztWLePz";

const supabaseClient =
  window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );