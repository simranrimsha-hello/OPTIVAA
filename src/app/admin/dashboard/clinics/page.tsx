
"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseAdmin } from "../../supabaseAdminClient";
import ClinicsList from "../ClinicsList";

export default function ClinicsDetailsPage() {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<any>(null);
  const router = useRouter();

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
    <div style={{ maxWidth: 900, margin: "40px auto", padding: 32, background: "#100784", borderRadius: 8, boxShadow: "0 1px 8px #0002" }}>
      <button
        onClick={() => router.push("/admin/dashboard")}
        style={{ marginBottom: 20, background: '#fff', color: '#100784', border: '1px solid #100784', borderRadius: 6, padding: '8px 18px', fontWeight: 600, cursor: 'pointer' }}
      >
        ← Back to Dashboard
      </button>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>All Clinics</h1>
      <ClinicsList />
    </div>
  );
}
