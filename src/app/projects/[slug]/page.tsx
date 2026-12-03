import { notFound } from 'next/navigation';
import { getPortfolioData, getProjectBySlug } from '@/lib/portfolio-data';
import { ProjectDetailView } from '@/components/ProjectDetailView';

export const dynamic = 'force-dynamic';

export default async function ProjectDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const [data, project] = await Promise.all([
    getPortfolioData(),
    getProjectBySlug(params.slug),
  ]);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView profile={data.profile} project={project} />;
}
