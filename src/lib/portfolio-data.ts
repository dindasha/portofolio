import { createClient, isSupabaseServerReady } from '@/lib/supabase/server';
import { SEED_DATA } from '@/lib/seed-data';
import { PortfolioData, ProjectRow } from '@/types/portfolio';

function isDatabaseEnabled(): boolean {
  return process.env.NEXT_PUBLIC_ENABLE_SUPABASE === 'true' && isSupabaseServerReady();
}

export async function getPortfolioData(): Promise<PortfolioData> {
  if (!isDatabaseEnabled()) {
    return SEED_DATA;
  }

  try {
    const supabase = createClient();

    const [profileRes, skillsRes, projectsRes, expRes, certsRes] = await Promise.all([
      supabase.from('profile').select('*').eq('id', 1).maybeSingle(),
      supabase.from('skills').select('*').order('sort_order', { ascending: true }),
      supabase.from('projects').select('*').order('sort_order', { ascending: true }),
      supabase.from('experience').select('*').order('sort_order', { ascending: true }),
      supabase.from('certs').select('*').order('sort_order', { ascending: true }),
    ]);

    if (profileRes.error || !profileRes.data) {
      return SEED_DATA;
    }

    return {
      isSupabaseConfigured: true,
      profile: profileRes.data,
      skills: skillsRes.data && skillsRes.data.length > 0 ? skillsRes.data : SEED_DATA.skills,
      projects:
        projectsRes.data && projectsRes.data.length > 0
          ? projectsRes.data
          : SEED_DATA.projects,
      experience:
        expRes.data && expRes.data.length > 0 ? expRes.data : SEED_DATA.experience,
      certs: certsRes.data && certsRes.data.length > 0 ? certsRes.data : SEED_DATA.certs,
    };
  } catch {
    return SEED_DATA;
  }
}

export async function getProjectBySlug(slug: string): Promise<ProjectRow | null> {
  if (!isDatabaseEnabled()) {
    return SEED_DATA.projects.find((p) => p.slug === slug) || null;
  }

  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('slug', slug)
      .maybeSingle();

    if (!error && data) return data as ProjectRow;
    return SEED_DATA.projects.find((p) => p.slug === slug) || null;
  } catch {
    return SEED_DATA.projects.find((p) => p.slug === slug) || null;
  }
}
