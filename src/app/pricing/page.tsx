import type { Metadata } from "next";
import ServiceAnswerBox from "@/src/components/sections/services/service-answer-box";
import Hero from "../../components/sections/pricing/home";
import PricingCards from "../../components/sections/pricing/pricing-cards";
import CTAPilot from "../../components/sections/home/cta-pilot";
import CompareRates from "../../components/sections/pricing/compare-rates";
import YourQuote from "../../components/sections/pricing/your-quote";
import FAQs from "../../components/sections/pricing/faqs";
import RequestAQuote from "../../components/sections/pricing/request-a-quote";
import { JsonLd, encodeJsonLd } from "@/src/components/seo/json-ld";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  type FaqQuestionBlock,
} from "@/src/lib/schema";
import { buildPageMetadata } from "@/src/lib/seo-metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Software Development Pricing from $25/hr",
  description:
    "Transparent software development pricing. Dedicated senior developers from $25–$35/hr, full squads, and low-risk pilot projects with no lock-in.",
  path: "/pricing",
  keywords: [
    "software development pricing",
    "dedicated developer cost",
    "software development rates",
    "hire software developers cost",
    "custom software development pricing",
  ],
});

const pricingFaqMainEntity: FaqQuestionBlock[] = [
  {
    "@type": "Question",
    name: "Do you require long-term contracts?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "No. We offer flexible engagement terms. You can start with a month-to-month dedicated team or a fixed-scope project. We believe in earning your trust through delivery, not lock-in contracts.",
    },
  },
  {
    "@type": "Question",
    name: "What payment methods do you accept?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "We accept wire transfer, ACH, and major credit cards. Invoicing is typically net 15 or net 30. For dedicated team engagements, we invoice monthly in advance.",
    },
  },
  {
    "@type": "Question",
    name: "Are there any hidden fees?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "No. Our quotes include the scope we agree on. Any change in scope is discussed and agreed in advance. There are no setup fees, management fees, or surprise charges - just transparent pricing.",
    },
  },
  {
    "@type": "Question",
    name: "Can we start small and scale up?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Yes. Many clients start with one developer or a small pilot project ($10–15K) to evaluate fit. Once you're satisfied, you can scale the team or move to a larger project.",
    },
  },
  {
    "@type": "Question",
    name: "What if our budget is lower than your minimums?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "We can still help. Our pilot option or project-based engagements can be scoped to fit smaller budgets. Reach out and we'll discuss what's possible.",
    },
  },
];

const breadcrumbLd = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Pricing", path: "/pricing" },
]);

export default function PricingPage() {
  return (
    <>
      <JsonLd encoded={encodeJsonLd(faqPageJsonLd(pricingFaqMainEntity))} />
      <JsonLd encoded={encodeJsonLd(breadcrumbLd)} />
      <div>
        <Hero />
        <ServiceAnswerBox
          heading="How much does custom software development cost?"
          answer="Stellix Soft publishes typical ranges. One dedicated senior developer costs about $4,000 to $5,600 a month ($25 to $35 an hour), and a team of three about $11,000 to $15,000. A small app or MVP is about $15,000 to $40,000 over 6 to 12 weeks. A $10,000 to $15,000 pilot lets you test fit first."
          facts={[
            { label: "Dedicated developer", value: "About $4,000 to $5,600 a month ($25 to $35 an hour)" },
            { label: "Team of 3 or 5+", value: "About $11,000 to $15,000 a month for 3; $17,000 to $24,000 for 5 or more" },
            { label: "Small app or MVP", value: "About $15,000 to $40,000, often 6 to 12 weeks" },
            { label: "Medium platform", value: "About $40,000 to $100,000, often 3 to 6 months" },
          ]}
          proof={{ href: "/contact", label: "Get a free project estimate" }}
        />
        <PricingCards />
        <CompareRates />
        <YourQuote />
        <FAQs />
        <RequestAQuote />
        <CTAPilot />
      </div>
    </>
  );
}
