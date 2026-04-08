"use client";
import React, { useEffect, useState } from "react";
import { supabaseAdmin } from "../supabaseAdminClient";

export default function StaffList() {
  const [staff, setStaff] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchStaff() {
      setLoading(true);
      setError("");
      const { data, error } = await supabaseAdmin.from("staff").select("id, email, created_at, role");
      if (error) setError(error.message);
      else setStaff(data || []);
      setLoading(false);
    }
    fetchStaff();
  }, []);

  if (loading) return <div>Loading staff...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ marginTop: 32 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16, color : '#005b58'}}>All Staff</h2>
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#f9f9f9', borderRadius: 8, color: '#181818' }}>
        <thead style={{ background: '#f6f8fa', color: '#181818' }}>
          <tr>
            <th style={{ textAlign: 'left', padding: 10, color: '#181818' }}>Email</th>
            <th style={{ textAlign: 'left', padding: 10, color: '#181818' }}>Role</th>
            <th style={{ textAlign: 'left', padding: 10, color: '#181818' }}>Created At</th>
          </tr>
        </thead>
        <tbody>
          {staff.length === 0 ? (
            <tr><td colSpan={3} style={{ textAlign: 'center', padding: 20, color: '#888' }}>No staff found.</td></tr>
          ) : (
            staff.map(member => (
              <tr key={member.id} style={{ borderBottom: '1px solid #00798c', color: '#181818' }}>
                <td style={{ padding: 10, color: '#181818', fontWeight: 500 }}>{member.email || '--'}</td>
                <td style={{ padding: 10, color: '#181818', fontWeight: 500 }}>{member.role || '--'}</td>
                <td style={{ padding: 10, color: '#181818', fontWeight: 500 }}>{member.created_at ? new Date(member.created_at).toLocaleDateString() : '--'}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
