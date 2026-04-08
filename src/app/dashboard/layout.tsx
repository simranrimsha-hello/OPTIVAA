import React from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ minHeight: '100vh', background: '#f6f8fa' }}>
      <header style={{ background: '#0070f3', color: '#fff', padding: '18px 32px', fontWeight: 700, fontSize: 22 }}>
        OPTIVAA Clinic Dashboard
      </header>
      <main style={{ maxWidth: 1200, margin: '32px auto', padding: 24, background: '#fff', borderRadius: 12, boxShadow: '0 2px 12px #0001' }}>
        {children}
      </main>
    </div>
  );
}
