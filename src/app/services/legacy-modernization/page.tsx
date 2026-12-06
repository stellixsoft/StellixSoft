import type { Metadata } from "next";
import Link from "next/link";
import ContentSection from "@/src/components/sections/services/shared/content-section";
import LegacyModernizationHero from "@/src/components/sections/services/legacy-modernization/hero";
import ServiceAnswerBox from "@/src/components/sections/services/service-answer-box";
import YourLegacy from "@/src/components/sections/services/legacy-modernization/your-legacy";
import LegacyApplicationBeyondMigrationSection from "@/src/components/sections/services/legacy-modernization/legacy-application-beyond-migration";
import LegacyApplicationHowServicesWorkSection from "@/src/components/sections/services/legacy-modernization/legacy-application-how-services-work";
import LegacyApplicationRealCostSection from "@/src/components/sections/services/legacy-modernization/legacy-application-real-cost";
import LegacyApplicationSmarterApproachSection from "@/src/components/sections/services/legacy-modernization/legacy-application-smarter-approach";
import LegacyApplicationWhenToStartSection from "@/src/components/sections/services/legacy-modernization/legacy-application-when-to-start";
import LegacyApplicationWhyTrustSection from "@/src/components/sections/services/legacy-modernization/legacy-application-why-trust";
import Modernization from "@/src/components/sections/services/legacy-modernization/modernization";
import TechnologiesWeMigrate from "@/src/components/sections/services/legacy-modernization/technologies-we-migrate";
import HowWeModernized from "@/src/components/sections/services/legacy-modernization/how-we-modernized";
import HowWeAvoid from "@/src/components/sections/services/legacy-modernization/how-we-avoid";
import StandBehind from "@/src/components/sections/services/legacy-modernization/stand-behind";
import AfterModernization from "@/src/components/sections/services/legacy-modernization/after-modernization";
import Testimonial from "@/src/components/sections/industries/logistics-and-supply-chain/testimonial";
import FAQs from "@/src/components/sections/services/legacy-modernization/faqs";
import CTAPilot from "@/src/components/sections/home/cta-pilot";
import ServiceInternalLinks from "@/src/components/sections/services/service-internal-links";
import { JsonLd, encodeJsonLd } from "@/src/components/seo/json-ld";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  type FaqQuestionBlock,
  serviceJsonLd,
} from "@/src/lib/schema";
import { buildPageMetadata } from "@/src/lib/seo-metadata";

const PATH = "/services/legacy-modernization" as const;

export const metadata: Metadata = buildPageMetadata({
  title: "Legacy Application Modernization Services & Solutions",
  description:
    "Legacy application modernization with zero downtime: VB.NET, .NET Framework and Classic ASP to modern .NET and cloud. First slice from about $15k; 3 to 6 months per app.",
  path: PATH,
  keywords: [
    "Legacy modernization services",
    "Legacy software modernization",
    "Application modernization services",
    "Legacy application modernization services",
    "Legacy system modernization solutions",
  ],
});

const faqMainEntity: FaqQuestionBlock[] = [
  {
    "@type": "Question",
    name: "How much does legacy application modernization cost?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "A first production slice is typically $15,000 to $40,000. Modernizing a single application is commonly $40,000 to $100,000 over 3 to 6 months, and larger portfolios start from about $100,000, delivered in phases. The team prices your actual system after a short assessment.",
    },
  },
  {
    "@type": "Question",
    name: "How long does a typical modernization project take?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Timeline depends on the complexity and size of the legacy system. A focused migration of a single application typically takes 3-6 months. Larger enterprise portfolios use a phased approach over 6-18 months.",
    },
  },
  {
    "@type": "Question",
    name: "Will my business have to stop during the migration?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "No. We specialize in zero-downtime migrations. Your existing system continues to run while we build and validate the modern replacement. Traffic is migrated gradually with instant rollback capability.",
    },
  },
  {
    "@type": "Question",
    name: "What if the new system doesn't work as well as the old one?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "We run comprehensive parallel testing before any cutover. Both systems run simultaneously, and we validate behavioral parity with automated test suites before migrating any production traffic.",
    },
  },
  {
    "@type": "Question",
    name: "Do we need to change our business processes?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Not necessarily. We can modernize the technology while preserving your existing business logic and workflows. However, modernization is also an opportunity to optimize processes if desired.",
    },
  },
  {
    "@type": "Question",
    name: "What about our data? Is migration risky?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Data migration is carefully planned with validation at every step. We use checksums, row counts, and business rule verification to ensure 100% data integrity. Backups and rollback plans are always in place.",
    },
  },
];

const serviceLd = serviceJsonLd({
  name: "Legacy Software Modernization",
  description:
    "Migrate from VB.NET, legacy .NET Framework, and outdated architectures to modern .NET, cloud-native microservices with zero downtime.",
  path: PATH,
  serviceType: "Legacy application modernization and cloud migration",
  category: "Custom Software Development",
  priceRange: {
    min: 15000,
    max: 100000,
    description: "Typical first slice $15,000 to $40,000; a single application $40,000 to $100,000; larger portfolios from about $100,000.",
  },
});

const breadcrumbLd = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Legacy Modernization", path: PATH },
]);

export default function LegacyModernizationPage() {
  return (
    <>
      <JsonLd encoded={encodeJsonLd(faqPageJsonLd(faqMainEntity))} />
      <JsonLd encoded={encodeJsonLd(serviceLd)} />
      <JsonLd encoded={encodeJsonLd(breadcrumbLd)} />
      <div>
        <LegacyModernizationHero />
        <ServiceAnswerBox
          heading="Legacy .NET modernization, one slice at a time"
          answer="Stellix Soft moves VB.NET, .NET Framework, Classic ASP and aging SQL Server systems to modern .NET, usually with a React or Next.js front end. We assess the code first, then migrate in slices while the old system keeps running. A first slice is typically $15k to $40k; a single application usually takes 3 to 6 months."
          facts={[
            { label: "Who it's for", value: "US and Canadian companies running business-critical VB.NET, .NET Framework or Classic ASP apps" },
            { label: "Typical cost", value: "About $15k to $40k for a first slice; $40k to $100k+ for a full program" },
            { label: "Timeline", value: "3 to 6 months for one application; larger portfolios in phases" },
            { label: "Proof", value: "A hardware maker's VB.NET enterprise portal moved to .NET, React, SignalR and AWS" },
          ]}
          proof={{ href: "/tools/dotnet-modernization-assessment", label: "Run the free .NET modernization assessment" }}
        />
        <div
          className="h-1 w-full shrink-0"
          style={{ backgroundColor: "var(--color-electricBlue-solid)" }}
        />
        <ContentSection heading="What legacy modernization costs">
          <p>
            These are typical published ranges. The team prices your actual system after a short
            assessment, and every phase ends with working software in production.
          </p>
          <div className="overflow-x-auto">
            <table className="min-w-[640px]">
              <thead>
                <tr>
                  <th>Stage</th>
                  <th>What you get</th>
                  <th>Typical cost</th>
                  <th>Typical time</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Free online assessment</td>
                  <td>A first read on risk, effort and approach for your .NET system</td>
                  <td>Free</td>
                  <td>Self-serve, online</td>
                </tr>
                <tr>
                  <td>First production slice</td>
                  <td>Code assessment, the new foundation and one workflow live beside the old system</td>
                  <td>About $15,000 to $40,000</td>
                  <td>About 6 to 12 weeks</td>
                </tr>
                <tr>
                  <td>Single application</td>
                  <td>The remaining modules moved in slices, validated, then cutover and retirement</td>
                  <td>About $40,000 to $100,000</td>
                  <td>3 to 6 months</td>
                </tr>
                <tr>
                  <td>Portfolio or enterprise system</td>
                  <td>Several applications or a large platform, modernized in phases</td>
                  <td>From about $100,000</td>
                  <td>6 to 18 months, in phases</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Start with the <Link href="/tools/dotnet-modernization-assessment">free .NET modernization assessment</Link>,
            see the <Link href="/services/dotnet-migration">VB.NET and .NET Framework to .NET 8 migration</Link> page, or
            read the <Link href="/case-studies/enterprise-portal-modernization">enterprise portal modernization case study</Link>.
          </p>
        </ContentSection>
        <YourLegacy />
        <LegacyApplicationRealCostSection />
        <Modernization />
        <LegacyApplicationHowServicesWorkSection />
        <TechnologiesWeMigrate />
        <LegacyApplicationBeyondMigrationSection />
        <HowWeModernized />
        <LegacyApplicationWhenToStartSection />
        <HowWeAvoid />
        <LegacyApplicationSmarterApproachSection />
        <AfterModernization />
        <Testimonial />
        <LegacyApplicationWhyTrustSection />
        <FAQs />
        <StandBehind />
        <ServiceInternalLinks slug="legacy-modernization" />
        <CTAPilot />
      </div>
    </>
  );
}
