'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { I18N, LOCALE_NAMES, pickLoc } from '@/lib/i18n';
import { Locale, ProfileRow, ProjectRow } from '@/types/portfolio';

export function ProjectDetailView({
  profile,
  project,
}: {
  profile: ProfileRow;
  project: ProjectRow;
}) {
  const [lang, setLang] = useState<Locale>('id');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [langOpen, setLangOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('lang') as Locale | null;
      if (savedLang && ['id', 'en', 'ko'].includes(savedLang)) setLang(savedLang);
      const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
      const sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initialTheme = savedTheme || (sysDark ? 'dark' : 'light');
      setTheme(initialTheme);
      document.documentElement.dataset.theme = initialTheme;
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const changeLang = (next: Locale) => {
    setLang(next);
    setLangOpen(false);
    try {
      localStorage.setItem('lang', next);
    } catch {
      // ignore
    }
  };

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      // ignore
    }
  };

  const t = I18N[lang];
  const title = pickLoc(project as unknown as Record<string, unknown>, 'title', lang);
  const desc = pickLoc(project as unknown as Record<string, unknown>, 'desc', lang);
  const role = pickLoc(project as unknown as Record<string, unknown>, 'role', lang);
  const problem = pickLoc(project as unknown as Record<string, unknown>, 'problem', lang);
  const process = pickLoc(project as unknown as Record<string, unknown>, 'process', lang);
  const result = pickLoc(project as unknown as Record<string, unknown>, 'result', lang);

  return (
    <>
      <div className="sky" aria-hidden="true" />
      <nav className="site-nav" aria-label="Main">
        <div className="wrap nav-inner">
          <Link className="logo" href="/">
            Dinda S.S.
          </Link>
          <div className={`dd ${langOpen ? 'open' : ''}`} ref={ddRef}>
            <button
              type="button"
              className="btn"
              onClick={() => setLangOpen((o) => !o)}
            >
              <span>{LOCALE_NAMES[lang]}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
            <ul role="listbox">
              {(['id', 'en', 'ko'] as Locale[]).map((code) => (
                <li key={code}>
                  <button
                    type="button"
                    aria-selected={lang === code}
                    onClick={() => changeLang(code)}
                  >
                    {LOCALE_NAMES[code]}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            className="btn icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {theme === 'dark' ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </>
              ) : (
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <main className="wrap" style={{ padding: '48px 0 80px' }}>
        <Link className="btn" href="/#projects" style={{ marginBottom: 24 }}>
          &larr; {t.back_home}
        </Link>

        <div className="card" style={{ marginBottom: 20 }}>
          <span className="pill" style={{ marginBottom: 12 }}>
            {project.cat.toUpperCase()}
          </span>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginBottom: 12 }}>
            {title}
          </h1>
          <p style={{ color: 'var(--mute)', fontSize: '1.05rem', marginBottom: 18 }}>
            {desc}
          </p>

          <div className="row" style={{ gap: 24, marginBottom: 18 }}>
            {role && (
              <div>
                <small style={{ color: 'var(--mute)', display: 'block' }}>{t.role_lbl}</small>
                <strong>{role}</strong>
              </div>
            )}
            {project.period && (
              <div>
                <small style={{ color: 'var(--mute)', display: 'block' }}>{t.period_lbl}</small>
                <strong>{project.period}</strong>
              </div>
            )}
          </div>

          {project.thumbnail && (
            <div
              style={{
                width: '100%',
                maxHeight: 420,
                borderRadius: 18,
                overflow: 'hidden',
                marginBottom: 20,
              }}
            >
              <img
                src={project.thumbnail}
                alt={title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          )}

          <div style={{ marginBottom: 18 }}>
            <small style={{ color: 'var(--mute)', display: 'block', marginBottom: 8 }}>
              {t.tech_lbl}
            </small>
            <div className="chips">
              {(project.tech || []).map((x) => (
                <span className="chip" key={x}>
                  {x}
                </span>
              ))}
            </div>
          </div>

          <div className="row">
            {project.github && (
              <a
                className="btn main"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            )}
            {project.demo && (
              <a
                className="btn"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Demo
              </a>
            )}
            {project.figma && (
              <a
                className="btn"
                href={project.figma}
                target="_blank"
                rel="noopener noreferrer"
              >
                Figma
              </a>
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gap: 18 }}>
          {problem && (
            <div className="card">
              <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{t.problem_lbl}</h2>
              <p style={{ color: 'var(--mute)' }}>{problem}</p>
            </div>
          )}
          {process && (
            <div className="card">
              <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{t.process_lbl}</h2>
              <p style={{ color: 'var(--mute)' }}>{process}</p>
            </div>
          )}
          {result && (
            <div className="card">
              <h2 style={{ fontSize: '1.25rem', marginBottom: 8 }}>{t.result_lbl}</h2>
              <p style={{ color: 'var(--mute)' }}>{result}</p>
            </div>
          )}
        </div>
      </main>

      <footer className="site-footer">© 2026 {profile.name}</footer>
    </>
  );
}
