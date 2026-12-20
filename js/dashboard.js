import { supabase } from './supabase.js';

async function checkAdminAccess() {

    const { data: { user }, error } =
        await supabase.auth.getUser();

    if (error || !user) {
        window.location.href = './login.html';
        return;
    }

    const { data: admin, error: adminError } =
        await supabase
            .from('admin_users')
            .select('user_id')
            .eq('user_id', user.id)
            .maybeSingle();

    if (adminError || !admin) {
        console.error(adminError);
        await supabase.auth.signOut();
        window.location.href = './login.html';
        return;
    }

    document.getElementById('adminEmail').textContent =
        user.email;
}

async function logoutAdmin() {

    await supabase.auth.signOut();

    window.location.href = './login.html';
}

document.getElementById('logoutButton')
    ?.addEventListener('click', logoutAdmin);

checkAdminAccess();

