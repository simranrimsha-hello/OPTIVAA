
"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function PatientsPage() {
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchPatients() {
      setLoading(true);
      setError("");
      const { data, error } = await supabase
        .from("patients")
        .select("id, first_name, last_name, dob, phone, created_at");
      if (error) setError(error.message);
      else setPatients(data || []);
      setLoading(false);
    }
    fetchPatients();
  }, []);

  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 20 }}>Patients</h1>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div style={{ color: 'red' }}>{error}</div>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 6px #0001' }}>
          <thead style={{ background: '#f6f8fa' }}>
            <tr>
              <th style={{ textAlign: 'left', padding: 12 }}>Name</th>
              <th style={{ textAlign: 'left', padding: 12 }}>Date of Birth</th>
              <th style={{ textAlign: 'left', padding: 12 }}>Phone</th>
              <th style={{ textAlign: 'left', padding: 12 }}>Created At</th>
              <th style={{ textAlign: 'left', padding: 12 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.length === 0 ? (
              <tr><td colSpan={5} style={{ textAlign: 'center', padding: 24, color: '#888' }}>No patients found.</td></tr>
            ) : (
              patients.map((patient) => (
                <tr key={patient.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <td style={{ padding: 12 }}>{patient.first_name} {patient.last_name}</td>
                  <td style={{ padding: 12 }}>{patient.dob || '--'}</td>
                  <td style={{ padding: 12 }}>{patient.phone || '--'}</td>
                  <td style={{ padding: 12 }}>{patient.created_at ? new Date(patient.created_at).toLocaleDateString() : '--'}</td>
                  <td style={{ padding: 12 }}>
                    <button style={{ background: '#0070f3', color: '#fff', border: 'none', borderRadius: 4, padding: '6px 12px', fontWeight: 600, cursor: 'pointer' }}>View</button>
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
