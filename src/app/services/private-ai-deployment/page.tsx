import type { Metadata } from "next";
import Link from "next/link";
import SimpleServiceHero from "@/src/components/sections/services/shared/simple-service-hero";
import ContentSection from "@/src/components/sections/services/shared/content-section";
import NdaClientProof from "@/src/components/sections/services/shared/nda-client-proof";
import ServiceAnswerBox from "@/src/components/sections/services/service-answer-box";
import ServiceFaqs from "@/src/components/sections/services/shared-faqs";
import ServiceInternalLinks from "@/src/components/sections/services/service-internal-links";
import CTAPilot from "@/src/components/sections/home/cta-pilot";
import { JsonLd, encodeJsonLd } from "@/src/components/seo/json-ld";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  type FaqQuestionBlock,
  serviceJsonLd,
} from "@/src/lib/schema";
import { buildPageMetadata } from "@/src/lib/seo-metadata";

/*
 * Claims on this page follow StellixSoft_Knowledge_Base.md, "Secure AI, including
 * onsite deployment": no certification, BAA, FedRAMP or audit report is claimed;
 * timelines and the pilot range are planning ranges, not commitments.
 */

const PATH = "/services/private-ai-deployment" as const;

export const metadata: Metadata = buildPageMetadata({
  title: "Private AI Deployment: On-Prem & Onsite LLMs",
  description:
    "Private AI deployment for teams whose data can't leave their network: on-premise or private-cloud LLMs, document search and assistants built around your security rules. Pilots from about $10k.",
  path: PATH,
  keywords: [
    "private AI deployment",
    "on-premise LLM deployment",
    "private LLM",
    "onsite AI",
    "secure AI integration",
    "self-hosted LLM consultant",
  ],
});

const faqItems = [
  {
    id: "private-ai-onprem",
    question: "Can we run an LLM on-premise?",
    answer:
      "Yes. Open-weight language models can run on servers in your data center or in a private cloud you control, with retrieval over your own documents. The model, the prompts, the documents and the logs stay inside that environment when the deployment is closed off. Smaller models fit modest GPU servers and handle summarization, extraction and internal search well; harder tasks may need larger hardware.",
  },
  {
    id: "private-ai-cost",
    question: "How much does a private AI deployment cost?",
    answer:
      "A pilot on one workflow is often discussed around $10,000 to $15,000. Most focused integrations take a few weeks to about three months. GPU servers or private-cloud capacity are separate and sized during discovery, because they depend on the model, the number of users and the response time you need. These are planning ranges, not a fixed quote.",
  },
  {
    id: "private-ai-vs-connected",
    question: "Private AI or a provider like OpenAI, Claude or Google?",
    answer:
      "If your data and your policies allow a provider's API, connected AI is usually faster and cheaper to start, and we build that too. Choose private deployment when the data must not leave your network: healthcare, finance, industrial data, customer data you won't send out, or a security team that will block a public API.",
  },
  {
    id: "private-ai-compliance",
    question: "Are you HIPAA, SOC 2 or FedRAMP certified?",
    answer:
      "We don't claim a certification, a signed BAA or an audit report. We design the deployment around your security rules: network boundaries, access control, audit logging and how the model and data are updated. The team confirms the control set with your security team on the discovery call.",
  },
  {
    id: "private-ai-airgap",
    question: "Can it run fully offline or air-gapped?",
    answer:
      "Yes, when the network isn't allowed to call out. Air-gapped setups cost more to operate and need a planned path for updating the model and the application without internet access, so we design that path up front.",
  },
  {
    id: "private-ai-train",
    question: "Do you train our own foundation model?",
    answer:
      "No. We implement AI on business work: we deploy and connect existing models to your documents and systems. We are not a research lab training foundation models.",
  },
];

const faqMainEntity: FaqQuestionBlock[] = faqItems.map((f) => ({
  "@type": "Question",
  name: f.question,
  acceptedAnswer: { "@type": "Answer", text: f.answer },
}));

const serviceLd = serviceJsonLd({
  name: "Private AI Deployment",
  description:
    "On-premise and private-cloud AI where the model and the data stay inside the client's network: private LLMs, retrieval over internal documents, assistants and document processing, designed around the client's security rules.",
  path: PATH,
  serviceType: "Private and on-premise AI / LLM deployment",
  category: "AI Integration",
  priceRange: {
    min: 10000,
    max: 15000,
    description: "Typical pilot on one workflow; hardware is sized separately.",
  },
});

const breadcrumbLd = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Private AI Deployment", path: PATH },
]);

const builds = [
  {
    title: "Internal knowledge assistant",
    text: "Staff ask questions in plain language and get answers from your policies, manuals and past tickets, with links back to the source.",
  },
  {
    title: "Document and invoice extraction",
    text: "Forms, invoices, contracts and reports turned into structured data, without the documents leaving your network.",
  },
  {
    title: "Search over private data",
    text: "Retrieval across file shares, databases and line-of-business systems, respecting who is allowed to see what.",
  },
  {
    title: "Classification and routing",
    text: "Tickets, emails and records sorted and sent to the right queue, with a person approving anything irreversible.",
  },
  {
    title: "AI inside your existing apps",
    text: "The model reached through an internal API, so your portal, ERP or support tool gets AI features without a public endpoint.",
  },
  {
    title: "Audit, access and update path",
    text: "Logging of prompts and answers on your side, role-based access, and a tested way to update models and the app.",
  },
];

export default function PrivateAiDeploymentPage() {
  return (
    <>
      <JsonLd encoded={encodeJsonLd(faqPageJsonLd(faqMainEntity))} />
      <JsonLd encoded={encodeJsonLd(serviceLd)} />
      <JsonLd encoded={encodeJsonLd(breadcrumbLd)} />
      <div>
        <SimpleServiceHero
          title="Private AI Deployment: LLMs That Stay on Your Network"
          intro="We build AI for teams whose data can't go to a public API: language models running on your servers or in a private cloud you control, connected to your documents and systems, and designed around your security rules."
          proofHref="/blog/shadow-ai-sovereign-offline-llms"
          proofLabel="What a private LLM does and doesn't guarantee"
        />
        <div className="h-1 w-full shrink-0" style={{ backgroundColor: "var(--color-electricBlue-solid)" }} />
        <ServiceAnswerBox
          heading="Secure AI where the model and the data stay inside"
          answer="Stellix Soft deploys private AI for healthcare, finance, industrial and other security-sensitive teams: open-weight language models on your own servers or private cloud, retrieval over internal documents, assistants and document processing, with access control and audit logs on your side. A pilot on one workflow is often about $10k to $15k; focused integrations take a few weeks to about three months."
          facts={[
            { label: "Who it's for", value: "Teams in healthcare, finance, industry or any company whose security team blocks public AI APIs" },
            { label: "Typical cost", value: "Pilots often around $10k to $15k; hardware sized separately" },
            { label: "Timeline", value: "A few weeks to about three months for a focused integration" },
            { label: "Deployment", value: "Your data center, a private cloud you control, or fully offline" },
          ]}
          proof={{ href: "/blog/shadow-ai-sovereign-offline-llms", label: "Read: Shadow AI and private, offline LLMs" }}
        />

        <ContentSection heading="What we build with private AI" tone="gray">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {builds.map((b) => (
              <li key={b.title} className="rounded-xl border border-gray-200 bg-white p-5">
                <h3 className="font-medium text-[var(--color-deepSpace)]">{b.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{b.text}</p>
              </li>
            ))}
          </ul>
        </ContentSection>

        <ContentSection heading="How a private AI project runs">
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>Discovery:</strong> which workflow, where the data lives, whether it may leave the building,
              what &quot;good&quot; looks like as a number (hours saved, errors avoided, cycle time), and who in security
              has to approve it.
            </li>
            <li>
              <strong>Pilot on one workflow:</strong> a model deployed inside your boundary, connected to a real set of
              documents, measured against your current process.
            </li>
            <li>
              <strong>Production build:</strong> access control, audit logging, monitoring, integration into the apps
              your staff already use, and a tested update path for the model.
            </li>
            <li>
              <strong>Run and extend:</strong> a maintenance plan or dedicated team to add workflows once the first one
              proves its value.
            </li>
          </ol>
        </ContentSection>

        <ContentSection heading="Private AI or connected AI?" tone="gray">
          <p>
            Not every project needs private deployment. When your data and policies allow a provider such as OpenAI,
            Anthropic or Google, connected AI is quicker to start and we build it on our{" "}
            <Link href="/services/ai-integration-services">AI integration services</Link> page. Choose private
            deployment when the model and the data must stay on your network, in your data center, or in a private
            environment you control.
          </p>
          <p>
            Private does not mean automatically safe. Data stays inside only if inference, retrieval and logs are all
            hosted by you and nothing quietly calls out, and an AI that can take actions still needs narrow permissions
            and human approval for anything irreversible. We design for both.
          </p>
          <p>
            Modernizing the system the AI will plug into? See{" "}
            <Link href="/services/legacy-modernization">legacy modernization</Link> and{" "}
            <Link href="/services/dotnet-migration">.NET migration</Link>.
          </p>
        </ContentSection>

        <NdaClientProof />
        <ServiceFaqs title="Private AI Deployment FAQs" items={faqItems} />
        <ServiceInternalLinks slug="private-ai-deployment" />
        <CTAPilot />
      </div>
    </>
  );
}
