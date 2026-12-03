import { PortfolioData } from '@/types/portfolio';

export const SEED_DATA: PortfolioData = {
  isSupabaseConfigured: false,
  profile: {
    id: 1,
    name: 'Dinda Shaumi Salsabila',
    email: 'dinda.placeholder@email.com',
    linkedin: 'https://linkedin.com/in/dinda-shaumi-salsabila',
    github: 'https://github.com/dindasha',
    photo: '/images/dinda.jpg',
    location: 'Bandar Lampung, Indonesia',
    status_id: 'Mahasiswa Ilmu Komputer · Universitas Lampung',
    status_en: 'Computer Science Student · Universitas Lampung',
    status_ko: '컴퓨터공학 학생 · 람풍대학교',
    headline_id: 'Software Engineering, UI/UX Design, dan Quality Assurance',
    headline_en: 'Software Engineering, UI/UX Design, and Quality Assurance',
    headline_ko: '소프트웨어 엔지니어링, UI/UX 디자인, 품질 보증(QA)',
    intro_id:
      'Saya membangun produk digital yang rapi, mudah dipakai, dan teruji. Saat ini fokus mendalami UI/UX Design, Front-End Web Development, dan dasar-dasar Quality Assurance.',
    intro_en:
      'I build digital products that are clean, usable, and well tested. Currently focused on UI/UX Design, Front-End Web Development, and Quality Assurance fundamentals.',
    intro_ko:
      '깔끔하고 사용하기 쉬우며 검증된 디지털 제품을 만듭니다. 현재 UI/UX 디자인, 프론트엔드 웹 개발, 품질 보증(QA) 기초에 집중하고 있습니다.',
    about1_id:
      'Halo, saya Dinda, mahasiswa Ilmu Komputer di Universitas Lampung. Saya senang mempelajari bagaimana sebuah ide berubah menjadi produk nyata yang dapat digunakan, mulai dari merancang antarmuka di Figma hingga mengembangkannya menjadi website responsif dengan HTML, CSS, Tailwind CSS, PHP, dan Laravel.',
    about1_en:
      'Hi, I am Dinda, a Computer Science student at Universitas Lampung. I enjoy learning how an idea turns into a real, usable product, from designing interfaces in Figma to building responsive websites with HTML, CSS, Tailwind CSS, PHP, and Laravel.',
    about1_ko:
      '안녕하세요, 람풍대학교에서 컴퓨터공학을 전공하고 있는 딘다입니다. Figma로 인터페이스를 설계하고 HTML, CSS, Tailwind CSS, PHP, Laravel로 반응형 웹사이트를 구현하며 아이디어를 실제 제품으로 만드는 과정을 즐깁니다.',
    about2_id:
      'Saya juga mempelajari Software Quality Assurance (QA) untuk memastikan aplikasi berjalan lancar dan mudah dipakai. Di luar kelas, saya aktif dalam proyek tim, asisten dosen, dan organisasi mahasiswa.',
    about2_en:
      'I am also exploring Software Quality Assurance (QA) to make sure the apps I build run smoothly and are easy to use. Outside of classes, I stay active in team projects, teaching assistantships, and student organizations.',
    about2_ko:
      '또한 애플리케이션이 원활하게 작동하고 사용하기 쉽도록 소프트웨어 품질 보증(QA)도 공부하고 있습니다. 수업 외에는 팀 프로젝트, 조교 활동, 학생회 활동에 참여하고 있습니다.',
  },
  skills: [
    { id: '1', category: 'prog', name_id: 'PHP', name_en: 'PHP', name_ko: 'PHP', sort_order: 1 },
    { id: '2', category: 'prog', name_id: 'Kotlin', name_en: 'Kotlin', name_ko: 'Kotlin', sort_order: 2 },
    { id: '3', category: 'prog', name_id: 'JavaScript', name_en: 'JavaScript', name_ko: 'JavaScript', sort_order: 3 },
    { id: '4', category: 'front', name_id: 'HTML', name_en: 'HTML', name_ko: 'HTML', sort_order: 1 },
    { id: '5', category: 'front', name_id: 'CSS', name_en: 'CSS', name_ko: 'CSS', sort_order: 2 },
    { id: '6', category: 'front', name_id: 'Tailwind CSS', name_en: 'Tailwind CSS', name_ko: 'Tailwind CSS', sort_order: 3 },
    { id: '7', category: 'front', name_id: 'Laravel (Blade)', name_en: 'Laravel (Blade)', name_ko: 'Laravel (Blade)', sort_order: 4 },
    { id: '8', category: 'ux', name_id: 'Figma', name_en: 'Figma', name_ko: 'Figma', sort_order: 1 },
    { id: '9', category: 'ux', name_id: 'User Interface Design', name_en: 'User Interface Design', name_ko: 'UI 디자인', sort_order: 2 },
    { id: '10', category: 'ux', name_id: 'User Experience (UX)', name_en: 'User Experience (UX)', name_ko: 'UX 디자인', sort_order: 3 },
    { id: '11', category: 'ux', name_id: 'Wireframing & Prototyping', name_en: 'Wireframing & Prototyping', name_ko: '와이어프레임 및 프로토타이핑', sort_order: 4 },
    { id: '12', category: 'db', name_id: 'MySQL', name_en: 'MySQL', name_ko: 'MySQL', sort_order: 1 },
    { id: '13', category: 'db', name_id: 'Supabase', name_en: 'Supabase', name_ko: 'Supabase', sort_order: 2 },
    { id: '14', category: 'tools', name_id: 'Git & GitHub', name_en: 'Git & GitHub', name_ko: 'Git & GitHub', sort_order: 1 },
    { id: '15', category: 'tools', name_id: 'Microsoft Excel', name_en: 'Microsoft Excel', name_ko: 'Microsoft Excel', sort_order: 2 },
    { id: '16', category: 'tools', name_id: 'LibreOffice', name_en: 'LibreOffice', name_ko: 'LibreOffice', sort_order: 3 },
    { id: '17', category: 'tools', name_id: 'Manual Testing & QA', name_en: 'Manual Testing & QA', name_ko: '수동 테스트 및 QA', sort_order: 4 },
    { id: '18', category: 'soft', name_id: 'Kerja tim', name_en: 'Teamwork', name_ko: '팀워크', sort_order: 1 },
    { id: '19', category: 'soft', name_id: 'Tutoring', name_en: 'Tutoring', name_ko: '튜터링', sort_order: 2 },
    { id: '20', category: 'soft', name_id: 'Negosiasi & Sponsorship', name_en: 'Negotiation & Sponsorship', name_ko: '협상 및 스폰서십', sort_order: 3 },
    { id: '21', category: 'soft', name_id: 'Manajemen Keuangan', name_en: 'Financial Management', name_ko: '재무 관리', sort_order: 4 },
  ],
  projects: [
    {
      id: 'p-1',
      slug: 'liku-saku-app',
      cat: 'ux',
      title_id: 'Liku Saku — Aplikasi Pengelolaan Sampah & Kompos',
      title_en: 'Liku Saku — Waste Management & Composting App',
      title_ko: 'Liku Saku — 폐기물 관리 및 퇴비화 앱',
      desc_id:
        'Merancang konsep UI/UX untuk aplikasi mobile edukasi pengelolaan sampah dan pembuatan kompos bersama tim (Feny Adria & Bintang).',
      desc_en:
        'Designed a UI/UX concept for a waste management and composting education mobile app with contributors (Feny Adria & Bintang).',
      desc_ko:
        '팀원(Feny Adria, Bintang)과 함께 폐기물 관리 및 퇴비화 교육 모바일 앱의 UI/UX 콘셉트를 설계했습니다.',
      role_id: 'UI/UX Designer',
      role_en: 'UI/UX Designer',
      role_ko: 'UI/UX 디자이너',
      problem_id:
        'Pengguna kesulitan memilah sampah organik dan mencari panduan pembuatan kompos rumah tangga yang praktis.',
      problem_en:
        'Users often struggle to sort organic waste and find practical step-by-step guidance for home composting.',
      problem_ko:
        '사용자들이 유기성 폐기물을 분류하고 가정에서 퇴비를 만드는 실용적인 가이드를 찾기 어려웠습니다.',
      process_id:
        'Menyusun alur pengguna, wireframe, dan prototipe interaktif di Figma yang kemudian mendukung implementasi Kotlin.',
      process_en:
        'Created user flows, wireframes, and interactive prototypes in Figma to support the Kotlin mobile implementation.',
      process_ko:
        'Figma에서 사용자 흐름, 와이어프레임, 인터랙티브 프로토타입을 제작해 Kotlin 앱 구현을 지원했습니다.',
      result_id: 'Menghasilkan desain antarmuka terstruktur untuk aplikasi edukasi lingkungan.',
      result_en: 'Delivered a structured UI/UX prototype for an environmental education mobile app.',
      result_ko: '환경 교육 모바일 앱을 위한 체계적인 UI/UX 프로토타입을 완성했습니다.',
      tech: ['Figma', 'UI/UX Design', 'Kotlin'],
      thumbnail: '',
      github: 'https://github.com/iqlimajuliana/BelumTidur_Liku-Saku',
      demo: '',
      figma: '',
      period: 'Jun 2025 - Jul 2025',
      is_featured: true,
      sort_order: 1,
    },
    {
      id: 'p-2',
      slug: 'pwl-2a-web-project',
      cat: 'acad',
      title_id: 'PWL 2A — Proyek Pemrograman Web Lanjut',
      title_en: 'PWL 2A — Advanced Web Programming Project',
      title_ko: 'PWL 2A — 심화 웹 프로그래밍 프로젝트',
      desc_id: 'Proyek kolaborasi pengembangan aplikasi web menggunakan Laravel Blade dan Tailwind CSS.',
      desc_en: 'Collaborative web application project built with Laravel Blade and Tailwind CSS.',
      desc_ko: 'Laravel Blade와 Tailwind CSS를 활용한 협업 웹 애플리케이션 프로젝트입니다.',
      role_id: 'Front-End Developer',
      role_en: 'Front-End Developer',
      role_ko: '프론트엔드 개발자',
      problem_id: 'Membangun aplikasi web terstruktur untuk memenuhi proyek mata kuliah Pemrograman Web Lanjut.',
      problem_en: 'Building a structured web application for the Advanced Web Programming coursework.',
      problem_ko: '심화 웹 프로그래밍 과제를 위한 체계적인 웹 애플리케이션 구축이 목표였습니다.',
      process_id: 'Mengimplementasikan tampilan Blade, styling Tailwind CSS, serta pengujian alur fitur bersama tim.',
      process_en: 'Implemented Blade views, Tailwind CSS styling, and collaborative feature flow testing.',
      process_ko: 'Blade 뷰와 Tailwind CSS 스타일링을 구현하고 팀과 함께 기능 흐름을 테스트했습니다.',
      result_id: 'Aplikasi web berjalan sesuai kebutuhan dan terdokumentasi di GitHub.',
      result_en: 'Delivered a working web application documented on GitHub.',
      result_ko: 'GitHub에 문서화된 정상 작동 웹 애플리케이션을 완성했습니다.',
      tech: ['Laravel', 'Blade', 'PHP', 'Tailwind CSS'],
      thumbnail: '',
      github: 'https://github.com/keishaara/PWL_2A',
      demo: 'https://pwl2a-production.up.railway.app/',
      figma: '',
      period: '2025 - 2026',
      is_featured: true,
      sort_order: 2,
    },
  ],
  experience: [
    {
      id: 'e-1',
      org: 'Universitas Lampung',
      role_id: 'Koordinator Asisten Dosen Aplikasi Pengolah Angka',
      role_en: 'Lead Teaching Assistant for Spreadsheet Applications',
      role_ko: '스프레드시트 응용 수석 조교',
      period_id: 'Sep 2026 - Sekarang',
      period_en: 'Sep 2026 - Present',
      period_ko: '2026년 9월 - 현재',
      desc_id:
        'Mengkoordinasikan tim asisten dosen serta mengelola jadwal dan alur kerja praktikum mata kuliah Aplikasi Pengolah Angka.',
      desc_en:
        'Coordinated the teaching assistant team and managed the schedule and workflow for the Spreadsheet Applications practicum course.',
      desc_ko:
        '실습 조교 팀을 조율하고 스프레드시트 응용 실습 과목의 일정과 진행 흐름을 관리했습니다.',
      sort_order: 1,
    },
    {
      id: 'e-2',
      org: 'Universitas Lampung',
      role_id: 'Asisten Dosen Aljabar Linear',
      role_en: 'Linear Algebra Teaching Assistant',
      role_ko: '선형대수학 조교',
      period_id: 'Feb 2026 - Sekarang',
      period_en: 'Feb 2026 - Present',
      period_ko: '2026년 2월 - 현재',
      desc_id:
        'Memfasilitasi sesi tutorial dan diskusi pemecahan masalah matriks, vektor, dan sistem persamaan linear.',
      desc_en:
        'Facilitated tutorial sessions and problem-solving discussions to deepen students understanding of matrices, vectors, and systems of linear equations.',
      desc_ko:
        '행렬, 벡터, 선형방정식 체계에 대한 학생들의 이해를 돕기 위해 튜토리얼과 문제 풀이 토론을 진행했습니다.',
      sort_order: 2,
    },
    {
      id: 'e-3',
      org: 'Himakom Unila',
      role_id: 'Koordinator Divisi Sponsorship & Media Partner CSS 3.0',
      role_en: 'Sponsorship & Media Partner Division Coordinator CSS 3.0',
      role_ko: 'CSS 3.0 스폰서십 및 미디어 파트너 분과장',
      period_id: 'Mei 2026 - Sekarang',
      period_en: 'May 2026 - Present',
      period_ko: '2026년 5월 - 현재',
      desc_id:
        'Menjalin kemitraan dengan 13 sponsor dan 15 media partner untuk mendukung CSS 3.0, serta menyusun proposal dan strategi pitching.',
      desc_en:
        'Secured partnerships with 13 sponsors and 15 media partners to support CSS 3.0, and drafted partnership proposals and pitching strategies.',
      desc_ko:
        'CSS 3.0 행사를 위해 13개 스폰서와 15개 미디어 파트너십을 성사시키고 제안서와 피칭 전략을 수립했습니다.',
      sort_order: 3,
    },
    {
      id: 'e-4',
      org: 'Himakom Unila',
      role_id: 'Bendahara Divisi Internal',
      role_en: 'Internal Division Treasurer',
      role_ko: '내부 분과 총무',
      period_id: 'Apr 2026 - Nov 2026',
      period_en: 'Apr 2026 - Nov 2026',
      period_ko: '2026년 4월 - 2026년 11월',
      desc_id:
        'Mengelola perencanaan anggaran, pembukuan, dan pelaporan keuangan Divisi Internal Himakom secara transparan dan akurat.',
      desc_en:
        'Managed budget planning, bookkeeping, and financial reporting for the Internal Division of Himakom transparently and accurately.',
      desc_ko:
        'Himakom 내부 분과의 예산 계획, 회계 장부, 재무 보고를 투명하고 정확하게 관리했습니다.',
      sort_order: 4,
    },
  ],
  certs: [
    {
      id: 'c-1',
      title_id: 'Latihan Keterampilan Manajemen Mahasiswa Tingkat Menengah (LKMM-TM)',
      title_en: 'Intermediate Student Management Skills Training (LKMM-TM)',
      title_ko: '중급 학생 리더십 및 관리 교육 (LKMM-TM)',
      issuer: 'BEM FEB Universitas Lampung',
      year: 'Jul 2026',
      image: '',
      credential_url: '',
      sort_order: 1,
    },
  ],
};
