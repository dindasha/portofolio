import { redirect } from 'next/navigation';
import { createClient, isSupabaseServerReady } from '@/lib/supabase/server';
import { getPortfolioData } from '@/lib/portfolio-data';
import { AdminDashboard } from '@/components/AdminDashboard';

export const dynamic = 'force-dynamic';

export default async function AdminPage() {
  if (!isSupabaseServerReady()) {
    redirect('/admin/login');
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  const data = await getPortfolioData();

  return <AdminDashboard initialData={data} userEmail={user.email || 'Admin'} />;
}
