import type { NextApiRequest, NextApiResponse } from 'next';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error('Missing Supabase server env vars');
}

const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { email, full_name, clinic_id } = req.body ?? {};

  if (!email || !clinic_id) {
    return res.status(400).json({ error: 'Missing required fields: email, clinic_id' });
  }

  try {
    // generate a temporary password
    const tempPassword = crypto.randomBytes(12).toString('base64');

    // create the auth user (server-side, using service role key)
    const { data: userData, error: userError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password: tempPassword,
      user_metadata: { full_name },
    } as any); // cast because types vary across versions

    if (userError) {
      return res.status(500).json({ error: userError.message || userError });
    }

    const authUid = (userData as any)?.user?.id || (userData as any)?.id;
    if (!authUid) {
      return res.status(500).json({ error: 'Could not determine created user id' });
    }

    // insert into staff table
    const { error: insertError } = await supabaseAdmin
      .from('staff')
      .insert({
        auth_uid: authUid,
        clinic_id,
        email,
        full_name,
      });

    if (insertError) {
      return res.status(500).json({ error: insertError.message || insertError });
    }

    // Return the created user id and temporary password so you can sign in and change the password.
    return res.status(200).json({ auth_uid: authUid, tempPassword });
  } catch (err: any) {
    return res.status(500).json({ error: String(err) });
  }
}