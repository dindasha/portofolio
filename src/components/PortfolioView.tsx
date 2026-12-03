'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { I18N, LOCALE_NAMES, pickLoc } from '@/lib/i18n';
import {
  Locale,
  PortfolioData,
  ProjectCategory,
  SkillCategory,
} from '@/types/portfolio';

export function PortfolioView({ data }: { data: PortfolioData }) {
  const [lang, setLang] = useState<Locale>('id');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // CV Modal
  const [cvOpen, setCvOpen] = useState(false);
  const [cvLang, setCvLang] = useState<Locale>('id');
  const [printing, setPrinting] = useState(false);

  // Toast
  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Contact form
  const [cName, setCName] = useState('');
  const [cMail, setCMail] = useState('');
  const [cMsg, setCMsg] = useState('');
  const [cErr, setCErr] = useState<{ n: string; m: string; t: string }>({
    n: '',
    m: '',
    t: '',
  });

  // Refs for lanyard & dropdown
  const ddRef = useRef<HTMLDivElement>(null);
  const rigRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const cvCloseRef = useRef<HTMLButtonElement>(null);

  const t = I18N[lang];
  const { profile, skills, projects, experience, certs } = data;

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setToastShow(true);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastShow(false), 2600);
  };

  // Init locale & theme
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('lang') as Locale | null;
      if (savedLang && ['id', 'en', 'ko'].includes(savedLang)) {
        setLang(savedLang);
        setCvLang(savedLang);
      } else if (navigator.language.startsWith('ko')) {
        setLang('ko');
        setCvLang('ko');
      }

      const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
      const sysDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initialTheme = savedTheme || (sysDark ? 'dark' : 'light');
      setTheme(initialTheme);
      document.documentElement.dataset.theme = initialTheme;
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  // Dropdown outside click & Escape key
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangOpen(false);
        setCvOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  // Lanyard damped pendulum physics + pointer drag
  useEffect(() => {
    const rig = rigRef.current;
    const badge = badgeRef.current;
    if (!rig || !badge) return;

    let a = 0.5;
    let v = 0;
    let drag = false;
    let last = 0;
    let rafId = 0;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const getAngle = (e: PointerEvent) => {
      const r = rig.getBoundingClientRect();
      return Math.atan2(r.left - e.clientX, e.clientY - r.top);
    };

    const onDown = (e: PointerEvent) => {
      drag = true;
      badge.setPointerCapture(e.pointerId);
      v = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const n = Math.max(-1.1, Math.min(1.1, getAngle(e)));
      v = (n - a) * 60;
      a = n;
    };
    const onUp = () => {
      drag = false;
    };

    badge.addEventListener('pointerdown', onDown);
    badge.addEventListener('pointermove', onMove);
    badge.addEventListener('pointerup', onUp);
    badge.addEventListener('pointercancel', onUp);

    const tick = (ts: number) => {
      const dt = Math.min(0.033, (ts - last) / 1000 || 0.016);
      last = ts;
      if (!drag && !reduce) {
        v += (-38 * Math.sin(a) - 1.5 * v) * dt;
        a += v * dt;
      }
      rig.style.transform = `rotate(${a}rad)`;
      badge.style.setProperty('--sheen', `${a * 220}%`);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      badge.removeEventListener('pointerdown', onDown);
      badge.removeEventListener('pointermove', onMove);
      badge.removeEventListener('pointerup', onUp);
      badge.removeEventListener('pointercancel', onUp);
    };
  }, []);

  const changeLang = (next: Locale) => {
    setLang(next);
    setCvLang(next);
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

  const openCV = () => {
    setCvLang(lang);
    setCvOpen(true);
    setTimeout(() => cvCloseRef.current?.focus(), 50);
  };

  const handlePrintCV = () => {
    setPrinting(true);
    showToast(t.cv_hint);
    setTimeout(() => {
      setPrinting(false);
      const oldTitle = document.title;
      document.title = `CV_${profile.name.replace(/\s+/g, '_')}_${cvLang.toUpperCase()}`;
      window.print();
      document.title = oldTitle;
    }, 900);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr = { n: '', m: '', t: '' };
    let ok = true;
    if (!cName.trim()) {
      nextErr.n = t.e_req;
      ok = false;
    }
    if (!cMail.trim()) {
      nextErr.m = t.e_req;
      ok = false;
    } else if (!/^\S+@\S+\.\S+$/.test(cMail.trim())) {
      nextErr.m = t.e_mail;
      ok = false;
    }
    if (!cMsg.trim()) {
      nextErr.t = t.e_req;
      ok = false;
    }
    setCErr(nextErr);
    if (!ok) return;

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      'Portfolio: ' + cName.trim()
    )}&body=${encodeURIComponent(cMsg.trim() + '\n\n' + cMail.trim())}`;
    showToast(t.sent);
    setCName('');
    setCMail('');
    setCMsg('');
  };

  const skillCats: { key: SkillCategory; labelKey: keyof typeof t }[] = [
    { key: 'prog', labelKey: 'c_prog' },
    { key: 'front', labelKey: 'c_front' },
    { key: 'ux', labelKey: 'c_ux' },
    { key: 'db', labelKey: 'c_db' },
    { key: 'tools', labelKey: 'c_tools' },
    { key: 'soft', labelKey: 'c_soft' },
  ];

  const filterButtons: { key: 'all' | ProjectCategory; labelKey: keyof typeof t }[] = [
    { key: 'all', labelKey: 'f_all' },
    { key: 'ux', labelKey: 'f_ux' },
    { key: 'web', labelKey: 'f_web' },
    { key: 'swe', labelKey: 'f_swe' },
    { key: 'ml', labelKey: 'f_ml' },
    { key: 'acad', labelKey: 'f_acad' },
  ];

  const filteredProjects = projects.filter((p) => filter === 'all' || p.cat === filter);

  // Split name so last word gets .grad like index.html
  const nameParts = profile.name.trim().split(' ');
  const lastWord = nameParts.length > 1 ? nameParts.pop() : '';
  const firstWords = nameParts.join(' ');
  const initials = profile.name
    .split(' ')
    .slice(0, 2)
    .map((x) => x[0])
    .join('')
    .toUpperCase();

  // CV localized dictionary
  const cvT = I18N[cvLang];

  return (
    <>
      <div className="sky" aria-hidden="true" />

      <nav className="site-nav" aria-label="Main">
        <div className="wrap nav-inner">
          <a className="logo" href="#home">
            Dinda S.S.
          </a>

          <ul className={`links ${menuOpen ? 'open' : ''}`} id="links">
            <li>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                {t.nav_about}
              </a>
            </li>
            <li>
              <a href="#skills" onClick={() => setMenuOpen(false)}>
                {t.nav_skills}
              </a>
            </li>
            <li>
              <a href="#projects" onClick={() => setMenuOpen(false)}>
                {t.nav_projects}
              </a>
            </li>
            <li>
              <a href="#experience" onClick={() => setMenuOpen(false)}>
                {t.nav_exp}
              </a>
            </li>
            <li>
              <a href="#education" onClick={() => setMenuOpen(false)}>
                {t.nav_edu}
              </a>
            </li>
            <li>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                {t.nav_contact}
              </a>
            </li>
          </ul>

          {/* Language Dropdown */}
          <div className={`dd ${langOpen ? 'open' : ''}`} ref={ddRef}>
            <button
              type="button"
              className="btn"
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              onClick={() => setLangOpen((o) => !o)}
            >
              <span>{LOCALE_NAMES[lang]}</span>
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <path
                  d="M2 4l4 4 4-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
            </button>
            <ul role="listbox" aria-label="Language">
              {(['id', 'en', 'ko'] as Locale[]).map((code) => (
                <li key={code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={lang === code}
                    onClick={() => changeLang(code)}
                  >
                    {LOCALE_NAMES[code]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            className="btn icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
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

          <button type="button" className="btn main" onClick={openCV}>
            {t.cv_btn}
          </button>

          <button
            type="button"
            className="btn icon burger"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>
        </div>
      </nav>

      <main className="wrap">
        {/* HERO */}
        <section id="home" className="hero">
          <div className="intro">
            <span className="pill">
              {pickLoc(profile as unknown as Record<string, unknown>, 'status', lang)}
            </span>
            <h1>
              {firstWords} {lastWord && <span className="grad">{lastWord}</span>}
            </h1>
            <h2>
              {pickLoc(profile as unknown as Record<string, unknown>, 'headline', lang)}
            </h2>
            <p>
              {pickLoc(profile as unknown as Record<string, unknown>, 'intro', lang)}
            </p>
            <div className="row">
              <a className="btn main" href="#projects">
                {t.view_proj}
              </a>
              <button type="button" className="btn" onClick={openCV}>
                {t.cv_btn}
              </button>
            </div>
            <div className="social">
              {profile.github && (
                <a href={profile.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              )}
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              )}
              {profile.email && <a href={`mailto:${profile.email}`}>Email</a>}
            </div>
          </div>

          {/* LANYARD PHYSICS BADGE */}
          <div className="stage">
            <div className="stage-halo" aria-hidden="true" />
            <div className="stage-ring" aria-hidden="true" />
            <span className="float-chip fc-1" aria-hidden="true">UI/UX Design</span>
            <span className="float-chip fc-2" aria-hidden="true">Front-End Dev</span>
            <span className="float-chip fc-3" aria-hidden="true">Quality Assurance</span>

            <div className="rig" ref={rigRef}>
              <div className="strap" />
              <div className="clip" />
              <div className="badge" ref={badgeRef}>
                <div className="slot" />
                <div className="photo">
                  {profile.photo ? (
                    <img src={profile.photo} alt={profile.name} />
                  ) : (
                    initials
                  )}
                </div>
                <h3>Dinda Shaumi S.</h3>
                <small>Computer Science · Universitas Lampung</small>
                <div className="tag">
                  <span>SWE / UI·UX / QA</span>
                  <span>ID 2026</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="portfolio-section">
          <div className="head">
            <h2>{t.nav_about}</h2>
          </div>
          <div className="about">
            <div className="card">
              <p>
                {pickLoc(profile as unknown as Record<string, unknown>, 'about1', lang)}
              </p>
              <p>
                {pickLoc(profile as unknown as Record<string, unknown>, 'about2', lang)}
              </p>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 10 }}>{t.learning_t}</h3>
              <ul>
                {t.learn.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="portfolio-section">
          <div className="head">
            <h2>{t.nav_skills}</h2>
            <p>{t.skills_sub}</p>
          </div>
          <div className="skills">
            {skillCats.map(({ key, labelKey }) => {
              const items = skills.filter((s) => s.category === key);
              return (
                <div className="card" key={key}>
                  <h3>{t[labelKey] as string}</h3>
                  <div className="chips">
                    {items.map((s) => (
                      <span className="chip" key={s.id}>
                        {pickLoc(s as unknown as Record<string, unknown>, 'name', lang)}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="portfolio-section">
          <div className="head">
            <h2>{t.nav_projects}</h2>
            <p>{t.proj_sub}</p>
          </div>

          <div className="filters">
            {filterButtons.map(({ key, labelKey }) => (
              <button
                key={key}
                type="button"
                className="btn"
                aria-pressed={filter === key}
                onClick={() => setFilter(key)}
              >
                {t[labelKey] as string}
              </button>
            ))}
          </div>

          {filteredProjects.length === 0 ? (
            <div className="card empty">
              <h3>{t.no_proj}</h3>
              <p>{t.no_proj_d}</p>
            </div>
          ) : (
            <div className="grid">
              {filteredProjects.map((p) => (
                <article className="card" key={p.id}>
                  {p.thumbnail && (
                    <div
                      style={{
                        width: '100%',
                        height: 165,
                        borderRadius: 14,
                        overflow: 'hidden',
                        marginBottom: 14,
                      }}
                    >
                      <img
                        src={p.thumbnail}
                        alt={pickLoc(p as unknown as Record<string, unknown>, 'title', lang)}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  )}
                  <div className="row" style={{ justifyContent: 'space-between', marginBottom: 6 }}>
                    <span className="chip" style={{ fontSize: '0.75rem' }}>
                      {p.cat.toUpperCase()}
                    </span>
                    {p.is_featured && (
                      <span className="chip" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                        Featured
                      </span>
                    )}
                  </div>
                  <h3>
                    <Link href={`/projects/${p.slug}`} style={{ textDecoration: 'none' }}>
                      {pickLoc(p as unknown as Record<string, unknown>, 'title', lang)}
                    </Link>
                  </h3>
                  <p style={{ color: 'var(--mute)', margin: '8px 0 12px' }}>
                    {pickLoc(p as unknown as Record<string, unknown>, 'desc', lang)}
                  </p>
                  <div className="chips">
                    {(p.tech || []).map((x) => (
                      <span className="chip" key={x}>
                        {x}
                      </span>
                    ))}
                  </div>
                  <div className="row" style={{ marginTop: 14 }}>
                    <Link className="btn main" href={`/projects/${p.slug}`}>
                      {t.view_detail}
                    </Link>
                    {p.github && (
                      <a
                        className="btn"
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub
                      </a>
                    )}
                    {p.demo && (
                      <a
                        className="btn"
                        href={p.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Demo
                      </a>
                    )}
                    {p.figma && (
                      <a
                        className="btn"
                        href={p.figma}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Figma
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="portfolio-section">
          <div className="head">
            <h2>{t.nav_exp}</h2>
          </div>
          {experience.length === 0 ? (
            <div className="card empty">
              <h3>{t.no_exp}</h3>
              <p>{t.no_exp_d}</p>
            </div>
          ) : (
            <div className="tl">
              {experience.map((e) => (
                <div className="card" key={e.id}>
                  <time>
                    {pickLoc(e as unknown as Record<string, unknown>, 'period', lang)}
                  </time>
                  <h3>
                    {pickLoc(e as unknown as Record<string, unknown>, 'role', lang)} · {e.org}
                  </h3>
                  <p>
                    {pickLoc(e as unknown as Record<string, unknown>, 'desc', lang)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* EDUCATION & CERTS */}
        <section id="education" className="portfolio-section">
          <div className="head">
            <h2>{t.nav_edu}</h2>
          </div>
          <div className="tl">
            <div className="card">
              <time>
                2024 – <span>{t.present}</span>
              </time>
              <h3>Universitas Lampung</h3>
              <p>{t.edu_prog}</p>
              <p>{t.edu_desc}</p>
            </div>
            <div className="card">
              <time>{t.edu_sma_period}</time>
              <h3>{t.edu_sma}</h3>
              <p>{t.edu_sma_prog}</p>
            </div>
          </div>

          <div className="head" style={{ marginTop: 56 }}>
            <h2>{t.cert_t}</h2>
          </div>
          {certs.length === 0 ? (
            <div className="card empty">
              <h3>{t.no_cert}</h3>
              <p>{t.no_cert_d}</p>
            </div>
          ) : (
            <div className="grid">
              {certs.map((c) => (
                <div className="card" key={c.id}>
                  {c.image && (
                    <div
                      style={{
                        width: '100%',
                        height: 140,
                        borderRadius: 12,
                        overflow: 'hidden',
                        marginBottom: 12,
                      }}
                    >
                      <img
                        src={c.image}
                        alt={pickLoc(c as unknown as Record<string, unknown>, 'title', lang)}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    </div>
                  )}
                  <h3>
                    {pickLoc(c as unknown as Record<string, unknown>, 'title', lang)}
                  </h3>
                  <p style={{ color: 'var(--mute)', marginTop: 6 }}>
                    {c.issuer} {c.year ? `· ${c.year}` : ''}
                  </p>
                  {c.credential_url && (
                    <div className="row" style={{ marginTop: 12 }}>
                      <a
                        className="btn"
                        href={c.credential_url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Credential
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CONTACT */}
        <section id="contact" className="portfolio-section">
          <div className="head">
            <h2>{t.nav_contact}</h2>
            <p>{t.contact_sub}</p>
          </div>
          <div className="contact">
            <div className="card">
              <h3>{t.find_me}</h3>
              <ul>
                <li>
                  Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </li>
                <li>
                  LinkedIn:{' '}
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                    {profile.linkedin.replace(/^https?:\/\//, '')}
                  </a>
                </li>
                <li>
                  GitHub:{' '}
                  <a href={profile.github} target="_blank" rel="noopener noreferrer">
                    {profile.github.replace(/^https?:\/\//, '')}
                  </a>
                </li>
              </ul>
            </div>

            <form className="card contact-form" onSubmit={handleContactSubmit} noValidate>
              <label>
                <span>{t.f_name}</span>
                <input
                  className="field-input"
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                  autoComplete="name"
                />
                <span className="err">{cErr.n}</span>
              </label>
              <label>
                <span>{t.f_mail}</span>
                <input
                  className="field-input"
                  type="email"
                  value={cMail}
                  onChange={(e) => setCMail(e.target.value)}
                  autoComplete="email"
                />
                <span className="err">{cErr.m}</span>
              </label>
              <label>
                <span>{t.f_msg}</span>
                <textarea
                  className="field-textarea"
                  value={cMsg}
                  onChange={(e) => setCMsg(e.target.value)}
                />
                <span className="err">{cErr.t}</span>
              </label>
              <button className="btn main" type="submit">
                {t.send}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">© 2026 {profile.name}</footer>

      {/* ATS CV PRINT MODAL */}
      <div
        className={`modal ${cvOpen ? 'open' : ''}`}
        id="cvprint"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cvt"
        onClick={(e) => {
          if (e.target === e.currentTarget) setCvOpen(false);
        }}
      >
        <div className="panel">
          <div className="bar">
            <h3 id="cvt">{t.cv_title}</h3>
            <select
              className="cv-select"
              aria-label="CV language"
              value={cvLang}
              onChange={(e) => setCvLang(e.target.value as Locale)}
            >
              <option value="id">Indonesia</option>
              <option value="en">English</option>
              <option value="ko">한국어</option>
            </select>
            <button type="button" className="btn main" onClick={handlePrintCV}>
              {t.cv_dl}
            </button>
            <button
              type="button"
              className="btn"
              ref={cvCloseRef}
              onClick={() => setCvOpen(false)}
            >
              {t.close}
            </button>
          </div>

          <div className={`paper ${printing ? 'printing' : ''}`}>
            <h1>{profile.name}</h1>
            <p className="ct">
              {[
                profile.email,
                profile.linkedin.replace(/^https?:\/\//, ''),
                profile.github.replace(/^https?:\/\//, ''),
                profile.location,
              ]
                .filter(Boolean)
                .join(' | ')}
            </p>

            <h2>{cvT.s_sum}</h2>
            <p>{pickLoc(profile as unknown as Record<string, unknown>, 'about1', cvLang)}</p>

            <h2>{cvT.s_edu}</h2>
            <div className="r">
              <span>Universitas Lampung</span>
              <span>2024 – {cvT.present}</span>
            </div>
            <p>{cvT.edu_prog}</p>
            <div className="r" style={{ marginTop: 6 }}>
              <span>{cvT.edu_sma}</span>
              <span>{cvT.edu_sma_period}</span>
            </div>
            <p>{cvT.edu_sma_prog}</p>

            <h2>{cvT.s_exp}</h2>
            {experience.length === 0 ? (
              <p>{cvT.ph}</p>
            ) : (
              experience.map((e) => (
                <div key={e.id} style={{ marginBottom: 6 }}>
                  <div className="r">
                    <span>
                      {pickLoc(e as unknown as Record<string, unknown>, 'role', cvLang)}, {e.org}
                    </span>
                    <span>
                      {pickLoc(e as unknown as Record<string, unknown>, 'period', cvLang)}
                    </span>
                  </div>
                  <p>{pickLoc(e as unknown as Record<string, unknown>, 'desc', cvLang)}</p>
                </div>
              ))
            )}

            <h2>{cvT.s_skills}</h2>
            <ul>
              {skillCats.map(({ key, labelKey }) => {
                const list = skills
                  .filter((s) => s.category === key)
                  .map((s) => pickLoc(s as unknown as Record<string, unknown>, 'name', cvLang));
                if (list.length === 0) return null;
                return (
                  <li key={key}>
                    <b>{cvT[labelKey] as string}:</b> {list.join(', ')}
                  </li>
                );
              })}
            </ul>

            <h2>{cvT.s_proj}</h2>
            {projects.length === 0 ? (
              <p>{cvT.ph}</p>
            ) : (
              projects.map((p) => (
                <p key={p.id}>
                  <b>{pickLoc(p as unknown as Record<string, unknown>, 'title', cvLang)}</b> (
                  {(p.tech || []).join(', ')}) –{' '}
                  {pickLoc(p as unknown as Record<string, unknown>, 'desc', cvLang)}
                </p>
              ))
            )}

            <h2>{cvT.s_cert}</h2>
            {certs.length === 0 ? (
              <p>{cvT.ph}</p>
            ) : (
              certs.map((c) => (
                <p key={c.id}>
                  {pickLoc(c as unknown as Record<string, unknown>, 'title', cvLang)}, {c.issuer}{' '}
                  {c.year}
                </p>
              ))
            )}
          </div>
        </div>
      </div>

      <div className={`toast ${toastShow ? 'show' : ''}`} role="status">
        {toastMsg}
      </div>
    </>
  );
}
