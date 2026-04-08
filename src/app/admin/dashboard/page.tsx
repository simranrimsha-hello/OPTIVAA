"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseAdmin } from "../supabaseAdminClient";
import ClinicsList from "./ClinicsList";
import PlatformHealth from "./PlatformHealth";
import SuperAdminsList from "./SuperAdminsList";

export default function SuperAdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<any>(null);
  const router = useRouter();

  // Helper to check session and handle redirect
  const checkSession = async () => {
    const { data } = await supabaseAdmin.auth.getSession();
    setSession(data.session);
    setLoading(false);
    if (!data.session) {
      router.replace("/admin/login");
    }
  };

  useEffect(() => {
    checkSession();
    // Listen for browser navigation events (popstate)
    const handlePopState = () => {
      setLoading(true);
      checkSession();
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
    // eslint-disable-next-line
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 32, background: "#fff", borderRadius: 8, boxShadow: "0 1px 8px #0002" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>Super Admin Dashboard</h1>
      <div style={{ fontSize: 18, color: '#888', marginBottom: 24 }}>
        Welcome, Super Admin!
      </div>
      <PlatformHealth />
      <ClinicsList />
      <SuperAdminsList />
      <div style={{ marginTop: 32, color: '#aaaaaa91' }}>
        (More features coming next)
      </div>
    </div>
  );
}
