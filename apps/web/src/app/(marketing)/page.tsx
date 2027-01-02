import type { Metadata } from "next";
import { MarketingHeader } from "@/features/marketing/header";
import { PreviewNoticeProvider } from "@/features/marketing/preview-notice";
import {
  ComparisonSection,
  FaqSection,
  FeaturesSection,
  FinalCtaSection,
  GuestExperienceSection,
  HeroSection,
  HowItWorksSection,
  MarketingFooter,
} from "@/features/marketing/sections";
import "@/features/marketing/marketing.css";

export const metadata: Metadata = {
  title: "Make My Marriage — One wedding. Everything in one place.",
  description:
    "A shared wedding planning workspace for Indian couples and families. Organize ceremonies, guests, overall RSVPs, tasks, actual expenses and wedding photos.",
};

export default function HomePage() {
  return (
    <div id="top" className="marketing-page">
      <PreviewNoticeProvider>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <MarketingHeader />
        <main id="main-content">
          <HeroSection />
          <ComparisonSection />
          <FeaturesSection />
          <HowItWorksSection />
          <GuestExperienceSection />
          <FaqSection />
          <FinalCtaSection />
        </main>
        <MarketingFooter />
      </PreviewNoticeProvider>
    </div>
  );
}
