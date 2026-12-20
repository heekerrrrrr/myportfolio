
import { supabase } from './supabase.js';

const form = document.getElementById('loginForm');
const message = document.getElementById('message');

form.addEventListener('submit', async function(e) {
    e.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    message.textContent = 'Checking login...';

    try {
        // 1. Authenticate with Supabase
        const { data, error } =
            await supabase.auth.signInWithPassword({
                email,
                password
            });

        if (error) {
            message.textContent = 'Invalid login credentials.';
            return;
        }

        // 2. Check administrator authorization
        const { data: admin, error: adminError } =
            await supabase
                .from('admin_users')
                .select('user_id')
                .eq('user_id', data.user.id)
                .maybeSingle();

        if (adminError) {
            console.error('Admin check error:', adminError);

            await supabase.auth.signOut();

            message.textContent =
                'Unable to verify administrator access.';
            return;
        }

        // 3. Reject non-administrators
        if (!admin) {
            await supabase.auth.signOut();

            message.textContent =
                'Access denied. Administrator only.';
            return;
        }

        // 4. Redirect to your existing dashboard
        message.textContent = 'Login successful!';

        window.location.href = './admin_dashboard.html';

    } catch (err) {
        console.error(err);
        message.textContent =
            'Something went wrong. Please try again.';
    }
});

