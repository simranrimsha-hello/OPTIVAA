
'use client';
import React, { useEffect, useState } from 'react';
import { supabase } from '../../../lib/supabaseClient';

export default function Page() {
  const [user, setUser] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [patients, setPatients] = useState<any[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Patient form state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [emailField, setEmailField] = useState('');
  const [pmsNum, setPmsNum] = useState('');
  const [dob, setDob] = useState('');

  // Appointment state
  const [appointments, setAppointments] = useState<any[] | null>(null);
  const [apptError, setApptError] = useState<string | null>(null);
  const [apptPatientId, setApptPatientId] = useState('');
  const [apptStart, setApptStart] = useState('');

    useEffect(() => {
      const init = async () => {
        setLoading(true);
        const { data } = await supabase.auth.getUser();
        const currentUser = (data as any)?.user ?? null;
        setUser(currentUser);

        if (!currentUser) {
          setLoading(false);
          return;
        }

        await loadPatients();
        await loadAppointments();
        setLoading(false);
      };
      init();
      // eslint-disable-next-line
    }, []);

    const loadPatients = async () => {
      try {
        const session = await supabase.auth.getSession();
        const token = (session?.data?.session?.access_token) ?? '';
        if (!token) { setError('Missing access token'); return; }

        const resp = await fetch('/api/staff/patients', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await resp.json();
        if (!resp.ok) setError(json?.error || 'Failed to load patients');
        else setPatients(json.patients ?? []);
      } catch (e: any) {
        setError(String(e));
      }
    };

    const loadAppointments = async () => {
      try {
        const session = await supabase.auth.getSession();
        const token = (session?.data?.session?.access_token) ?? '';
        if (!token) { setApptError('Missing access token'); return; }

        const resp = await fetch('/api/staff/appointments', {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await resp.json();
        if (!resp.ok) setApptError(json?.error || 'Failed to load appointments');
        else setAppointments(json.appointments ?? []);
      } catch (e: any) {
        setApptError(String(e));
      }
    };

    const signOut = async () => {
      await supabase.auth.signOut();
      window.location.href = '/';
    };

    const onAddPatient = async (e: React.FormEvent) => {
      e.preventDefault();
      setError(null);

      try {
        const session = await supabase.auth.getSession();
        const token = (session?.data?.session?.access_token) ?? '';
        if (!token) { setError('Missing token'); return; }

        const body = { first_name: firstName, last_name: lastName, phone, email: emailField, pms_patient_num: pmsNum, dob: dob || null };
        const resp = await fetch('/api/staff/patients', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify(body),
        });
        const json = await resp.json();
        if (!resp.ok) {
          setError(json?.error || 'Failed to add patient');
          return;
        }
        setFirstName(''); setLastName(''); setPhone(''); setEmailField(''); setPmsNum(''); setDob('');
        await loadPatients();
      } catch (e: any) {
        setError(String(e));
      }
    };

    const onAddAppointment = async (e: React.FormEvent) => {
      e.preventDefault();
      setApptError(null);

      try {
        const session = await supabase.auth.getSession();
        const token = (session?.data?.session?.access_token) ?? '';
        if (!token) { setApptError('Missing token'); return; }

        const body = {
          patient_id: apptPatientId || null,
          start_at: apptStart,
          status: 'booked',
          source: 'staff',
          metadata: {},
        };
        const resp = await fetch('/api/staff/appointments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify(body),
        });
        const json = await resp.json();
        if (!resp.ok) {
          setApptError(json?.error || 'Failed to add appointment');
          return;
        }
        setApptPatientId('');
        setApptStart('');
        await loadAppointments();
      } catch (e: any) {
        setApptError(String(e));
      }
    };

    if (loading) return <main style={{ padding: 24 }}>Loading...</main>;

    return (
      <main style={{ padding: 24 }}>
        <h2>Staff dashboard</h2>

        {user ? (
          <div>
            <p>Signed in as: <strong>{user.email}</strong></p>
            <p>UID: {user.id}</p>

            <div style={{ marginTop: 16 }}>
              <button onClick={signOut} style={{ padding: '8px 12px' }}>Sign out</button>
            </div>

            {/* Patient Management */}
            <section style={{ marginTop: 28 }}>
              <h3>Patients</h3>
              {error && <p style={{ color: 'salmon' }}>{error}</p>}
              <form
                onSubmit={onAddPatient}
                style={{
                  marginBottom: 32,
                  maxWidth: 420,
                  background: 'rgba(255,255,255,0.04)',
                  borderRadius: 14,
                  padding: 24,
                  boxShadow: '0 2px 12px 0 rgba(0,0,0,0.07)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <h4 style={{ margin: '0 0 16px 0', color: '#06b6d4', fontWeight: 600 }}>Add New Patient</h4>
                <div style={{ display: 'grid', gap: 14 }}>
                  <input placeholder="First name" value={firstName} onChange={e => setFirstName(e.target.value)} style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #222c3a', background: '#101a28', color: '#fff', fontSize: 15 }} />
                  <input placeholder="Last name" value={lastName} onChange={e => setLastName(e.target.value)} style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #222c3a', background: '#101a28', color: '#fff', fontSize: 15 }} />
                  <input placeholder="Phone" value={phone} onChange={e => setPhone(e.target.value)} style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #222c3a', background: '#101a28', color: '#fff', fontSize: 15 }} />
                  <input placeholder="Email" value={emailField} onChange={e => setEmailField(e.target.value)} style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #222c3a', background: '#101a28', color: '#fff', fontSize: 15 }} />
                  <input placeholder="PMS patient number" value={pmsNum} onChange={e => setPmsNum(e.target.value)} style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #222c3a', background: '#101a28', color: '#fff', fontSize: 15 }} />
                  <input type="date" placeholder="DOB" value={dob} onChange={e => setDob(e.target.value)} style={{ padding: '10px 12px', borderRadius: 8, border: '1px solid #222c3a', background: '#101a28', color: '#fff', fontSize: 15 }} />
                  <button type="submit" style={{ padding: '10px 0', borderRadius: 8, background: 'linear-gradient(90deg,#06b6d4,#0ea5a0)', color: '#101a28', fontWeight: 700, fontSize: 16, border: 'none', marginTop: 8, cursor: 'pointer', transition: 'background .15s' }}>Add patient</button>
                </div>
              </form>
              <div style={{ display: 'grid', gap: 18 }}>
                {patients === null ? (
                  <div style={{height: 32}}></div>
                ) : patients.length === 0 ? (
                  <p>No patients yet.</p>
                ) : (
                  patients.map(p => (
                    <div
                      key={p.id}
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        borderRadius: 12,
                        padding: '18px 20px',
                        boxShadow: '0 2px 8px 0 rgba(0,0,0,0.06)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 4,
                      }}
                    >
                      <div style={{ fontWeight: 600, fontSize: 18, color: '#fff' }}>
                        {p.first_name ?? ''} {p.last_name ?? ''}
                      </div>
                      {p.email && <div style={{ color: '#9eeaf9', fontSize: 15 }}>{p.email}</div>}
                      {p.phone && <div style={{ color: '#b5e0c7', fontSize: 15 }}>{p.phone}</div>}
                      <div style={{ fontSize: 12, color: '#bbb', marginTop: 4 }}>
                        Added: {new Date(p.created_at).toLocaleString()}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Appointment Management */}
            <section style={{ marginTop: 40 }}>
              <h3>Appointments</h3>
              {apptError && <p style={{ color: 'salmon' }}>{apptError}</p>}
              <form
                onSubmit={onAddAppointment}
                style={{
                  marginBottom: 24,
                  maxWidth: 420,
                  background: 'rgba(255,255,255,0.04)',
                  borderRadius: 14,
                  padding: 24,
                  boxShadow: '0 2px 12px 0 rgba(0,0,0,0.07)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <h4 style={{ margin: '0 0 16px 0', color: '#06b6d4', fontWeight: 600 }}>Add Appointment</h4>
                <div style={{ display: 'grid', gap: 14 }}>
                  <select
                    value={apptPatientId}
                    onChange={e => setApptPatientId(e.target.value)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 8,
                      border: '1px solid #222c3a',
                      background: '#101a28',
                      color: '#fff',
                      fontSize: 15,
                    }}
                  >
                    <option value="">Select patient</option>
                    {patients && patients.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.first_name} {p.last_name} ({p.email || p.phone})
                      </option>
                    ))}
                  </select>
                  <input
                    type="datetime-local"
                    placeholder="Start time"
                    value={apptStart}
                    onChange={e => setApptStart(e.target.value)}
                    style={{
                      padding: '10px 12px',
                      borderRadius: 8,
                      border: '1px solid #222c3a',
                      background: '#101a28',
                      color: '#fff',
                      fontSize: 15,
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      padding: '10px 0',
                      borderRadius: 8,
                      background: 'linear-gradient(90deg,#06b6d4,#0ea5a0)',
                      color: '#101a28',
                      fontWeight: 700,
                      fontSize: 16,
                      border: 'none',
                      marginTop: 8,
                      cursor: 'pointer',
                      transition: 'background .15s',
                    }}
                  >
                    Add appointment
                  </button>
                </div>
              </form>
              <div style={{ display: 'grid', gap: 18 }}>
                {appointments === null ? (
                  <div style={{height: 32}}></div>
                ) : appointments.length === 0 ? (
                  <p>No appointments yet.</p>
                ) : (
                  appointments.map(a => (
                    <div
                      key={a.id}
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        borderRadius: 12,
                        padding: '16px 18px',
                        boxShadow: '0 2px 8px 0 rgba(0,0,0,0.06)',
                        border: '1px solid rgba(255,255,255,0.08)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 4,
                      }}
                    >
                      <div style={{ fontWeight: 600, fontSize: 16, color: '#fff' }}>
                        {patients?.find(p => p.id === a.patient_id)?.first_name ?? ''} {patients?.find(p => p.id === a.patient_id)?.last_name ?? ''}
                      </div>
                      <div style={{ color: '#b5e0c7', fontSize: 15 }}>
                        {a.start_at && `Start: ${new Date(a.start_at).toLocaleString()}`}
                      </div>
                      <div style={{ fontSize: 13, color: '#bbb', marginTop: 2 }}>
                        Status: {a.status}
                      </div>
                      <button
                        style={{
                          marginTop: 8,
                          padding: '6px 10px',
                          borderRadius: 6,
                          background: '#06b6d4',
                          color: '#101a28',
                          border: 'none',
                          cursor: 'pointer',
                          fontWeight: 600,
                        }}
                        onClick={async () => {
                          const patient = patients?.find(p => p.id === a.patient_id);
                          if (!patient?.phone) {
                            alert('No phone number for this patient.');
                            return;
                          }
                          const resp = await fetch('/api/webhooks/sms', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              to: patient.phone,
                              message: `Reminder: You have an appointment at ${new Date(a.start_at).toLocaleString()}.`,
                            }),
                          });
                          const json = await resp.json();
                          if (resp.ok) alert('SMS sent!');
                          else alert('Failed to send SMS: ' + (json.error || 'Unknown error'));
                        }}
                      >
                        Send SMS Reminder
                      </button>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        ) : (
          <p>You are not signed in. <a href="/staff/login">Sign in</a></p>
        )}
      
      </main>
    );
  }