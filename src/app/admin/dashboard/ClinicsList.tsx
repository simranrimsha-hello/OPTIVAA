"use client";
import React, { useEffect, useState } from "react";
import { supabaseAdmin } from "../supabaseAdminClient";

export default function ClinicsList() {
  const [clinics, setClinics] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchClinics() {
      setLoading(true);
      setError("");
      const { data, error } = await supabaseAdmin.from("clinics").select("id, name, created_at, plan");
      if (error) setError(error.message);
      else setClinics(data || []);
      setLoading(false);
    }
    fetchClinics();
  }, []);

  if (loading) return <div>Loading clinics...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ marginTop: 32 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>All Clinics</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#f9f9f9', borderRadius: 8, color: '#181818' }}>
        <thead style={{ background: '#f6f8fa', color: '#181818' }}>
          <tr>
            <th style={{ textAlign: 'left', padding: 10, color: '#181818' }}>Name</th>
            <th style={{ textAlign: 'left', padding: 10, color: '#181818' }}>Plan</th>
            <th style={{ textAlign: 'left', padding: 10, color: '#181818' }}>Created At</th>
          </tr>
        </thead>
        <tbody>
          {clinics.length === 0 ? (
            <tr><td colSpan={3} style={{ textAlign: 'center', padding: 20, color: '#888' }}>No clinics found.</td></tr>
          ) : (
            clinics.map(clinic => (
              <tr key={clinic.id} style={{ borderBottom: '1px solid #00798c', color: '#181818' }}>
                <td style={{ padding: 10, color: '#181818', fontWeight: 500 }}>{clinic.name || '--'}</td>
                <td style={{ padding: 10, color: '#181818', fontWeight: 500 }}>{clinic.plan || '--'}</td>
                <td style={{ padding: 10, color: '#181818', fontWeight: 500 }}>{clinic.created_at ? new Date(clinic.created_at).toLocaleDateString() : '--'}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
