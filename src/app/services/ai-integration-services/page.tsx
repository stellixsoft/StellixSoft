import type { Metadata } from "next";
import PracticalAiForBusinessHero from "@/src/components/sections/services/practical-for-ai/hero";
import ServiceAnswerBox from "@/src/components/sections/services/service-answer-box";
import OurApproachToAiIntegration from "@/src/components/sections/services/practical-for-ai/approach";
import AiPoweredFeaturesWeImplement from "@/src/components/sections/services/practical-for-ai/features";
import AiTechnologyWeWorkWith from "@/src/components/sections/services/practical-for-ai/technology";
import AiIntegrationProcess from "@/src/components/sections/services/practical-for-ai/integration-process";
import AiIntegrationExamples from "@/src/components/sections/services/practical-for-ai/integration-examples";
import AiImplementationConsiderations from "@/src/components/sections/services/practical-for-ai/implementation-considerations";
import WhyChooseStellixsoftForAi from "@/src/components/sections/services/practical-for-ai/why-choose";
import StartSmallProveValue from "@/src/components/sections/services/practical-for-ai/start-small";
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

const PATH = "/services/ai-integration-services" as const;

export const metadata: Metadata = buildPageMetadata({
  title: "AI Integration Services for Business",
  description:
    "AI integration services for real ROI: chatbots, document automation & workflows using OpenAI, Claude & LangChain.",
  path: PATH,
  keywords: [
    "AI integration services",
    "AI development services",
    "AI for business automation",
    "ai chatbot development services",
  ],
});

const faqMainEntity: FaqQuestionBlock[] = [
  {
    "@type": "Question",
    name: "How long does it take to integrate AI into our existing systems?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Most AI integrations take 4–12 weeks depending on complexity. We start with a focused pilot on one high-impact use case, prove ROI, then expand. Simple chatbot or document processing integrations can go live in as little as 3–4 weeks.",
    },
  },
  {
    "@type": "Question",
    name: "Do we need a large dataset to get started with AI?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Not necessarily. Many practical AI solutions work with modest data volumes. We evaluate your existing data, identify gaps, and often use transfer learning or pre-trained models to deliver results even with limited proprietary data.",
    },
  },
  {
    "@type": "Question",
    name: "What's the difference between practical AI and experimental AI?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Practical AI focuses on solving specific business problems with measurable ROI - automating document processing, improving demand forecasting, or routing customer inquiries. We avoid speculative projects and prioritize implementations that deliver value within weeks, not years.",
    },
  },
  {
    "@type": "Question",
    name: "Can AI integrate with our legacy systems?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Yes. We specialize in connecting AI capabilities to existing enterprise systems through APIs, middleware, and data pipelines. Your team doesn't need to replace current infrastructure - AI layers on top of what you already have.",
    },
  },
  {
    "@type": "Question",
    name: "How do you measure ROI on AI projects?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "We define success metrics upfront - time saved, error reduction, revenue impact, or cost avoidance. Every engagement includes baseline measurement before implementation and ongoing tracking after deployment so you can see concrete results.",
    },
  },
  {
    "@type": "Question",
    name: "How much does an AI integration cost?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "A pilot to test fit is often discussed around $10,000 to $15,000. A focused integration of one workflow usually runs from a few weeks to about three months. These are planning ranges, not a quote: the team prices your actual workflow, data and security requirements after a short discovery call.",
    },
  },
  {
    "@type": "Question",
    name: "Can the AI run inside our own network instead of a public API?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Yes. When data cannot leave your network, we deploy models on your own servers or in a private cloud you control, with no calls to a public AI API. See our private AI deployment service for how that works.",
    },
  },
];

const faqItems = faqMainEntity.map((q, i) => ({
  id: `ai-faq-${i + 1}`,
  question: q.name,
  answer: q.acceptedAnswer.text,
}));

const serviceLd = serviceJsonLd({
  name: "AI Integration Services",
  description:
    "Enterprise AI integration services. Predictive analytics, NLP, computer vision, and intelligent automation focused on measurable ROI.",
  path: PATH,
  serviceType: "Enterprise AI integration and intelligent automation",
  category: "Custom Software Development",
  priceRange: {
    min: 10000,
    description: "A pilot to test fit is often around $10,000 to $15,000; larger integrations are priced after discovery.",
  },
});

const breadcrumbLd = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "AI Integration Services", path: PATH },
]);

export default function AiIntegrationServicesPage() {
  return (
    <>
      <JsonLd encoded={encodeJsonLd(faqPageJsonLd(faqMainEntity))} />
      <JsonLd encoded={encodeJsonLd(serviceLd)} />
      <JsonLd encoded={encodeJsonLd(breadcrumbLd)} />
      <div>
        <PracticalAiForBusinessHero />
        <ServiceAnswerBox
          heading="AI integration services, including private AI on your own network"
          answer="Stellix Soft adds AI to the systems you already run: document and invoice extraction, support and internal knowledge assistants, ticket routing and search. When data can't leave your network, we deploy the model on your own servers or private cloud. A pilot is usually $10k to $15k, and a focused integration takes a few weeks to about 3 months."
          facts={[
            { label: "Who it's for", value: "Operations, support and finance teams, including healthcare, finance and industrial firms with strict data rules" },
            { label: "Typical cost", value: "Pilots often $10k to $15k; larger rollouts priced after discovery" },
            { label: "Timeline", value: "A few weeks to about 3 months for one workflow" },
            { label: "Deployment", value: "Connected (OpenAI, Claude, Google) or private, on your network" },
          ]}
          proof={{ href: "/contact", label: "Get a free project estimate" }}
        />
        <div
          className="h-1 w-full shrink-0"
          style={{ backgroundColor: "var(--color-electricBlue-solid)" }}
        />
        <OurApproachToAiIntegration />
        <AiPoweredFeaturesWeImplement />
        <AiTechnologyWeWorkWith />
        <AiIntegrationProcess />
        <AiIntegrationExamples />
        <AiImplementationConsiderations />
        <WhyChooseStellixsoftForAi />
        <StartSmallProveValue />
        <ServiceFaqs
          title="AI Integration FAQs"
          items={faqItems}
        />
        <ServiceInternalLinks slug="ai-integration-services" />
        <CTAPilot />
      </div>
    </>
  );
}
