import type { NextApiRequest, NextApiResponse } from 'next';
import { createClient } from '@supabase/supabase-js';
import { URL } from 'url';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  console.log('[test-supabase] env: hasUrl=', !!SUPABASE_URL, 'hasServiceKey=', !!SUPABASE_SERVICE_ROLE_KEY);

  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    console.error('[test-supabase] Missing env vars');
    return res.status(500).json({ error: 'Missing Supabase env vars on the server. Check .env.local and restart dev server.' });
  }

  // Log just the host part (safe)
  try {
    const host = new URL(SUPABASE_URL).host;
    console.log('[test-supabase] Supabase host:', host);
  } catch (e) {
    console.warn('[test-supabase] Could not parse SUPABASE_URL');
  }

  // Quick network check to the Supabase URL (will show if fetch itself fails)
  try {
    const r = await fetch(SUPABASE_URL, { method: 'GET' });
    console.log('[test-supabase] basic fetch status:', r.status);
  } catch (fetchErr) {
    console.error('[test-supabase] basic fetch failed:', fetchErr);
    // Return the error message so you can paste it here
    return res.status(500).json({ error: `basic fetch failed: ${String(fetchErr)}` });
  }

  // If network check passed, try the Supabase client call
  try {
    const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const { data, error } = await supabaseAdmin.from('clinics').select('*').limit(10);
    if (error) {
      console.error('[test-supabase] supabase error:', error);
      return res.status(500).json({ error: error.message });
    }
    return res.status(200).json({ clinics: data ?? [] });
  } catch (err: any) {
    console.error('[test-supabase] unexpected error:', err);
    return res.status(500).json({ error: String(err) });
  }
}