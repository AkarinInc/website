import { LandingPage } from '@/components/landing-page';
import { zhCN } from '@/content/zh-CN';

export default function Home() {
  return <LandingPage dictionary={zhCN} />;
}
