import type { NextApiRequest, NextApiResponse } from 'next';
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error('Missing Supabase server env vars');
}

const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false },
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET' && req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';

  if (!token) return res.status(401).json({ error: 'Missing access token' });

  try {
    const { data: userData, error: userErr } = await supabaseAdmin.auth.getUser(token);
    if (userErr || !userData?.user) {
      return res.status(401).json({ error: userErr?.message || 'Invalid token' });
    }
    const authUid = userData.user.id;

    const { data: staffRows, error: staffErr } = await supabaseAdmin
      .from('staff')
      .select('clinic_id')
      .eq('auth_uid', authUid)
      .limit(1);

    if (staffErr) return res.status(500).json({ error: staffErr.message });
    if (!staffRows || staffRows.length === 0) return res.status(403).json({ error: 'No staff record' });

    const clinic_id = staffRows[0].clinic_id;

    if (req.method === 'GET') {
      const { data: patients, error: patientsErr } = await supabaseAdmin
        .from('patients')
        .select('id, first_name, last_name, phone, email, opted_out, created_at, pms_patient_num, dob')
        .eq('clinic_id', clinic_id)
        .order('created_at', { ascending: false })
        .limit(200);

      if (patientsErr) return res.status(500).json({ error: patientsErr.message });
      return res.status(200).json({ patients: patients ?? [] });
    }

    // POST - create patient
    const { first_name, last_name, phone, email, pms_patient_num, dob } = req.body ?? {};
    if (!first_name && !last_name) return res.status(400).json({ error: 'Provide at least first_name or last_name' });

    const insertPayload = {
      clinic_id,
      first_name: first_name ?? null,
      last_name: last_name ?? null,
      phone: phone ?? null,
      email: email ?? null,
      pms_patient_num: pms_patient_num ?? null,
      dob: dob ?? null,
    };

    const { data: inserted, error: insertErr } = await supabaseAdmin
      .from('patients')
      .insert(insertPayload)
      .limit(1)
      .select();

    if (insertErr) return res.status(500).json({ error: insertErr.message });
    return res.status(200).json({ patient: (inserted && inserted[0]) ?? null });
  } catch (err: any) {
    return res.status(500).json({ error: String(err) });
  }
}