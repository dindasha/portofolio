import { getPortfolioData } from '@/lib/portfolio-data';
import { PortfolioView } from '@/components/PortfolioView';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const data = await getPortfolioData();
  return <PortfolioView data={data} />;
}
