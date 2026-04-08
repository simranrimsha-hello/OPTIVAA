'use client';
import React, { useState } from 'react';
import { supabase } from '../../../lib/supabaseClient';

export default function StaffLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg(null);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      } as any);

      if (error) {
        setMsg(`Sign in error: ${error.message || error}`);
      } else {
        setMsg('Signed in successfully. Redirecting...');
        // simple redirect to staff dashboard placeholder
        window.location.href = '/staff/dashboard';
      }
    } catch (err: any) {
      setMsg(String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: 24, maxWidth: 640, margin: '0 auto' }}>
      <h2>Staff sign in</h2>
      <form onSubmit={onSubmit}>
        <div style={{ marginBottom: 12 }}>
          <label>Email</label><br />
          <input value={email} onChange={e => setEmail(e.target.value)} required style={{width:'100%',padding:8}}/>
        </div>
        <div style={{ marginBottom: 12 }}>
          <label>Password</label><br />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required style={{width:'100%',padding:8}}/>
        </div>
        <button type="submit" disabled={loading} style={{padding:'10px 14px'}}>
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
      {msg && <p style={{marginTop:12}}>{msg}</p>}
    </main>
  );
}