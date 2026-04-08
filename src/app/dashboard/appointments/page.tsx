"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

const statusColors: Record<string, string> = {
  confirmed: "#38a169",
  pending: "#e53e3e",
  no_show: "#b7791f",
  cancelled: "#718096",
  booked: "#3182ce", // Add color for 'booked' status
};


export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchAppointments() {
      setLoading(true);
      setError("");
      const { data, error } = await supabase
        .from("appointments")
        .select(`id, start_at, end_at, status, source, created_at, updated_at, patient_id, patients!appointments_patient_id_fkey(first_name, last_name)`);
      if (error) setError(error.message);
      else setAppointments(data || []);
      setLoading(false);
    }
    fetchAppointments();
  }, []);

  // Handler functions for Approve, Decline, and Delete
  async function handleApprove(id: string) {
    await supabase.from('appointments').update({ status: 'confirmed' }).eq('id', id);
    window.location.reload();
  }

  async function handleDecline(id: string) {
    await supabase.from('appointments').update({ status: 'cancelled' }).eq('id', id);
    window.location.reload();
  }

  async function handleDelete(id: string) {
    await supabase.from('appointments').delete().eq('id', id);
    window.location.reload();
  }

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 20 }}>Appointments</h1>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div style={{ color: 'red' }}>{error}</div>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 6px #0001', color: '#222' }}>
          <thead style={{ background: '#f6f8fa' }}>
            <tr>
              <th style={{ textAlign: 'left', padding: 12 }}>Patient</th>
              <th style={{ textAlign: 'left', padding: 12 }}>Start Time</th>
              <th style={{ textAlign: 'left', padding: 12 }}>Status</th>
              <th style={{ textAlign: 'left', padding: 12 }}>Source</th>
              <th style={{ textAlign: 'left', padding: 12 }}>Created At</th>
              <th style={{ textAlign: 'left', padding: 12 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.length === 0 ? (
              <tr><td colSpan={7} style={{ textAlign: 'center', padding: 24, color: '#888' }}>No appointments found.</td></tr>
            ) : (
              appointments.map((appt) => (
                <tr key={appt.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <td style={{ padding: 12 }}>{appt.patients ? `${appt.patients.first_name || ''} ${appt.patients.last_name || ''}`.trim() : '--'}</td>
                  <td style={{ padding: 12 }}>{appt.start_at ? new Date(appt.start_at).toLocaleString() : '--'}</td>
                  <td style={{ padding: 12, color: statusColors[(appt.status || '').toLowerCase()] || '#333', fontWeight: 600 }}>
                    {appt.status ? appt.status.charAt(0).toUpperCase() + appt.status.slice(1) : '--'}
                  </td>
                  <td style={{ padding: 12 }}>{appt.source || '--'}</td>
                  <td style={{ padding: 12 }}>{appt.created_at ? new Date(appt.created_at).toLocaleString() : '--'}</td>
                  <td style={{ padding: 12 }}>
                    {appt.status && appt.status.toLowerCase() === 'pending' && (
                      <>
                        <button style={{ marginRight: 8, background: '#38a169', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 12px', fontWeight: 600, cursor: 'pointer' }} onClick={() => handleApprove(appt.id)}>Approve</button>
                        <button style={{ marginRight: 8, background: '#e53e3e', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 12px', fontWeight: 600, cursor: 'pointer' }} onClick={() => handleDecline(appt.id)}>Decline</button>
                      </>
                    )}
                    <button style={{ background: '#718096', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 12px', fontWeight: 600, cursor: 'pointer' }} onClick={() => handleDelete(appt.id)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
