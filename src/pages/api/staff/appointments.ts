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
    if (userErr || !userData?.user) return res.status(401).json({ error: userErr?.message || 'Invalid token' });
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
      const { data: appointments, error: apptErr } = await supabaseAdmin
        .from('appointments')
        .select('id, patient_id, pms_appointment_id, start_at, end_at, status, source, metadata, created_at')
        .eq('clinic_id', clinic_id)
        .order('start_at', { ascending: true })
        .limit(500);

      if (apptErr) return res.status(500).json({ error: apptErr.message });
      return res.status(200).json({ appointments: appointments ?? [] });
    }

    // POST - create appointment
    const { patient_id, start_at, status = 'booked', source = 'staff', metadata = {} } = req.body ?? {};
    if (!start_at) return res.status(400).json({ error: 'start_at is required (ISO timestamp)' });

    const payload = {
      clinic_id,
      patient_id: patient_id ?? null,
      start_at,
      status,
      source,
      metadata,
    };

    const { data: inserted, error: insertErr } = await supabaseAdmin
      .from('appointments')
      .insert(payload)
      .select()
      .limit(1);

    if (insertErr) return res.status(500).json({ error: insertErr.message });
    return res.status(200).json({ appointment: (inserted && inserted[0]) ?? null });
  } catch (err: any) {
    return res.status(500).json({ error: String(err) });
  }
}