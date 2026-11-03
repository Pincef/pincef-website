import type { Metadata } from 'next';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HomeSection from '../components/sections/HomeSection';
import FeaturesSection from '../components/sections/FeaturesSection';
import RecruitersSection from '../components/sections/RecruitersSection';
import CandidatesSection from '../components/sections/CandidatesSection';
import PricingSection from '../components/sections/PricingSection';
import ContactSection from '../components/sections/ContactSection';

export const metadata: Metadata = {
  title: 'Pincef TalentBridge — Precision in Recruitment',
  description:
    'Intelligent automation for hiring teams and candidates. Transparent pricing shown in your local currency.',
};

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#14141f]">
      <Header />
      <main className="flex-1">
        <HomeSection />
        <FeaturesSection />
        <RecruitersSection />
        <CandidatesSection />
        <PricingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
