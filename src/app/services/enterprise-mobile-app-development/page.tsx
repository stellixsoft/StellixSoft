import type { Metadata } from "next";
import ServiceAnswerBox from "@/src/components/sections/services/service-answer-box";
import EnterpriseMobileAppDevelopmentHero from "@/src/components/sections/services/enterprise-mobile-app-development/hero";
import EnterpriseMobileEcosystems from "@/src/components/sections/services/enterprise-mobile-app-development/enterprise-mobile-ecosystems";
import MobileAppsWeSpecializeIn from "@/src/components/sections/services/enterprise-mobile-app-development/mobile-apps-specialize";
import MobileEnterprisesAcrossIndustries from "@/src/components/sections/services/enterprise-mobile-app-development/mobile-enterprises-across-industries";
import MobileTechnologyApproach from "@/src/components/sections/services/enterprise-mobile-app-development/mobile-technology-approach";
import EnterpriseMobileAdvancedIntegration from "@/src/components/sections/services/enterprise-mobile-app-development/enterprise-mobile-advanced-integration";
import FieldServiceAppCaseStudy from "@/src/components/sections/services/enterprise-mobile-app-development/field-service-case-study";
import HowWeBuildMobileApps from "@/src/components/sections/services/enterprise-mobile-app-development/how-we-build";
import MobileDevelopmentCapabilities from "@/src/components/sections/services/enterprise-mobile-app-development/mobile-capabilities";
import WhyChooseStellixsoftForMobile from "@/src/components/sections/services/enterprise-mobile-app-development/why-choose";
import WeStandBehindOurMobileApps from "@/src/components/sections/services/enterprise-mobile-app-development/stand-behind";
import CTAPilot from "@/src/components/sections/home/cta-pilot";
import ServiceInternalLinks from "@/src/components/sections/services/service-internal-links";
import ServiceFaqs from "@/src/components/sections/services/shared-faqs";
import { JsonLd, encodeJsonLd } from "@/src/components/seo/json-ld";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  type FaqQuestionBlock,
  serviceJsonLd,
} from "@/src/lib/schema";
import { buildPageMetadata } from "@/src/lib/seo-metadata";

const PATH = "/services/enterprise-mobile-app-development" as const;

export const metadata: Metadata = buildPageMetadata({
  title: "Enterprise Mobile App Development (iOS & Android)",
  description:
    "Build offline-first iOS & Android enterprise mobile apps connected to your ERP & CRM. Transparent pricing from $15k, 100% code ownership. Book a call.",
  path: PATH,
  keywords: [
    "Enterprise mobile app development services",
    "Enterprise application development",
    "Mobile app development for enterprises",
    "iOS Android enterprise apps",
    "Offline-first mobile apps",
  ],
});

const faqMainEntity: FaqQuestionBlock[] = [
  {
    "@type": "Question",
    name: "Should we build native iOS/Android apps or use cross-platform?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Cross-platform (React Native/Flutter) lowers costs by 40-60% with near-native performance; native is recommended only for deep hardware-specific features.",
    },
  },
  {
    "@type": "Question",
    name: "How do you handle offline functionality for field workers?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Using local databases with background sync and conflict resolution so data syncs automatically once connectivity returns.",
    },
  },
  {
    "@type": "Question",
    name: "Can the mobile app integrate with our enterprise backend?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Yes, connecting to your existing APIs, ERPs, CRMs, and databases with SSO, biometrics, and push notifications.",
    },
  },
  {
    "@type": "Question",
    name: "How do you ensure mobile app security for enterprise use?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Via certificate pinning, encrypted local storage, biometric auth, remote wipe capability, and MDM/TLS compliance.",
    },
  },
  {
    "@type": "Question",
    name: "What about app store deployment and ongoing updates?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Full lifecycle management including App Store/Google Play submission, TestFlight/Firebase betas, and CI/CD pipelines.",
    },
  },
  {
    "@type": "Question",
    name: "How much do enterprise mobile app development services cost and how long does it take?",
    acceptedAnswer: {
      "@type": "Answer",
      text: "Projects typically range from $15,000 to $40,000+ and take 8 to 16 weeks depending on custom integrations and scope.",
    },
  },
];

const faqItems = [
  {
    id: "mobile-native-vs-crossplatform",
    question: "Should we build native iOS/Android apps or use cross-platform?",
    answer:
      "Cross-platform (React Native/Flutter) lowers costs by 40-60% with near-native performance; native is recommended only for deep hardware-specific features.",
  },
  {
    id: "mobile-offline",
    question: "How do you handle offline functionality for field workers?",
    answer:
      "Using local databases with background sync and conflict resolution so data syncs automatically once connectivity returns.",
  },
  {
    id: "mobile-backend-integration",
    question: "Can the mobile app integrate with our enterprise backend?",
    answer:
      "Yes, connecting to your existing APIs, ERPs, CRMs, and databases with SSO, biometrics, and push notifications.",
  },
  {
    id: "mobile-security",
    question: "How do you ensure mobile app security for enterprise use?",
    answer:
      "Via certificate pinning, encrypted local storage, biometric auth, remote wipe capability, and MDM/TLS compliance.",
  },
  {
    id: "mobile-deployment",
    question: "What about app store deployment and ongoing updates?",
    answer:
      "Full lifecycle management including App Store/Google Play submission, TestFlight/Firebase betas, and CI/CD pipelines.",
  },
  {
    id: "mobile-cost-timeline",
    question:
      "How much do enterprise mobile app development services cost and how long does it take?",
    answer:
      "Most standard enterprise mobile app development projects range from $15,000 to $40,000+ and take 8 to 16 weeks, depending on app complexity, ERP/CRM integrations, security compliance, and whether you choose cross-platform or native development.",
  },
];

const serviceLd = serviceJsonLd({
  name: "Enterprise Mobile App Development Services",
  description:
    "Custom iOS and Android enterprise mobile app development services with offline-first architecture, ERP/CRM integration, and full source code ownership.",
  path: PATH,
  serviceType: "Enterprise mobile application development",
  category: "Custom Software Development",
  priceRange: { min: 15000, max: 100000 },
});

const breadcrumbLd = breadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Enterprise Mobile App Development", path: PATH },
]);

export default function EnterpriseMobileAppDevelopmentPage() {
  return (
    <>
      <JsonLd encoded={encodeJsonLd(faqPageJsonLd(faqMainEntity))} />
      <JsonLd encoded={encodeJsonLd(serviceLd)} />
      <JsonLd encoded={encodeJsonLd(breadcrumbLd)} />
      <div>
        <EnterpriseMobileAppDevelopmentHero />
        <ServiceAnswerBox
          heading="Enterprise mobile apps for field teams and customers"
          answer="Stellix Soft builds iOS and Android apps for staff and customers, mostly with Flutter or React Native, including offline use for field teams and connections to your ERP, CRM or APIs. A small app or MVP is typically $15,000 to $40,000 over 6 to 12 weeks; a larger platform runs $40,000 to $100,000 over 3 to 6 months."
          facts={[
            {
              label: "Who it's for",
              value:
                "Logistics, field service and operations teams that need apps for drivers, technicians or customers",
            },
            {
              label: "Typical cost",
              value:
                "About $15,000 to $40,000 for an MVP; $40,000 to $100,000 for a platform",
            },
            {
              label: "Timeline",
              value: "6 to 12 weeks for an MVP; 3 to 6 months for a larger platform",
            },
            {
              label: "Proof",
              value: "A logistics company's driver app, dispatch and client portal",
            },
          ]}
          proof={{
            href: "/case-studies/logistics-management-platform",
            label: "Read the logistics case study",
          }}
        />
        <div
          className="h-1 w-full shrink-0"
          style={{ backgroundColor: "var(--color-electricBlue-solid)" }}
        />
        <EnterpriseMobileEcosystems />
        <MobileAppsWeSpecializeIn />
        <MobileEnterprisesAcrossIndustries />
        <MobileTechnologyApproach />
        <EnterpriseMobileAdvancedIntegration />
        <FieldServiceAppCaseStudy />
        <HowWeBuildMobileApps />
        <MobileDevelopmentCapabilities />
        <WhyChooseStellixsoftForMobile />
        <WeStandBehindOurMobileApps />
        <ServiceFaqs
          title="Enterprise Mobile App Development FAQs"
          items={faqItems}
        />
        <ServiceInternalLinks slug="enterprise-mobile-app-development" />
        <CTAPilot />
      </div>
    </>
  );
}
