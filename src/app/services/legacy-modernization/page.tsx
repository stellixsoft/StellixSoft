import type { Metadata } from "next";
import Link from "next/link";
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
import ContentSection from "@/src/components/sections/services/shared/content-section";
import ServiceFaqs from "@/src/components/sections/services/shared-faqs";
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

/*
 * Prices and timelines follow StellixSoft_Knowledge_Base.md (.NET legacy
 * modernization and Money sections) and match /services/dotnet-migration.
 * They are planning ranges, not quotes. Title and meta are frozen until
 * Dec 22, 2026 (30 days after the Nov 22 change).
 */

const PATH = "/services/legacy-modernization" as const;

export const metadata: Metadata = buildPageMetadata({
  title: "Legacy Modernization Services: Zero Downtime",
  description:
    "Modernize legacy applications without disrupting operations: .NET migrations, cloud upgrades, and application modernization by Stellix Soft.",
  path: PATH,
  keywords: [
    "Legacy modernization services",
    "Legacy software modernization",
    "Application modernization services",
  ],
});

const faqItems = [
  {
    id: "legacy-cost",
    question: "How much does legacy modernization cost?",
    answer:
      "A first production slice is typically $15,000 to $40,000. A full program for a larger application is commonly $40,000 to $100,000 or more, delivered in phases so each phase ships working software. The team prices your actual code after a short assessment; these are planning ranges, not a quote.",
  },
  {
    id: "legacy-timeline",
    question: "How long does a typical modernization project take?",
    answer:
      "A first slice usually reaches production in about 6 to 12 weeks. A single application is commonly modernized over 3 to 6 months. Larger portfolios run in phases over 6 to 18 months, with each phase delivering working software.",
  },
  {
    id: "legacy-vbnet-net8",
    question: "Can VB.NET be migrated to .NET 8?",
    answer:
      "Yes. Class libraries and business logic usually move to .NET 8 or later in C#, with tooling for project files and package references. WebForms and WinForms screens, COM components and WCF services do not convert automatically; they are rebuilt, often as a React or Next.js front end over a modern .NET API. We move them one workflow at a time while the old application keeps running.",
  },
  {
    id: "legacy-downtime",
    question: "Will my business have to stop during the migration?",
    answer:
      "No. Zero-downtime cutover is how we run modernization. The existing system keeps running while we build and validate the replacement, traffic moves over gradually, and every cutover has a rollback plan.",
  },
  {
    id: "legacy-rewrite",
    question: "Should we rewrite from scratch or migrate in slices?",
    answer:
      "For a business-critical system, slices are almost always safer. A full rewrite has to match years of hidden business rules before anyone can use it. Migrating one workflow at a time puts working software in production early and keeps the old system as a fallback.",
  },
  {
    id: "legacy-parity",
    question: "What if the new system doesn't work as well as the old one?",
    answer:
      "Both systems run side by side before any cutover. We check behavioral parity with automated tests and compare results on real workflows, and we measure the legacy system's performance first so the new one has a target to meet.",
  },
  {
    id: "legacy-data",
    question: "What about our data? Is migration risky?",
    answer:
      "Data migration is planned and rehearsed before cutover. We verify it with row counts, checksums and business rule checks, and full backups and a rollback plan are in place before any production data moves.",
  },
  {
    id: "legacy-process",
    question: "Do we need to change our business processes?",
    answer:
      "Not necessarily. We can modernize the technology while keeping your business logic and workflows. Modernization is also a chance to fix a process that has been worked around for years, and we will say where that is worth it.",
  },
];

const faqMainEntity: FaqQuestionBlock[] = faqItems.map((f) => ({
  "@type": "Question",
  name: f.question,
  acceptedAnswer: { "@type": "Answer", text: f.answer },
}));

const costRows = [
  {
    stage: "Assessment",
    what: "Free online self-assessment, then a short review of the code, dependencies, integrations and data. You get a slice plan with a price.",
    cost: "Scoped on the discovery call",
    time: "Short, sized to the codebase",
  },
  {
    stage: "First slice",
    what: "The new foundation plus one real workflow in production, running beside the old system.",
    cost: "About $15k to $40k",
    time: "About 6 to 12 weeks",
  },
  {
    stage: "Full program",
    what: "The remaining workflows in phases, data migration, cutover with rollback, and retirement of the old system.",
    cost: "About $40k to $100k+",
    time: "3 to 6 months per application; portfolios 6 to 18 months",
  },
];

const riskRows = [
  {
    risk: "Business rules nobody wrote down",
    handling: "Read them out of the code and the stored procedures during assessment, then lock them in with tests before anything is rewritten.",
  },
  {
    risk: "WebForms, WinForms and COM components",
    handling: "Rebuilt screen by screen rather than converted, with the old screen still available until the new one is accepted.",
  },
  {
    risk: "Integrations with other systems",
    handling: "Mapped in the assessment; each one gets a contract test so both the old and the new system call it the same way.",
  },
  {
    risk: "Data migration",
    handling: "Rehearsed on a copy first, verified with row counts, checksums and business rule checks, with a backup and rollback plan for every cutover.",
  },
  {
    risk: "Downtime during cutover",
    handling: "Old and new run side by side; traffic moves gradually, and switching back is planned before switching over.",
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
    description: "First slice about $15,000 to $40,000; full programs about $40,000 to $100,000 or more.",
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
        <ContentSection heading="VB.NET to .NET 8 migration: the short answer">
          <p>
            Yes, a VB.NET or .NET Framework application can move to .NET 8 or later without stopping the business.
            Business logic and class libraries usually port to C# on modern .NET. WebForms or WinForms screens, COM
            components and WCF services are rebuilt, often as a React or Next.js front end over a modern .NET API.
            We do it one workflow at a time, with the old application running until each new piece is proven.
          </p>
          <p>
            For a code-level view of VB6, VB.NET, WebForms and WCF migration, see{" "}
            <Link href="/services/dotnet-migration">.NET migration services</Link>.
          </p>
        </ContentSection>

        <ContentSection heading="What legacy modernization costs" tone="gray" id="cost">
          <ul className="md:hidden space-y-3">
            {costRows.map((r) => (
              <li key={r.stage} className="rounded-xl border border-gray-200 bg-white p-4">
                <p className="font-medium text-[var(--color-deepSpace)]">{r.stage}</p>
                <p className="mt-1 text-sm">
                  <strong>{r.cost}</strong> · {r.time}
                </p>
                <p className="mt-2 text-sm text-slate-600">{r.what}</p>
              </li>
            ))}
          </ul>
          <div className="hidden md:block overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Stage</th>
                  <th>What you get</th>
                  <th>Typical cost</th>
                  <th>Timeline</th>
                </tr>
              </thead>
              <tbody>
                {costRows.map((r) => (
                  <tr key={r.stage}>
                    <td className="font-medium text-[var(--color-deepSpace)]">{r.stage}</td>
                    <td>{r.what}</td>
                    <td>{r.cost}</td>
                    <td>{r.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-slate-600">
            Planning ranges, not a quote. The team prices your actual code after the assessment, and a smaller first
            slice is the usual answer to a tighter budget. See also <Link href="/pricing">pricing</Link>.
          </p>
        </ContentSection>

        <ContentSection heading="The risks, and how we handle them" id="risks">
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th>Risk</th>
                  <th>How we handle it</th>
                </tr>
              </thead>
              <tbody>
                {riskRows.map((r) => (
                  <tr key={r.risk}>
                    <td className="font-medium text-[var(--color-deepSpace)]">{r.risk}</td>
                    <td>{r.handling}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ContentSection>

        <ContentSection heading="Before and after: a VB.NET enterprise portal" tone="gray" id="case-study">
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Before</th>
                  <th>After</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="font-medium text-[var(--color-deepSpace)]">Application</td>
                  <td>A 15-year-old VB.NET portal for a hardware manufacturer</td>
                  <td>.NET Core 6 back end with a React front end, moved in phases</td>
                </tr>
                <tr>
                  <td className="font-medium text-[var(--color-deepSpace)]">Real-time data</td>
                  <td>Hard to add to the old architecture</td>
                  <td>SignalR for real-time device monitoring</td>
                </tr>
                <tr>
                  <td className="font-medium text-[var(--color-deepSpace)]">First step</td>
                  <td>No clear map of the old code</td>
                  <td>A complete codebase audit before migration, then AWS (EC2, RDS, S3) and SQL Server</td>
                </tr>
                <tr>
                  <td className="font-medium text-[var(--color-deepSpace)]">Team</td>
                  <td>Few developers who knew the old stack</td>
                  <td>6 dedicated developers working US-aligned hours, still building after the migration</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Read the full{" "}
            <Link href="/case-studies/enterprise-portal-modernization">enterprise portal modernization case study</Link>.
            It is an example, not a promise that your migration will look the same.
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
        <ServiceFaqs title="Legacy Modernization FAQs" items={faqItems} />
        <StandBehind />
        <ServiceInternalLinks slug="legacy-modernization" />
        <CTAPilot />
      </div>
    </>
  );
}
