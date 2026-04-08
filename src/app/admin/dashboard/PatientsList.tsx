"use client";
import React, { useEffect, useState } from "react";
import { supabaseAdmin } from "../supabaseAdminClient";

export default function PatientsList() {
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPatients() {
      setLoading(true);
      setError("");
      const { data, error } = await supabaseAdmin.from("patients").select("id, email, created_at");
      if (error) setError(error.message);
      else setPatients(data || []);
      setLoading(false);
    }
    fetchPatients();
  }, []);

  if (loading) return <div>Loading patients...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ marginTop: 32 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>All Patients</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#f9f9f9', borderRadius: 8, color: '#181818' }}>
        <thead style={{ background: '#f6f8fa', color: '#181818' }}>
          <tr>
            <th style={{ textAlign: 'left', padding: 10, color: '#181818' }}>Email</th>
            <th style={{ textAlign: 'left', padding: 10, color: '#181818' }}>Created At</th>
          </tr>
        </thead>
        <tbody>
          {patients.length === 0 ? (
            <tr><td colSpan={2} style={{ textAlign: 'center', padding: 20, color: '#888' }}>No patients found.</td></tr>
          ) : (
            patients.map(patient => (
              <tr key={patient.id} style={{ borderBottom: '1px solid #00798c', color: '#181818' }}>
                <td style={{ padding: 10, color: '#181818', fontWeight: 500 }}>{patient.email || '--'}</td>
                <td style={{ padding: 10, color: '#181818', fontWeight: 500 }}>{patient.created_at ? new Date(patient.created_at).toLocaleDateString() : '--'}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
