
import { supabase } from './supabase.js';

async function checkAdminAccess() {
    // Check logged-in user
    const { data: { user }, error } =
        await supabase.auth.getUser();

    if (error || !user) {
        window.location.href = './login.html';
        return;
    }

    // Check if user is an authorized admin
    const { data: admin, error: adminError } =
        await supabase
            .from('admins')
            .select('id')
            .eq('id', user.id)
            .maybeSingle();

    if (adminError) {
        console.error('Admin verification error:', adminError);
        document.body.textContent =
            'Unable to verify administrator access. Please try again.';
        return;
    }

    if (!admin) {
        await supabase.auth.signOut();
        window.location.href = './login.html';
        return;
    }

    // Authorized admin
    console.log('Admin access granted:', user.email);

    document.getElementById('adminEmail').textContent =
        user.email;
}

// Logout function
async function logoutAdmin() {
    const { error } = await supabase.auth.signOut();

    if (error) {
        alert('Logout failed: ' + error.message);
        return;
    }

    window.location.href = './login.html';
}

// Connect logout button
document.getElementById('logoutButton')
    ?.addEventListener('click', logoutAdmin);

// Run admin verification
checkAdminAccess();
