
import { supabase } from './supabase.js';

const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    message.textContent = 'Logging in...';

    try {
        // Step 1: Authenticate user
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            message.textContent = error.message;
            return;
        }

        // Step 2: Check administrator authorization
        const { data: admin, error: adminError } = await supabase
            .from('admins')
            .select('id')
            .eq('id', data.user.id)
            .maybeSingle();

        if (adminError) {
            console.error(adminError);
            await supabase.auth.signOut();
            message.textContent = 'Unable to verify admin access.';
            return;
        }

        // Step 3: Reject non-admin users
        if (!admin) {
            await supabase.auth.signOut();
            message.textContent = 'You are not authorized as an admin.';
            return;
        }

        // Step 4: Redirect authorized admin
        message.textContent = 'Login successful! Redirecting...';

        window.location.href = './admin_dashboard.html';

    } catch (error) {
        console.error(error);
        message.textContent = 'Something went wrong. Please try again.';
    }
});
