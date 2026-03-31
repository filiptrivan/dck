import CompanyBenefits from "@/components/company-benefits";
import CompanyStats from "@/components/company-stats";
import CompanyValues from "@/components/company-values";
import CTA from "@/components/cta";
import HeroHeader from "@/components/hero-header";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "O nama",
  description:
    "Upoznaj DCK — međunarodni brend profesionalnih električnih alata. Zvanični distributer za Srbiju.",
  canonicalUrl: "/o-nama",
});

const AboutPage = () => {
  return (
    <div>
      <HeroHeader
        title="O nama"
        description="Upoznaj DCK — profesionalne električne alate koje distribuiramo kao jedini zvanični partner u Srbiji."
      />
      <CompanyStats />
      <CompanyValues />
      <CompanyBenefits />

      <CTA />
    </div>
  );
};

export default AboutPage;
