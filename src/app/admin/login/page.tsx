'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient, isSupabaseEnvReady } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const envReady = isSupabaseEnvReady();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!envReady) {
      setErrorMsg('Variabel environment Supabase belum dikonfigurasi.');
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
      router.push('/admin');
      router.refresh();
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'Login gagal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="sky" aria-hidden="true" />
      <main
        className="wrap"
        style={{
          minHeight: '100vh',
          display: 'grid',
          placeItems: 'center',
          padding: '40px 0',
        }}
      >
        <div className="card" style={{ width: 'min(440px, 100%)' }}>
          <Link className="btn" href="/" style={{ marginBottom: 20 }}>
            &larr; Kembali ke portofolio
          </Link>
          <h1 style={{ fontSize: '1.6rem', marginBottom: 6 }}>Admin Login</h1>
          <p style={{ color: 'var(--mute)', fontSize: '0.92rem', marginBottom: 20 }}>
            Masuk dengan akun Supabase Auth untuk mengelola data portofolio.
          </p>

          {!envReady && (
            <div
              style={{
                padding: 14,
                borderRadius: 14,
                border: '1px solid var(--line)',
                background: 'var(--bg2)',
                fontSize: '0.86rem',
                marginBottom: 16,
              }}
            >
              Salin <code>.env.example</code> menjadi <code>.env.local</code>, isi URL dan Anon Key Supabase, lalu jalankan <code>supabase/schema.sql</code> di SQL Editor.
            </div>
          )}

          {errorMsg && (
            <p className="err" style={{ marginBottom: 12 }}>
              {errorMsg}
            </p>
          )}

          <form onSubmit={handleSubmit} className="contact-form">
            <label>
              <span>Email</span>
              <input
                className="field-input"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@email.com"
              />
            </label>
            <label>
              <span>Password</span>
              <input
                className="field-input"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <button
              className="btn main"
              type="submit"
              disabled={loading || !envReady}
              style={{ justifyContent: 'center', marginTop: 6 }}
            >
              {loading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>
        </div>
      </main>
    </>
  );
}
