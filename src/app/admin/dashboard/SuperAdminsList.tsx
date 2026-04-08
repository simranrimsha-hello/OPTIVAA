"use client";
import React, { useEffect, useState } from "react";
import { supabaseAdmin } from "../supabaseAdminClient";
import { useSession } from "../useSession";

export default function SuperAdminsList() {
  const [admins, setAdmins] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentEmail, setCurrentEmail] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAdmins() {
      setLoading(true);
      setError("");
      // Get current session
      const { data: sessionData } = await supabaseAdmin.auth.getSession();
      setCurrentEmail(sessionData?.session?.user?.email || null);
      // Fetch all super admins
      const { data, error } = await supabaseAdmin.from("super_admins").select("id, email, created_at");
      if (error) setError(error.message);
      else setAdmins(data || []);
      setLoading(false);
    }
    fetchAdmins();
  }, []);

  if (loading) return <div>Loading super admins...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div style={{ marginTop: 32 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>Super Admin Users</h2>
      {currentEmail && (
        <div style={{ marginBottom: 12, color: '#0070f3', fontWeight: 500 }}>
          You are logged in as: {currentEmail}
        </div>
      )}
      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#f9f9f9', borderRadius: 8 }}>
        <thead style={{ background: '#f6f8fa' }}>
          <tr>
            <th style={{ textAlign: 'left', padding: 10 }}>Email</th>
            <th style={{ textAlign: 'left', padding: 10 }}>Created At</th>
          </tr>
        </thead>
        <tbody>
          {admins.length === 0 ? (
            <tr><td colSpan={2} style={{ textAlign: 'center', padding: 20, color: '#888' }}>No super admins found in the database.<br/>If you are logged in, your account may not be registered in the <b>super_admins</b> table.</td></tr>
          ) : (
            admins.map(admin => (
              <tr key={admin.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: 10 }}>{admin.email}</td>
                <td style={{ padding: 10 }}>{admin.created_at ? new Date(admin.created_at).toLocaleDateString() : '--'}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
