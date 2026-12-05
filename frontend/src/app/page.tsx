import { CaseStudySection } from "@/components/landing/case-study-section";
import { ChallengeSection } from "@/components/landing/challenge-section";
import { FeaturesSection } from "@/components/landing/features-section";
import { FinalCtaSection } from "@/components/landing/final-cta-section";
import { HeroSection } from "@/components/landing/hero-section";
import { ImpactSection } from "@/components/landing/impact-section";
import { LandingFooter } from "@/components/landing/landing-footer";
import { LandingHeader } from "@/components/landing/landing-header";
import { PricingSection } from "@/components/landing/pricing-section";
import { ProductShowcase } from "@/components/landing/product-showcase";
import { SolutionSection } from "@/components/landing/solution-section";
import { WorkflowSection } from "@/components/landing/workflow-section";

export default function Home() {
  return (
    <div className="landing-page">
      <a className="landing-skip" href="#home">Skip to content</a>
      <LandingHeader />
      <main>
        <HeroSection />
        <SolutionSection />
        <ProductShowcase />
        <ChallengeSection />
        <WorkflowSection />
        <FeaturesSection />
        <CaseStudySection />
        <ImpactSection />
        <PricingSection />
        <FinalCtaSection />
      </main>
      <LandingFooter />
    </div>
  );
}
