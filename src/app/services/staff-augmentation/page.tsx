import type { Metadata } from "next";
import ServiceAnswerBox from "@/src/components/sections/services/service-answer-box";
import StaffAugmentationHero from "@/src/components/sections/services/staff-augmentation/hero";
import StaffAugmentationChooseModelSection from "@/src/components/sections/services/staff-augmentation/staff-augmentation-choose-model";
import StaffAugmentationCostEfficiencySection from "@/src/components/sections/services/staff-augmentation/staff-augmentation-cost-efficiency";
import StaffAugmentationDedicatedMindsetSection from "@/src/components/sections/services/staff-augmentation/staff-augmentation-dedicated-mindset";
import StaffAugmentationFlexibleTechnologiesSection from "@/src/components/sections/services/staff-augmentation/staff-augmentation-flexible-technologies";
import StaffAugmentationHiringVsAugmentationSection from "@/src/components/sections/services/staff-augmentation/staff-augmentation-hiring-vs-augmentation";
import StaffAugmentationWhatMakesEffectiveSection from "@/src/components/sections/services/staff-augmentation/staff-augmentation-what-makes-effective";
import StaffAugmentationWhyChooseSection from "@/src/components/sections/services/staff-augmentation/staff-augmentation-why-choose";
import HowStaffAugmentationWorks from "@/src/components/sections/services/staff-augmentation/how-it-works";
import WhenStaffAugmentationMakesSense from "@/src/components/sections/services/staff-augmentation/when-it-makes-sense";
import StaffAugmentationVsDedicatedTeams from "@/src/components/sections/services/staff-augmentation/vs-dedicated-teams";
import SkillsAvailableForAugmentation from "@/src/components/sections/services/staff-augmentation/skills-available";
import WhatYouGetWithOurDevelopers from "@/src/components/sections/services/staff-augmentation/what-you-get";
import StaffAugmentationRates from "@/src/components/sections/services/staff-augmentation/rates";
import FromRequestToProductiveDeveloper from "@/src/components/sections/services/staff-augmentation/from-request-to-productive";
import StaffAugmentationFAQs from "@/src/components/sections/services/staff-augmentation/faqs";
import RiskFreeTrial from "@/src/components/sections/services/staff-augmentation/risk-free-trial";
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

const PATH = "/services/staff-augmentation" as const;

export const metadata: Metadata = buildPageMetadata({
  title: "IT Staff Augmentation: Hire Senior Engineers",
  description:
    "IT staff augmentation services with senior software engineers and dedicated development teams aligned to your workflow and US time zones.",
  path: PATH,
  keywords: [
    "Staff augmentation services",
    "Dedicated development team",
    "IT staff augmentation services",
  ],
});

const faqMainEntity: FaqQuestionBlock[] = [
  {
    "@type": "Question",
    name: "How quickly can we start?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Most staff augmentation engagements can start within 1–2 weeks. We confirm your requirements, match developers, and schedule interviews so they can join your standups fast.",
    },
  },
  {
    "@type": "Question",
    name: "Can we interview the developers?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Yes. You always interview and approve every developer before they join your team. Use your own interview process or let us suggest one.",
    },
  },
  {
    "@type": "Question",
    name: "What if a developer isn't the right fit?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "If someone isn't working out, we replace them at no additional cost. We handle handover and knowledge transfer so your progress isn't blocked.",
    },
  },
  {
    "@type": "Question",
    name: "How does communication work?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Developers join your Slack, Teams, Jira, GitHub - your tools, your workflows. You talk to them daily via standups, async updates, and direct messages.",
    },
  },
  {
    "@type": "Question",
    name: "Can we scale up or down?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Yes. You can add or reduce capacity with short notice (typically 2 weeks). Many clients start with one developer and scale as needs grow.",
    },
  },
];

const serviceLd = serviceJsonLd({
  name: "Staff Augmentation Services",
  description:
    "Scale your team with pre-vetted senior engineers who integrate seamlessly into your existing development processes.",
  path: PATH,
  serviceType: "Staff augmentation and embedded engineering",
  category: "Custom Software Development",
});

const breadcrumbLd = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Staff Augmentation", path: PATH },
]);

export default function StaffAugmentationPage() {
  return (
    <>
      <JsonLd encoded={encodeJsonLd(faqPageJsonLd(faqMainEntity))} />
      <JsonLd encoded={encodeJsonLd(serviceLd)} />
      <JsonLd encoded={encodeJsonLd(breadcrumbLd)} />
      <div>
        <StaffAugmentationHero />
        <ServiceAnswerBox
          heading="Staff augmentation: senior engineers inside your team"
          answer="Staff augmentation adds one or more senior engineers to your existing team. They work in your tools, standups and US business hours, while you keep day-to-day management. You interview every developer before they start, and most join about two weeks after approval. One engineer costs about $4,000 to $5,600 a month ($25 to $35 an hour)."
          facts={[
            { label: "Who it's for", value: "Engineering leaders who need senior skills without a long hiring cycle" },
            { label: "Typical cost", value: "About $4,000 to $5,600 a month per engineer ($25 to $35 an hour)" },
            { label: "Start", value: "Commonly about two weeks after you approve the people" },
            { label: "Stacks", value: ".NET, MERN, MEAN, Next.js, Flutter, React Native, AWS, Azure and Google Cloud" },
          ]}
          proof={{ href: "/services/hire-dedicated-development-team", label: "Compare with a dedicated team" }}
        />
        <div
          className="h-1 w-full shrink-0"
          style={{ backgroundColor: "var(--color-electricBlue-solid)" }}
        />
        <StaffAugmentationHiringVsAugmentationSection />
        <HowStaffAugmentationWorks />
        <StaffAugmentationWhatMakesEffectiveSection />
        <WhenStaffAugmentationMakesSense />
        <StaffAugmentationChooseModelSection />
        <StaffAugmentationVsDedicatedTeams />
        <SkillsAvailableForAugmentation />
        <StaffAugmentationFlexibleTechnologiesSection />
        <WhatYouGetWithOurDevelopers />
        <StaffAugmentationDedicatedMindsetSection />
        <StaffAugmentationRates />
        <StaffAugmentationCostEfficiencySection />
        <FromRequestToProductiveDeveloper />
        <StaffAugmentationWhyChooseSection />
        <StaffAugmentationFAQs />
        <RiskFreeTrial />
        <ServiceInternalLinks slug="staff-augmentation" />
        <CTAPilot />
      </div>
    </>
  );
}
