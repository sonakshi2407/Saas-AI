import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

const supabase = createClient(supabaseUrl, supabaseKey);

async function testConnection() {
    console.log('Testing Supabase Connection...');
    console.log('URL:', supabaseUrl);

    const { data, error } = await supabase.auth.getSession();
    if (error) {
        console.error('Supabase Connection Error:', error.message);
    } else {
        console.log('Supabase Connection Successful');
    }

    // Check if we can sign up (this might fail if email confirmation is on)
    const testEmail = `test_${Date.now()}@example.com`;
    const testPassword = 'password123';

    console.log(`Attempting test signup: ${testEmail}`);
    const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: testEmail,
        password: testPassword,
    });

    if (signUpError) {
        console.error('Signup Error:', signUpError.message);
    } else {
        console.log('Signup Successful! User ID:', signUpData.user?.id);
        console.log('Identity Data:', signUpData.user?.identities);
    }
}

testConnection();
