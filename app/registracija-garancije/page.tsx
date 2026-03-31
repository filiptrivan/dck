import Container from "@/components/container";
import CTA from "@/components/cta";
import HeroHeader from "@/components/hero-header";
import Section from "@/components/section";
import WarrantyForm from "@/components/warranty/warranty-form";
import Wrapper from "@/components/wrapper";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Registracija garancije",
  description:
    "Registruj garanciju za svoj DCK alat — brzo, jednostavno i potpuno besplatno.",
  canonicalUrl: "/registracija-garancije",
});

const WarrantyRegistrationPage = () => {
  return (
    <div>
      <HeroHeader
        title="Registracija garancije"
        description="Registruj garanciju za svoj DCK alat — popuni formular ispod i osiguraj svoju garanciju brzo i jednostavno."
      />
      <Section>
        <Wrapper>
          <Container>
            <WarrantyForm />
          </Container>
        </Wrapper>
      </Section>
      <CTA />
    </div>
  );
};

export default WarrantyRegistrationPage;
