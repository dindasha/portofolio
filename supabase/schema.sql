-- ============================================================
-- SUPABASE SCHEMA & SEED DATA (DINDA SHAUMI SALSABILA)
-- Jalankan di Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================

-- 1. PROFILE (Single Row, id = 1)
create table if not exists public.profile (
  id integer primary key default 1 check (id = 1),
  name text not null default 'Dinda Shaumi Salsabila',
  email text default 'dinda.placeholder@email.com',
  linkedin text default 'https://linkedin.com/in/dinda-shaumi-salsabila',
  github text default 'https://github.com/dindasha',
  photo text default '/images/dinda.jpg',
  location text default 'Bandar Lampung, Indonesia',
  -- Multilingual fields (id, en, ko)
  status_id text not null default 'Mahasiswa Ilmu Komputer · Universitas Lampung',
  status_en text not null default 'Computer Science Student · Universitas Lampung',
  status_ko text not null default '컴퓨터공학 학생 · 람풍대학교',
  headline_id text not null default 'Software Engineering, UI/UX Design, dan Quality Assurance',
  headline_en text not null default 'Software Engineering, UI/UX Design, and Quality Assurance',
  headline_ko text not null default '소프트웨어 엔지니어링, UI/UX 디자인, 품질 보증(QA)',
  intro_id text not null default 'Saya membangun produk digital yang rapi, mudah dipakai, dan teruji. Saat ini fokus mendalami UI/UX Design, Front-End Web Development, dan dasar-dasar Quality Assurance.',
  intro_en text not null default 'I build digital products that are clean, usable, and well tested. Currently focused on UI/UX Design, Front-End Web Development, and Quality Assurance fundamentals.',
  intro_ko text not null default '깔끔하고 사용하기 쉬우며 검증된 디지털 제품을 만듭니다. 현재 UI/UX 디자인, 프론트엔드 웹 개발, 품질 보증(QA) 기초에 집중하고 있습니다.',
  about1_id text not null default 'Halo, saya Dinda, mahasiswa Ilmu Komputer di Universitas Lampung. Saya senang mempelajari bagaimana sebuah ide berubah menjadi produk nyata yang dapat digunakan, mulai dari merancang antarmuka di Figma hingga mengembangkannya menjadi website responsif dengan HTML, CSS, Tailwind CSS, PHP, dan Laravel.',
  about1_en text not null default 'Hi, I am Dinda, a Computer Science student at Universitas Lampung. I enjoy learning how an idea turns into a real, usable product, from designing interfaces in Figma to building responsive websites with HTML, CSS, Tailwind CSS, PHP, and Laravel.',
  about1_ko text not null default '안녕하세요, 람풍대학교에서 컴퓨터공학을 전공하고 있는 딘다입니다. Figma로 인터페이스를 설계하고 HTML, CSS, Tailwind CSS, PHP, Laravel로 반응형 웹사이트를 구현하며 아이디어를 실제 제품으로 만드는 과정을 즐깁니다.',
  about2_id text not null default 'Saya juga mempelajari Software Quality Assurance (QA) untuk memastikan aplikasi berjalan lancar dan mudah dipakai. Di luar kelas, saya aktif dalam proyek tim, asisten dosen, dan organisasi mahasiswa.',
  about2_en text not null default 'I am also exploring Software Quality Assurance (QA) to make sure the apps I build run smoothly and are easy to use. Outside of classes, I stay active in team projects, teaching assistantships, and student organizations.',
  about2_ko text not null default '또한 애플리케이션이 원활하게 작동하고 사용하기 쉽도록 소프트웨어 품질 보증(QA)도 공부하고 있습니다. 수업 외에는 팀 프로젝트, 조교 활동, 학생회 활동에 참여하고 있습니다.',
  updated_at timestamptz default now()
);

-- 2. SKILLS (dengan kolom id, en, ko untuk nama kategori/label jika diperlukan)
create table if not exists public.skills (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('prog', 'front', 'ux', 'db', 'tools', 'soft')),
  name_id text not null,
  name_en text not null,
  name_ko text not null,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- 3. PROJECTS (dengan kolom id, en, ko + slug + is_featured)
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  cat text not null check (cat in ('ux', 'web', 'swe', 'ml', 'acad')),
  title_id text not null,
  title_en text not null,
  title_ko text not null,
  desc_id text default '',
  desc_en text default '',
  desc_ko text default '',
  role_id text default '',
  role_en text default '',
  role_ko text default '',
  problem_id text default '',
  problem_en text default '',
  problem_ko text default '',
  process_id text default '',
  process_en text default '',
  process_ko text default '',
  result_id text default '',
  result_en text default '',
  result_ko text default '',
  tech text[] default '{}',
  thumbnail text default '',
  github text default '',
  demo text default '',
  figma text default '',
  period text default '',
  is_featured boolean default false,
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- 4. EXPERIENCE (dengan kolom id, en, ko)
create table if not exists public.experience (
  id uuid primary key default gen_random_uuid(),
  org text not null,
  role_id text not null,
  role_en text not null,
  role_ko text not null,
  period_id text not null,
  period_en text not null,
  period_ko text not null,
  desc_id text default '',
  desc_en text default '',
  desc_ko text default '',
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- 5. CERTS (dengan kolom id, en, ko)
create table if not exists public.certs (
  id uuid primary key default gen_random_uuid(),
  title_id text not null,
  title_en text not null,
  title_ko text not null,
  issuer text not null,
  year text not null,
  image text default '',
  credential_url text default '',
  sort_order integer default 0,
  created_at timestamptz default now()
);

-- ============================================================
-- ROW LEVEL SECURITY (RLS) - HANYA ADMIN YANG BISA MENULIS
-- ============================================================
alter table public.profile enable row level security;
alter table public.skills enable row level security;
alter table public.projects enable row level security;
alter table public.experience enable row level security;
alter table public.certs enable row level security;

-- Public READ
create policy "Public read profile" on public.profile for select using (true);
create policy "Public read skills" on public.skills for select using (true);
create policy "Public read projects" on public.projects for select using (true);
create policy "Public read experience" on public.experience for select using (true);
create policy "Public read certs" on public.certs for select using (true);

-- Authenticated Admin WRITE
create policy "Admin write profile" on public.profile for all to authenticated using (true) with check (true);
create policy "Admin write skills" on public.skills for all to authenticated using (true) with check (true);
create policy "Admin write projects" on public.projects for all to authenticated using (true) with check (true);
create policy "Admin write experience" on public.experience for all to authenticated using (true) with check (true);
create policy "Admin write certs" on public.certs for all to authenticated using (true) with check (true);

-- ============================================================
-- STORAGE BUCKET (portfolio-media)
-- ============================================================
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

create policy "Public view portfolio-media"
on storage.objects for select
using (bucket_id = 'portfolio-media');

create policy "Admin insert portfolio-media"
on storage.objects for insert to authenticated
with check (bucket_id = 'portfolio-media');

create policy "Admin update portfolio-media"
on storage.objects for update to authenticated
using (bucket_id = 'portfolio-media');

create policy "Admin delete portfolio-media"
on storage.objects for delete to authenticated
using (bucket_id = 'portfolio-media');

-- ============================================================
-- SEED DATA NYATA (BERDASARKAN PROFIL GITHUB & LINKEDIN DINDA)
-- ============================================================
insert into public.profile (id) values (1) on conflict (id) do nothing;

insert into public.skills (category, name_id, name_en, name_ko, sort_order) values
  ('prog', 'PHP', 'PHP', 'PHP', 1),
  ('prog', 'Kotlin', 'Kotlin', 'Kotlin', 2),
  ('prog', 'JavaScript', 'JavaScript', 'JavaScript', 3),
  ('front', 'HTML', 'HTML', 'HTML', 1),
  ('front', 'CSS', 'CSS', 'CSS', 2),
  ('front', 'Tailwind CSS', 'Tailwind CSS', 'Tailwind CSS', 3),
  ('front', 'Laravel (Blade)', 'Laravel (Blade)', 'Laravel (Blade)', 4),
  ('ux', 'Figma', 'Figma', 'Figma', 1),
  ('ux', 'User Interface Design', 'User Interface Design', 'UI 디자인', 2),
  ('ux', 'User Experience (UX)', 'User Experience (UX)', 'UX 디자인', 3),
  ('ux', 'Wireframing & Prototyping', 'Wireframing & Prototyping', '와이어프레임 및 프로토타이핑', 4),
  ('db', 'MySQL', 'MySQL', 'MySQL', 1),
  ('db', 'Supabase', 'Supabase', 'Supabase', 2),
  ('tools', 'Git & GitHub', 'Git & GitHub', 'Git & GitHub', 1),
  ('tools', 'Microsoft Excel', 'Microsoft Excel', 'Microsoft Excel', 2),
  ('tools', 'LibreOffice', 'LibreOffice', 'LibreOffice', 3),
  ('tools', 'Manual Testing & QA', 'Manual Testing & QA', '수동 테스트 및 QA', 4),
  ('soft', 'Kerja tim', 'Teamwork', '팀워크', 1),
  ('soft', 'Tutoring', 'Tutoring', '튜터링', 2),
  ('soft', 'Negosiasi & Sponsorship', 'Negotiation & Sponsorship', '협상 및 스폰서십', 3),
  ('soft', 'Manajemen Keuangan', 'Financial Management', '재무 관리', 4);

insert into public.projects (
  slug, cat, title_id, title_en, title_ko, desc_id, desc_en, desc_ko,
  role_id, role_en, role_ko, problem_id, problem_en, problem_ko,
  process_id, process_en, process_ko, result_id, result_en, result_ko,
  tech, github, demo, period, is_featured, sort_order
) values
  (
    'liku-saku-app',
    'ux',
    'Liku Saku — Aplikasi Pengelolaan Sampah & Kompos',
    'Liku Saku — Waste Management & Composting App',
    'Liku Saku — 폐기물 관리 및 퇴비화 앱',
    'Merancang konsep UI/UX untuk aplikasi mobile edukasi pengelolaan sampah dan pembuatan kompos bersama tim (Feny Adria & Bintang).',
    'Designed a UI/UX concept for a waste management and composting education mobile app with contributors (Feny Adria & Bintang).',
    '팀원(Feny Adria, Bintang)과 함께 폐기물 관리 및 퇴비화 교육 모바일 앱의 UI/UX 콘셉트를 설계했습니다.',
    'UI/UX Designer',
    'UI/UX Designer',
    'UI/UX 디자이너',
    'Pengguna kesulitan memilah sampah organik dan mencari panduan pembuatan kompos rumah tangga yang praktis.',
    'Users often struggle to sort organic waste and find practical step-by-step guidance for home composting.',
    '사용자들이 유기성 폐기물을 분류하고 가정에서 퇴비를 만드는 실용적인 가이드를 찾기 어려웠습니다.',
    'Menyusun alur pengguna, wireframe, dan prototipe interaktif di Figma yang kemudian mendukung implementasi Kotlin.',
    'Created user flows, wireframes, and interactive prototypes in Figma to support the Kotlin mobile implementation.',
    'Figma에서 사용자 흐름, 와이어프레임, 인터랙티브 프로토타입을 제작해 Kotlin 앱 구현을 지원했습니다.',
    'Menghasilkan desain antarmuka terstruktur untuk aplikasi edukasi lingkungan.',
    'Delivered a structured UI/UX prototype for an environmental education mobile app.',
    '환경 교육 모바일 앱을 위한 체계적인 UI/UX 프로토타입을 완성했습니다.',
    ARRAY['Figma', 'UI/UX Design', 'Kotlin'],
    'https://github.com/iqlimajuliana/BelumTidur_Liku-Saku',
    '',
    'Jun 2025 - Jul 2025',
    true,
    1
  ),
  (
    'pwl-2a-web-project',
    'acad',
    'PWL 2A — Proyek Pemrograman Web Lanjut',
    'PWL 2A — Advanced Web Programming Project',
    'PWL 2A — 심화 웹 프로그래밍 프로젝트',
    'Proyek kolaborasi pengembangan aplikasi web menggunakan Laravel Blade dan Tailwind CSS.',
    'Collaborative web application project built with Laravel Blade and Tailwind CSS.',
    'Laravel Blade와 Tailwind CSS를 활용한 협업 웹 애플리케이션 프로젝트입니다.',
    'Front-End Developer',
    'Front-End Developer',
    '프론트엔드 개발자',
    'Membangun aplikasi web terstruktur untuk memenuhi proyek mata kuliah Pemrograman Web Lanjut.',
    'Building a structured web application for the Advanced Web Programming coursework.',
    '심화 웹 프로그래밍 과제를 위한 체계적인 웹 애플리케이션 구축이 목표였습니다.',
    'Mengimplementasikan tampilan Blade, styling Tailwind CSS, serta pengujian alur fitur bersama tim.',
    'Implemented Blade views, Tailwind CSS styling, and collaborative feature flow testing.',
    'Blade 뷰와 Tailwind CSS 스타일링을 구현하고 팀과 함께 기능 흐름을 테스트했습니다.',
    'Aplikasi web berjalan sesuai kebutuhan dan terdokumentasi di GitHub.',
    'Delivered a working web application documented on GitHub.',
    'GitHub에 문서화된 정상 작동 웹 애플리케이션을 완성했습니다.',
    ARRAY['Laravel', 'Blade', 'PHP', 'Tailwind CSS'],
    'https://github.com/keishaara/PWL_2A',
    'https://pwl2a-production.up.railway.app/',
    '2025 - 2026',
    true,
    2
  );

insert into public.experience (org, role_id, role_en, role_ko, period_id, period_en, period_ko, desc_id, desc_en, desc_ko, sort_order) values
  (
    'Universitas Lampung',
    'Koordinator Asisten Dosen Aplikasi Pengolah Angka',
    'Lead Teaching Assistant for Spreadsheet Applications',
    '스프레드시트 응용 수석 조교',
    'Sep 2026 - Sekarang',
    'Sep 2026 - Present',
    '2026년 9월 - 현재',
    'Mengkoordinasikan tim asisten dosen serta mengelola jadwal dan alur kerja praktikum mata kuliah Aplikasi Pengolah Angka.',
    'Coordinated the teaching assistant team and managed the schedule and workflow for the Spreadsheet Applications practicum course.',
    '실습 조교 팀을 조율하고 스프레드시트 응용 실습 과목의 일정과 진행 흐름을 관리했습니다.',
    1
  ),
  (
    'Universitas Lampung',
    'Asisten Dosen Aljabar Linear',
    'Linear Algebra Teaching Assistant',
    '선형대수학 조교',
    'Feb 2026 - Sekarang',
    'Feb 2026 - Present',
    '2026년 2월 - 현재',
    'Memfasilitasi sesi tutorial dan diskusi pemecahan masalah matriks, vektor, dan sistem persamaan linear.',
    'Facilitated tutorial sessions and problem-solving discussions to deepen students understanding of matrices, vectors, and systems of linear equations.',
    '행렬, 벡터, 선형방정식 체계에 대한 학생들의 이해를 돕기 위해 튜토리얼과 문제 풀이 토론을 진행했습니다.',
    2
  ),
  (
    'Himakom Unila',
    'Koordinator Divisi Sponsorship & Media Partner CSS 3.0',
    'Sponsorship & Media Partner Division Coordinator CSS 3.0',
    'CSS 3.0 스폰서십 및 미디어 파트너 분과장',
    'Mei 2026 - Sekarang',
    'May 2026 - Present',
    '2026년 5월 - 현재',
    'Menjalin kemitraan dengan 13 sponsor dan 15 media partner untuk mendukung CSS 3.0, serta menyusun proposal dan strategi pitching.',
    'Secured partnerships with 13 sponsors and 15 media partners to support CSS 3.0, and drafted partnership proposals and pitching strategies.',
    'CSS 3.0 행사를 위해 13개 스폰서와 15개 미디어 파트너십을 성사시키고 제안서와 피칭 전략을 수립했습니다.',
    3
  ),
  (
    'Himakom Unila',
    'Bendahara Divisi Internal',
    'Internal Division Treasurer',
    '내부 분과 총무',
    'Apr 2026 - Nov 2026',
    'Apr 2026 - Nov 2026',
    '2026년 4월 - 2026년 11월',
    'Mengelola perencanaan anggaran, pembukuan, dan pelaporan keuangan Divisi Internal Himakom secara transparan dan akurat.',
    'Managed budget planning, bookkeeping, and financial reporting for the Internal Division of Himakom transparently and accurately.',
    'Himakom 내부 분과의 예산 계획, 회계 장부, 재무 보고를 투명하고 정확하게 관리했습니다.',
    4
  );

insert into public.certs (title_id, title_en, title_ko, issuer, year, sort_order) values
  (
    'Latihan Keterampilan Manajemen Mahasiswa Tingkat Menengah (LKMM-TM)',
    'Intermediate Student Management Skills Training (LKMM-TM)',
    '중급 학생 리더십 및 관리 교육 (LKMM-TM)',
    'BEM FEB Universitas Lampung',
    'Jul 2026',
    1
  );
