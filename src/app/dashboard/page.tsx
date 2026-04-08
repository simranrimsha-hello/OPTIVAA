"use client";
import React, { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function DashboardOverviewPage() {
  const [stats, setStats] = useState({
    today: 0,
    pending: 0,
    noShow: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      setLoading(true);
      const today = new Date();
      const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
      const { data, error } = await supabase
        .from("appointments")
        .select("status, start_at");
      if (error) {
        setStats({ today: 0, pending: 0, noShow: 0 });
      } else {
        const todayAppointments = data.filter((appt: any) => {
          const start = appt.start_at ? new Date(appt.start_at) : null;
          return start && start >= startOfDay && start < endOfDay;
        });
        setStats({
          today: todayAppointments.length,
          pending: todayAppointments.filter((appt: any) => (appt.status || '').toLowerCase() === 'pending').length,
          noShow: todayAppointments.filter((appt: any) => (appt.status || '').toLowerCase() === 'no_show').length,
        });
      }
      setLoading(false);
    }
    fetchStats();
  }, []);

  return (
    <div>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>Clinic Overview</h1>
      <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', marginBottom: 32 }}>
        <div style={{ background: '#e3f0ff', borderRadius: 8, padding: 24, minWidth: 220 }}>
          <div style={{ fontSize: 16, color: '#0070f3', fontWeight: 600 }}>Today's Appointments</div>
          <div style={{ fontSize: 32, fontWeight: 700, marginTop: 8 }}>{loading ? '--' : stats.today}</div>
        </div>
        <div style={{ background: '#ffe3e3', borderRadius: 8, padding: 24, minWidth: 220 }}>
          <div style={{ fontSize: 16, color: '#e53e3e', fontWeight: 600 }}>Pending Approvals</div>
          <div style={{ fontSize: 32, fontWeight: 700, marginTop: 8 }}>{loading ? '--' : stats.pending}</div>
        </div>
        <div style={{ background: '#e3ffe7', borderRadius: 8, padding: 24, minWidth: 220 }}>
          <div style={{ fontSize: 16, color: '#38a169', fontWeight: 600 }}>No-Show Stats</div>
          <div style={{ fontSize: 32, fontWeight: 700, marginTop: 8 }}>{loading ? '--' : stats.noShow}</div>
        </div>
        <div style={{ background: '#fffbe3', borderRadius: 8, padding: 24, minWidth: 220 }}>
          <div style={{ fontSize: 16, color: '#b7791f', fontWeight: 600 }}>Open Slots Today</div>
          <div style={{ fontSize: 32, fontWeight: 700, marginTop: 8 }}>--</div>
        </div>
      </div>
      <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>SMS Activity Feed</div>
      <div style={{ background: '#f6f8fa', borderRadius: 8, padding: 16, minHeight: 80, color: '#888' }}>
        (No activity yet)
      </div>
    </div>
  );
}
