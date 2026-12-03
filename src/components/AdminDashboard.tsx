'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  CertRow,
  ExperienceRow,
  PortfolioData,
  ProfileRow,
  ProjectCategory,
  ProjectRow,
  SkillCategory,
  SkillRow,
} from '@/types/portfolio';

type Tab = 'profile' | 'skills' | 'projects' | 'experience' | 'certs';

export function AdminDashboard({
  initialData,
  userEmail,
}: {
  initialData: PortfolioData;
  userEmail: string;
}) {
  const router = useRouter();
  const supabase = createClient();

  const [tab, setTab] = useState<Tab>('profile');
  const [profile, setProfile] = useState<ProfileRow>(initialData.profile);
  const [skills, setSkills] = useState<SkillRow[]>(initialData.skills);
  const [projects, setProjects] = useState<ProjectRow[]>(initialData.projects);
  const [experience, setExperience] = useState<ExperienceRow[]>(initialData.experience);
  const [certs, setCerts] = useState<CertRow[]>(initialData.certs);

  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');

  // Skill form
  const [skillCat, setSkillCat] = useState<SkillCategory>('prog');
  const [skillId, setSkillId] = useState('');
  const [skillEn, setSkillEn] = useState('');
  const [skillKo, setSkillKo] = useState('');

  // Project form
  const [editProj, setEditProj] = useState<Partial<ProjectRow> | null>(null);
  const [projTechText, setProjTechText] = useState('');

  // Experience form
  const [editExp, setEditExp] = useState<Partial<ExperienceRow> | null>(null);

  // Cert form
  const [editCert, setEditCert] = useState<Partial<CertRow> | null>(null);

  const notify = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3500);
  };

  const uploadImage = async (file: File, folder: string): Promise<string | null> => {
    setBusy(true);
    try {
      const ext = file.name.split('.').pop();
      const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { error } = await supabase.storage
        .from('portfolio-media')
        .upload(path, file, { upsert: true });
      if (error) throw error;
      const { data } = supabase.storage.from('portfolio-media').getPublicUrl(path);
      return data.publicUrl;
    } catch (err: unknown) {
      notify(err instanceof Error ? err.message : 'Gagal mengunggah gambar.');
      return null;
    } finally {
      setBusy(false);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  // ==================== PROFILE ====================
  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { error } = await supabase
        .from('profile')
        .upsert({ ...profile, id: 1, updated_at: new Date().toISOString() });
      if (error) throw error;
      notify('Profil berhasil disimpan.');
      router.refresh();
    } catch (err: unknown) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan profil.');
    } finally {
      setBusy(false);
    }
  };

  // ==================== SKILLS ====================
  const addSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillId.trim()) return;
    setBusy(true);
    try {
      const { data, error } = await supabase
        .from('skills')
        .insert({
          category: skillCat,
          name_id: skillId.trim(),
          name_en: (skillEn || skillId).trim(),
          name_ko: (skillKo || skillEn || skillId).trim(),
          sort_order: skills.length + 1,
        })
        .select()
        .single();
      if (error) throw error;
      setSkills((prev) => [...prev, data as SkillRow]);
      setSkillId('');
      setSkillEn('');
      setSkillKo('');
      notify('Skill ditambahkan.');
      router.refresh();
    } catch (err: unknown) {
      notify(err instanceof Error ? err.message : 'Gagal menambah skill.');
    } finally {
      setBusy(false);
    }
  };

  const deleteSkill = async (id: string) => {
    const { error } = await supabase.from('skills').delete().eq('id', id);
    if (!error) {
      setSkills((prev) => prev.filter((s) => s.id !== id));
      notify('Skill dihapus.');
      router.refresh();
    }
  };

  // ==================== PROJECTS ====================
  const openNewProject = () => {
    setEditProj({
      slug: '',
      cat: 'web',
      title_id: '',
      title_en: '',
      title_ko: '',
      desc_id: '',
      desc_en: '',
      desc_ko: '',
      role_id: '',
      role_en: '',
      role_ko: '',
      problem_id: '',
      problem_en: '',
      problem_ko: '',
      process_id: '',
      process_en: '',
      process_ko: '',
      result_id: '',
      result_en: '',
      result_ko: '',
      tech: [],
      thumbnail: '',
      github: '',
      demo: '',
      figma: '',
      period: '',
      is_featured: false,
      sort_order: projects.length + 1,
    });
    setProjTechText('');
  };

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editProj) return;
    setBusy(true);
    try {
      const slug =
        editProj.slug?.trim() ||
        (editProj.title_en || editProj.title_id || 'project')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');

      const payload = {
        ...editProj,
        slug,
        tech: projTechText
          .split(',')
          .map((x) => x.trim())
          .filter(Boolean),
      };

      if (editProj.id) {
        const { data, error } = await supabase
          .from('projects')
          .update(payload)
          .eq('id', editProj.id)
          .select()
          .single();
        if (error) throw error;
        setProjects((prev) =>
          prev.map((p) => (p.id === editProj.id ? (data as ProjectRow) : p))
        );
      } else {
        const { data, error } = await supabase
          .from('projects')
          .insert(payload)
          .select()
          .single();
        if (error) throw error;
        setProjects((prev) => [...prev, data as ProjectRow]);
      }
      setEditProj(null);
      notify('Proyek disimpan.');
      router.refresh();
    } catch (err: unknown) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan proyek.');
    } finally {
      setBusy(false);
    }
  };

  const toggleFeatured = async (p: ProjectRow) => {
    const { error } = await supabase
      .from('projects')
      .update({ is_featured: !p.is_featured })
      .eq('id', p.id);
    if (!error) {
      setProjects((prev) =>
        prev.map((x) => (x.id === p.id ? { ...x, is_featured: !x.is_featured } : x))
      );
      notify('Status featured diperbarui.');
      router.refresh();
    }
  };

  const deleteProject = async (id: string) => {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (!error) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      notify('Proyek dihapus.');
      router.refresh();
    }
  };

  // ==================== EXPERIENCE ====================
  const saveExp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editExp) return;
    setBusy(true);
    try {
      if (editExp.id) {
        const { data, error } = await supabase
          .from('experience')
          .update(editExp)
          .eq('id', editExp.id)
          .select()
          .single();
        if (error) throw error;
        setExperience((prev) =>
          prev.map((x) => (x.id === editExp.id ? (data as ExperienceRow) : x))
        );
      } else {
        const { data, error } = await supabase
          .from('experience')
          .insert({ ...editExp, sort_order: experience.length + 1 })
          .select()
          .single();
        if (error) throw error;
        setExperience((prev) => [...prev, data as ExperienceRow]);
      }
      setEditExp(null);
      notify('Pengalaman disimpan.');
      router.refresh();
    } catch (err: unknown) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan pengalaman.');
    } finally {
      setBusy(false);
    }
  };

  const deleteExp = async (id: string) => {
    const { error } = await supabase.from('experience').delete().eq('id', id);
    if (!error) {
      setExperience((prev) => prev.filter((x) => x.id !== id));
      notify('Pengalaman dihapus.');
      router.refresh();
    }
  };

  // ==================== CERTS ====================
  const saveCert = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editCert) return;
    setBusy(true);
    try {
      if (editCert.id) {
        const { data, error } = await supabase
          .from('certs')
          .update(editCert)
          .eq('id', editCert.id)
          .select()
          .single();
        if (error) throw error;
        setCerts((prev) =>
          prev.map((x) => (x.id === editCert.id ? (data as CertRow) : x))
        );
      } else {
        const { data, error } = await supabase
          .from('certs')
          .insert({ ...editCert, sort_order: certs.length + 1 })
          .select()
          .single();
        if (error) throw error;
        setCerts((prev) => [...prev, data as CertRow]);
      }
      setEditCert(null);
      notify('Sertifikat disimpan.');
      router.refresh();
    } catch (err: unknown) {
      notify(err instanceof Error ? err.message : 'Gagal menyimpan sertifikat.');
    } finally {
      setBusy(false);
    }
  };

  const deleteCert = async (id: string) => {
    const { error } = await supabase.from('certs').delete().eq('id', id);
    if (!error) {
      setCerts((prev) => prev.filter((x) => x.id !== id));
      notify('Sertifikat dihapus.');
      router.refresh();
    }
  };

  return (
    <>
      <div className="sky" aria-hidden="true" />
      <nav className="site-nav">
        <div className="wrap nav-inner">
          <span className="logo">Admin · {userEmail}</span>
          <Link className="btn" href="/" target="_blank">
            Lihat Situs
          </Link>
          <button type="button" className="btn main" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <main className="wrap" style={{ padding: '36px 0 80px' }}>
        {notice && (
          <div
            className="card"
            style={{
              marginBottom: 18,
              padding: '12px 18px',
              background: 'var(--ink)',
              color: 'var(--bg)',
            }}
          >
            {notice}
          </div>
        )}

        <div className="filters" style={{ marginBottom: 24 }}>
          {(
            [
              ['profile', 'Profile'],
              ['skills', 'Skills'],
              ['projects', 'Projects'],
              ['experience', 'Experience'],
              ['certs', 'Certifications'],
            ] as [Tab, string][]
          ).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              className="btn"
              aria-pressed={tab === k}
              onClick={() => setTab(k)}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* PROFILE TAB */}
        {tab === 'profile' && (
          <form className="card contact-form" onSubmit={saveProfile}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: '1.35rem' }}>Profil &amp; Foto Lanyard</h2>
              <button className="btn main" type="submit" disabled={busy}>
                {busy ? 'Menyimpan...' : 'Simpan Profil'}
              </button>
            </div>

            <div className="row" style={{ marginTop: 8 }}>
              {profile.photo && (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  style={{ width: 72, height: 72, borderRadius: 14, objectFit: 'cover' }}
                />
              )}
              <label style={{ fontSize: '0.88rem' }}>
                Unggah Foto ke Supabase Storage:
                <input
                  type="file"
                  accept="image/*"
                  style={{ display: 'block', marginTop: 6 }}
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const url = await uploadImage(f, 'avatars');
                    if (url) setProfile({ ...profile, photo: url });
                  }}
                />
              </label>
            </div>

            <div className="grid">
              <label>
                <span>Nama</span>
                <input
                  className="field-input"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
              </label>
              <label>
                <span>Email</span>
                <input
                  className="field-input"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </label>
              <label>
                <span>GitHub URL</span>
                <input
                  className="field-input"
                  value={profile.github}
                  onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                />
              </label>
              <label>
                <span>LinkedIn URL</span>
                <input
                  className="field-input"
                  value={profile.linkedin}
                  onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
                />
              </label>
              <label>
                <span>Lokasi</span>
                <input
                  className="field-input"
                  value={profile.location}
                  onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                />
              </label>
            </div>

            {(['id', 'en', 'ko'] as const).map((l) => (
              <div
                key={l}
                style={{
                  border: '1px solid var(--line)',
                  borderRadius: 16,
                  padding: 16,
                  display: 'grid',
                  gap: 10,
                }}
              >
                <strong>Bahasa: {l.toUpperCase()}</strong>
                <input
                  className="field-input"
                  placeholder={`Status (${l})`}
                  value={profile[`status_${l}`]}
                  onChange={(e) => setProfile({ ...profile, [`status_${l}`]: e.target.value })}
                />
                <input
                  className="field-input"
                  placeholder={`Headline (${l})`}
                  value={profile[`headline_${l}`]}
                  onChange={(e) => setProfile({ ...profile, [`headline_${l}`]: e.target.value })}
                />
                <textarea
                  className="field-textarea"
                  placeholder={`Intro (${l})`}
                  value={profile[`intro_${l}`]}
                  onChange={(e) => setProfile({ ...profile, [`intro_${l}`]: e.target.value })}
                />
                <textarea
                  className="field-textarea"
                  placeholder={`About Paragraf 1 (${l})`}
                  value={profile[`about1_${l}`]}
                  onChange={(e) => setProfile({ ...profile, [`about1_${l}`]: e.target.value })}
                />
                <textarea
                  className="field-textarea"
                  placeholder={`About Paragraf 2 (${l})`}
                  value={profile[`about2_${l}`]}
                  onChange={(e) => setProfile({ ...profile, [`about2_${l}`]: e.target.value })}
                />
              </div>
            ))}
          </form>
        )}

        {/* SKILLS TAB */}
        {tab === 'skills' && (
          <div className="card" style={{ display: 'grid', gap: 18 }}>
            <h2 style={{ fontSize: '1.35rem' }}>Kelola Skills</h2>
            <form onSubmit={addSkill} className="row">
              <select
                className="cv-select"
                value={skillCat}
                onChange={(e) => setSkillCat(e.target.value as SkillCategory)}
              >
                <option value="prog">Programming</option>
                <option value="front">Frontend</option>
                <option value="ux">UI/UX</option>
                <option value="db">Database</option>
                <option value="tools">Tools</option>
                <option value="soft">Soft Skills</option>
              </select>
              <input
                className="field-input"
                style={{ maxWidth: 180 }}
                placeholder="Nama (ID) *"
                required
                value={skillId}
                onChange={(e) => setSkillId(e.target.value)}
              />
              <input
                className="field-input"
                style={{ maxWidth: 180 }}
                placeholder="Nama (EN)"
                value={skillEn}
                onChange={(e) => setSkillEn(e.target.value)}
              />
              <input
                className="field-input"
                style={{ maxWidth: 180 }}
                placeholder="Nama (KO)"
                value={skillKo}
                onChange={(e) => setSkillKo(e.target.value)}
              />
              <button className="btn main" type="submit" disabled={busy}>
                Tambah
              </button>
            </form>

            <div className="chips">
              {skills.map((s) => (
                <span key={s.id} className="chip">
                  [{s.category}] {s.name_id}
                  <button
                    type="button"
                    onClick={() => deleteSkill(s.id)}
                    style={{
                      marginLeft: 8,
                      background: 'none',
                      border: 0,
                      cursor: 'pointer',
                      fontWeight: 700,
                    }}
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {tab === 'projects' && (
          <div className="card" style={{ display: 'grid', gap: 18 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: '1.35rem' }}>Kelola Proyek</h2>
              <button type="button" className="btn main" onClick={openNewProject}>
                Tambah Proyek
              </button>
            </div>

            {editProj ? (
              <form onSubmit={saveProject} className="contact-form">
                <div className="grid">
                  <select
                    className="cv-select"
                    value={editProj.cat || 'web'}
                    onChange={(e) =>
                      setEditProj({ ...editProj, cat: e.target.value as ProjectCategory })
                    }
                  >
                    <option value="ux">UI/UX Design</option>
                    <option value="web">Web Development</option>
                    <option value="swe">Software Engineering</option>
                    <option value="ml">Machine Learning</option>
                    <option value="acad">Academic</option>
                  </select>
                  <input
                    className="field-input"
                    placeholder="Slug (opsional)"
                    value={editProj.slug || ''}
                    onChange={(e) => setEditProj({ ...editProj, slug: e.target.value })}
                  />
                  <input
                    className="field-input"
                    placeholder="Periode (mis. Jun 2025 - Jul 2025)"
                    value={editProj.period || ''}
                    onChange={(e) => setEditProj({ ...editProj, period: e.target.value })}
                  />
                </div>
                <input
                  className="field-input"
                  placeholder="Tech stack (pisahkan koma: Figma, Next.js, Supabase)"
                  value={projTechText}
                  onChange={(e) => setProjTechText(e.target.value)}
                />
                <div className="grid">
                  <input
                    className="field-input"
                    placeholder="GitHub URL"
                    value={editProj.github || ''}
                    onChange={(e) => setEditProj({ ...editProj, github: e.target.value })}
                  />
                  <input
                    className="field-input"
                    placeholder="Demo URL"
                    value={editProj.demo || ''}
                    onChange={(e) => setEditProj({ ...editProj, demo: e.target.value })}
                  />
                  <input
                    className="field-input"
                    placeholder="Figma URL"
                    value={editProj.figma || ''}
                    onChange={(e) => setEditProj({ ...editProj, figma: e.target.value })}
                  />
                </div>
                <label style={{ fontSize: '0.88rem' }}>
                  Thumbnail Proyek (Supabase Storage):
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'block', marginTop: 6 }}
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadImage(f, 'projects');
                      if (url) setEditProj({ ...editProj, thumbnail: url });
                    }}
                  />
                </label>

                {(['id', 'en', 'ko'] as const).map((l) => (
                  <div
                    key={l}
                    style={{
                      border: '1px solid var(--line)',
                      borderRadius: 16,
                      padding: 14,
                      display: 'grid',
                      gap: 8,
                    }}
                  >
                    <strong>Konten ({l.toUpperCase()})</strong>
                    <input
                      className="field-input"
                      required
                      placeholder={`Judul (${l}) *`}
                      value={(editProj[`title_${l}` as keyof ProjectRow] as string) || ''}
                      onChange={(e) =>
                        setEditProj({ ...editProj, [`title_${l}`]: e.target.value })
                      }
                    />
                    <input
                      className="field-input"
                      placeholder={`Peran (${l})`}
                      value={(editProj[`role_${l}` as keyof ProjectRow] as string) || ''}
                      onChange={(e) =>
                        setEditProj({ ...editProj, [`role_${l}`]: e.target.value })
                      }
                    />
                    <textarea
                      className="field-textarea"
                      placeholder={`Deskripsi (${l})`}
                      value={(editProj[`desc_${l}` as keyof ProjectRow] as string) || ''}
                      onChange={(e) =>
                        setEditProj({ ...editProj, [`desc_${l}`]: e.target.value })
                      }
                    />
                    <textarea
                      className="field-textarea"
                      placeholder={`Permasalahan (${l})`}
                      value={(editProj[`problem_${l}` as keyof ProjectRow] as string) || ''}
                      onChange={(e) =>
                        setEditProj({ ...editProj, [`problem_${l}`]: e.target.value })
                      }
                    />
                    <textarea
                      className="field-textarea"
                      placeholder={`Proses (${l})`}
                      value={(editProj[`process_${l}` as keyof ProjectRow] as string) || ''}
                      onChange={(e) =>
                        setEditProj({ ...editProj, [`process_${l}`]: e.target.value })
                      }
                    />
                    <textarea
                      className="field-textarea"
                      placeholder={`Hasil (${l})`}
                      value={(editProj[`result_${l}` as keyof ProjectRow] as string) || ''}
                      onChange={(e) =>
                        setEditProj({ ...editProj, [`result_${l}`]: e.target.value })
                      }
                    />
                  </div>
                ))}

                <label className="row" style={{ gap: 8 }}>
                  <input
                    type="checkbox"
                    checked={Boolean(editProj.is_featured)}
                    onChange={(e) =>
                      setEditProj({ ...editProj, is_featured: e.target.checked })
                    }
                  />
                  <span>Tampilkan sebagai Featured Project</span>
                </label>

                <div className="row">
                  <button className="btn main" type="submit" disabled={busy}>
                    Simpan Proyek
                  </button>
                  <button
                    className="btn"
                    type="button"
                    onClick={() => setEditProj(null)}
                  >
                    Batal
                  </button>
                </div>
              </form>
            ) : (
              <div style={{ display: 'grid', gap: 12 }}>
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="row"
                    style={{
                      justifyContent: 'space-between',
                      border: '1px solid var(--line)',
                      borderRadius: 16,
                      padding: 14,
                    }}
                  >
                    <div>
                      <strong>{p.title_id}</strong>
                      <div style={{ fontSize: '0.84rem', color: 'var(--mute)' }}>
                        {p.cat.toUpperCase()} · {p.period || 'Tanpa periode'}
                      </div>
                    </div>
                    <div className="row">
                      <button
                        type="button"
                        className="btn"
                        aria-pressed={p.is_featured}
                        onClick={() => toggleFeatured(p)}
                      >
                        {p.is_featured ? 'Featured: Ya' : 'Featured: Tidak'}
                      </button>
                      <button
                        type="button"
                        className="btn"
                        onClick={() => {
                          setEditProj(p);
                          setProjTechText((p.tech || []).join(', '));
                        }}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn"
                        onClick={() => deleteProject(p.id)}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* EXPERIENCE TAB */}
        {tab === 'experience' && (
          <div className="card" style={{ display: 'grid', gap: 18 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: '1.35rem' }}>Kelola Pengalaman</h2>
              <button
                type="button"
                className="btn main"
                onClick={() =>
                  setEditExp({
                    org: '',
                    role_id: '',
                    role_en: '',
                    role_ko: '',
                    period_id: '',
                    period_en: '',
                    period_ko: '',
                    desc_id: '',
                    desc_en: '',
                    desc_ko: '',
                  })
                }
              >
                Tambah Pengalaman
              </button>
            </div>

            {editExp ? (
              <form onSubmit={saveExp} className="contact-form">
                <input
                  className="field-input"
                  required
                  placeholder="Organisasi / Institusi *"
                  value={editExp.org || ''}
                  onChange={(e) => setEditExp({ ...editExp, org: e.target.value })}
                />
                {(['id', 'en', 'ko'] as const).map((l) => (
                  <div
                    key={l}
                    style={{
                      border: '1px solid var(--line)',
                      borderRadius: 16,
                      padding: 14,
                      display: 'grid',
                      gap: 8,
                    }}
                  >
                    <strong>{l.toUpperCase()}</strong>
                    <input
                      className="field-input"
                      required
                      placeholder={`Peran (${l}) *`}
                      value={(editExp[`role_${l}` as keyof ExperienceRow] as string) || ''}
                      onChange={(e) =>
                        setEditExp({ ...editExp, [`role_${l}`]: e.target.value })
                      }
                    />
                    <input
                      className="field-input"
                      required
                      placeholder={`Periode (${l}) *`}
                      value={(editExp[`period_${l}` as keyof ExperienceRow] as string) || ''}
                      onChange={(e) =>
                        setEditExp({ ...editExp, [`period_${l}`]: e.target.value })
                      }
                    />
                    <textarea
                      className="field-textarea"
                      placeholder={`Deskripsi (${l})`}
                      value={(editExp[`desc_${l}` as keyof ExperienceRow] as string) || ''}
                      onChange={(e) =>
                        setEditExp({ ...editExp, [`desc_${l}`]: e.target.value })
                      }
                    />
                  </div>
                ))}
                <div className="row">
                  <button className="btn main" type="submit" disabled={busy}>
                    Simpan
                  </button>
                  <button
                    className="btn"
                    type="button"
                    onClick={() => setEditExp(null)}
                  >
                    Batal
                  </button>
                </div>
              </form>
            ) : (
              <div style={{ display: 'grid', gap: 12 }}>
                {experience.map((e) => (
                  <div
                    key={e.id}
                    className="row"
                    style={{
                      justifyContent: 'space-between',
                      border: '1px solid var(--line)',
                      borderRadius: 16,
                      padding: 14,
                    }}
                  >
                    <div>
                      <strong>
                        {e.role_id} · {e.org}
                      </strong>
                      <div style={{ fontSize: '0.84rem', color: 'var(--mute)' }}>
                        {e.period_id}
                      </div>
                    </div>
                    <div className="row">
                      <button
                        type="button"
                        className="btn"
                        onClick={() => setEditExp(e)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn"
                        onClick={() => deleteExp(e.id)}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CERTS TAB */}
        {tab === 'certs' && (
          <div className="card" style={{ display: 'grid', gap: 18 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: '1.35rem' }}>Kelola Sertifikat</h2>
              <button
                type="button"
                className="btn main"
                onClick={() =>
                  setEditCert({
                    title_id: '',
                    title_en: '',
                    title_ko: '',
                    issuer: '',
                    year: '',
                    image: '',
                    credential_url: '',
                  })
                }
              >
                Tambah Sertifikat
              </button>
            </div>

            {editCert ? (
              <form onSubmit={saveCert} className="contact-form">
                <div className="grid">
                  <input
                    className="field-input"
                    required
                    placeholder="Penerbit *"
                    value={editCert.issuer || ''}
                    onChange={(e) => setEditCert({ ...editCert, issuer: e.target.value })}
                  />
                  <input
                    className="field-input"
                    required
                    placeholder="Tahun / Tanggal *"
                    value={editCert.year || ''}
                    onChange={(e) => setEditCert({ ...editCert, year: e.target.value })}
                  />
                  <input
                    className="field-input"
                    placeholder="URL Kredensial (opsional)"
                    value={editCert.credential_url || ''}
                    onChange={(e) =>
                      setEditCert({ ...editCert, credential_url: e.target.value })
                    }
                  />
                </div>
                <label style={{ fontSize: '0.88rem' }}>
                  Gambar Sertifikat (Supabase Storage):
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'block', marginTop: 6 }}
                    onChange={async (e) => {
                      const f = e.target.files?.[0];
                      if (!f) return;
                      const url = await uploadImage(f, 'certs');
                      if (url) setEditCert({ ...editCert, image: url });
                    }}
                  />
                </label>
                {(['id', 'en', 'ko'] as const).map((l) => (
                  <input
                    key={l}
                    className="field-input"
                    required
                    placeholder={`Judul Sertifikat (${l}) *`}
                    value={(editCert[`title_${l}` as keyof CertRow] as string) || ''}
                    onChange={(e) =>
                      setEditCert({ ...editCert, [`title_${l}`]: e.target.value })
                    }
                  />
                ))}
                <div className="row">
                  <button className="btn main" type="submit" disabled={busy}>
                    Simpan
                  </button>
                  <button
                    className="btn"
                    type="button"
                    onClick={() => setEditCert(null)}
                  >
                    Batal
                  </button>
                </div>
              </form>
            ) : (
              <div style={{ display: 'grid', gap: 12 }}>
                {certs.map((c) => (
                  <div
                    key={c.id}
                    className="row"
                    style={{
                      justifyContent: 'space-between',
                      border: '1px solid var(--line)',
                      borderRadius: 16,
                      padding: 14,
                    }}
                  >
                    <div>
                      <strong>{c.title_id}</strong>
                      <div style={{ fontSize: '0.84rem', color: 'var(--mute)' }}>
                        {c.issuer} · {c.year}
                      </div>
                    </div>
                    <div className="row">
                      <button
                        type="button"
                        className="btn"
                        onClick={() => setEditCert(c)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn"
                        onClick={() => deleteCert(c.id)}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </>
  );
}
