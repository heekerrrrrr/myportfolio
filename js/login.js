
import { supabase } from './supabase.js';

const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    message.textContent = 'Logging in...';

    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            message.textContent = error.message;
            return;
        }

        const { data: admin, error: adminError } = await supabase
            .from('admins')
            .select('id')
            .eq('id', data.user.id)
            .maybeSingle();

        if (adminError) {
            console.error('Admin check error:', adminError);
            message.textContent = adminError.message;
            return;
        }

        if (!admin) {
            await supabase.auth.signOut();
            message.textContent = 'You are not authorized as an admin.';
            return;
        }

        window.location.href = './admin_dashboard.html';

    } catch (err) {
        console.error('Login error:', err);
        message.textContent = 'Something went wrong. Check the browser console.';
    }
});
