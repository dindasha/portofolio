export type Locale = 'id' | 'en' | 'ko';

export type SkillCategory = 'prog' | 'front' | 'ux' | 'db' | 'tools' | 'soft';
export type ProjectCategory = 'ux' | 'web' | 'swe' | 'ml' | 'acad';

export interface ProfileRow {
  id: number;
  name: string;
  email: string;
  linkedin: string;
  github: string;
  photo: string;
  location: string;
  status_id: string;
  status_en: string;
  status_ko: string;
  headline_id: string;
  headline_en: string;
  headline_ko: string;
  intro_id: string;
  intro_en: string;
  intro_ko: string;
  about1_id: string;
  about1_en: string;
  about1_ko: string;
  about2_id: string;
  about2_en: string;
  about2_ko: string;
}

export interface SkillRow {
  id: string;
  category: SkillCategory;
  name_id: string;
  name_en: string;
  name_ko: string;
  sort_order: number;
}

export interface ProjectRow {
  id: string;
  slug: string;
  cat: ProjectCategory;
  title_id: string;
  title_en: string;
  title_ko: string;
  desc_id: string;
  desc_en: string;
  desc_ko: string;
  role_id: string;
  role_en: string;
  role_ko: string;
  problem_id: string;
  problem_en: string;
  problem_ko: string;
  process_id: string;
  process_en: string;
  process_ko: string;
  result_id: string;
  result_en: string;
  result_ko: string;
  tech: string[];
  thumbnail: string;
  github: string;
  demo: string;
  figma: string;
  period: string;
  is_featured: boolean;
  sort_order: number;
}

export interface ExperienceRow {
  id: string;
  org: string;
  role_id: string;
  role_en: string;
  role_ko: string;
  period_id: string;
  period_en: string;
  period_ko: string;
  desc_id: string;
  desc_en: string;
  desc_ko: string;
  sort_order: number;
}

export interface CertRow {
  id: string;
  title_id: string;
  title_en: string;
  title_ko: string;
  issuer: string;
  year: string;
  image: string;
  credential_url: string;
  sort_order: number;
}

export interface PortfolioData {
  isSupabaseConfigured: boolean;
  profile: ProfileRow;
  skills: SkillRow[];
  projects: ProjectRow[];
  experience: ExperienceRow[];
  certs: CertRow[];
}
