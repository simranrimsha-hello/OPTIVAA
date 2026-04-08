"use client";
import React, { useEffect, useState } from "react";
import { supabaseAdmin } from "../supabaseAdminClient";

export default function PlatformHealth() {
  const [stats, setStats] = useState({
    clinics: 0,
    staff: 0,
    patients: 0,
    appointments: 0,
    error: "",
    loading: true,
  });

  useEffect(() => {
    async function fetchStats() {
      try {
        const [{ count: clinics }, { count: staff }, { count: patients }, { count: appointments }] = await Promise.all([
          supabaseAdmin.from("clinics").select("id", { count: "exact", head: true }),
          supabaseAdmin.from("staff").select("id", { count: "exact", head: true }),
          supabaseAdmin.from("patients").select("id", { count: "exact", head: true }),
          supabaseAdmin.from("appointments").select("id", { count: "exact", head: true }),
        ]);
        setStats({
          clinics: clinics || 0,
          staff: staff || 0,
          patients: patients || 0,
          appointments: appointments || 0,
          error: "",
          loading: false,
        });
      } catch (e) {
        setStats(s => ({ ...s, error: "Failed to load platform stats", loading: false }));
      }
    }
    fetchStats();
  }, []);

  if (stats.loading) return <div>Loading platform health...</div>;
  if (stats.error) return <div style={{ color: 'red' }}>{stats.error}</div>;

  return (
    <div style={{ marginTop: 32 }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>Platform Health</h2>
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
        <a href="/admin/dashboard/clinics" style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}>
          <div style={{ background: '#e3f0ff', borderRadius: 8, padding: 24, minWidth: 180, cursor: 'pointer', transition: 'box-shadow 0.2s', boxShadow: '0 1px 4px #0070f322' }}>
            <div style={{ fontSize: 16, color: '#0070f3', fontWeight: 600 }}>Clinics</div>
            <div style={{ fontSize: 28, fontWeight: 700, marginTop: 8, color: '#222' }}>{stats.clinics}</div>
          </div>
        </a>
        <a href="/admin/dashboard/staff" style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}>
          <div style={{ background: '#ffe3e3', borderRadius: 8, padding: 24, minWidth: 180, cursor: 'pointer', transition: 'box-shadow 0.2s', boxShadow: '0 1px 4px #e53e3e22' }}>
            <div style={{ fontSize: 16, color: '#e53e3e', fontWeight: 600 }}>Staff</div>
            <div style={{ fontSize: 28, fontWeight: 700, marginTop: 8, color: '#222' }}>{stats.staff}</div>
          </div>
        </a>
        <a href="/admin/dashboard/patients" style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}>
          <div style={{ background: '#e3ffe7', borderRadius: 8, padding: 24, minWidth: 180, cursor: 'pointer', transition: 'box-shadow 0.2s', boxShadow: '0 1px 4px #38a16922' }}>
            <div style={{ fontSize: 16, color: '#38a169', fontWeight: 600 }}>Patients</div>
            <div style={{ fontSize: 28, fontWeight: 700, marginTop: 8, color: '#222' }}>{stats.patients}</div>
          </div>
        </a>
        <a href="/admin/dashboard/appointments" style={{ textDecoration: 'none', color: 'inherit', flex: 1 }}>
          <div style={{ background: '#fffbe3', borderRadius: 8, padding: 24, minWidth: 180, cursor: 'pointer', transition: 'box-shadow 0.2s', boxShadow: '0 1px 4px #b7791f22' }}>
            <div style={{ fontSize: 16, color: '#b7791f', fontWeight: 600 }}>Appointments</div>
            <div style={{ fontSize: 28, fontWeight: 700, marginTop: 8, color: '#222' }}>{stats.appointments}</div>
          </div>
        </a>
      </div>
    </div>
  );
}
