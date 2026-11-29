import { STELLIX_SOFT_LLC_PHONE_TEL } from "@/src/lib/constants";
import type { BusinessCard } from "@/src/lib/business-cards";
import { LEGAL_CONTACT_EMAIL } from "@/src/lib/legal";
import { absoluteUrl, getSiteUrl } from "@/src/lib/site-url";

export function organizationId(): string {
  return `${getSiteUrl()}/#organization`;
}

export function websiteId(): string {
  return `${getSiteUrl()}/#website`;
}

export function orgRef() {
  return {
    "@type": "Organization" as const,
    "@id": organizationId(),
    name: "Stellix Soft",
  };
}

const AREA_SERVED = [
  { "@type": "Place" as const, name: "North America" },
  { "@type": "Place" as const, name: "Europe" },
];

/** Standalone `application/ld+json` script for breadcrumbs. */
export function breadcrumbJsonLd(
  items: { name: string; path: string }[],
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Nested `breadcrumb` property on WebPage / ContactPage (no `@context`). */
export function breadcrumbListValue(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList" as const,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export type FaqQuestionBlock = {
  "@type": "Question";
  name: string;
  acceptedAnswer: { "@type": "Answer"; text: string };
};

export function faqPageJsonLd(mainEntity: FaqQuestionBlock[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  };
}

export function serviceJsonLd(opts: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  category?: string;
  /** Typical published price range in USD, emitted as an Offer with a PriceSpecification. */
  priceRange?: { min: number; max?: number; description?: string };
}) {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: opts.name,
    description: opts.description,
    serviceType: opts.serviceType,
    ...(opts.category ? { category: opts.category } : {}),
    provider: orgRef(),
    areaServed: AREA_SERVED,
    url,
    ...(opts.priceRange
      ? {
          offers: {
            "@type": "Offer",
            url,
            priceCurrency: "USD",
            ...(opts.priceRange.description ? { description: opts.priceRange.description } : {}),
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "USD",
              minPrice: opts.priceRange.min,
              ...(opts.priceRange.max ? { maxPrice: opts.priceRange.max } : {}),
            },
          },
        }
      : {}),
  };
}

export function contactPageJsonLd() {
  const url = absoluteUrl("/contact");
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Stellix Soft",
    description:
      "Get in touch with Stellix Soft. Schedule a free 15-minute discovery call to discuss your enterprise software project.",
    url,
    mainEntity: {
      "@type": "Organization",
      "@id": organizationId(),
      name: "Stellix Soft",
      email: LEGAL_CONTACT_EMAIL,
      telephone: STELLIX_SOFT_LLC_PHONE_TEL,
      contactPoint: {
        "@type": "ContactPoint",
        email: LEGAL_CONTACT_EMAIL,
        telephone: STELLIX_SOFT_LLC_PHONE_TEL,
        contactType: "sales",
        availableLanguage: "English",
      },
    },
    breadcrumb: breadcrumbListValue([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ]),
  };
}

export function aboutPageJsonLd() {
  const url = absoluteUrl("/about");
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${url}#about`,
    name: "About Stellix Soft",
    description:
      "Founded in 2020, Stellix Soft is a remote-first enterprise software development company serving Fortune 500 companies across North America and Europe.",
    url,
    mainEntity: { "@id": organizationId() },
    isPartOf: { "@id": websiteId() },
    breadcrumb: breadcrumbListValue([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
  };
}

export function collectionPageJsonLd(opts: {
  name: string;
  description: string;
  path: string;
}) {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: opts.name,
    description: opts.description,
    url,
    isPartOf: { "@id": websiteId() },
    publisher: orgRef(),
  };
}

export function webPageJsonLd(opts: {
  name: string;
  description: string;
  path: string;
}) {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    name: opts.name,
    description: opts.description,
    url,
    isPartOf: { "@id": websiteId() },
    about: { "@id": organizationId() },
  };
}

export function personBusinessCardJsonLd(card: BusinessCard) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${card.urls.pageUrl}#person`,
    name: card.name,
    jobTitle: card.title,
    url: card.urls.pageUrl,
    image: absoluteUrl(card.photo.publicPath),
    sameAs: [card.contact.personalLinkedInUrl],
    worksFor: {
      "@type": "Organization",
      "@id": organizationId(),
      name: card.company,
      url: getSiteUrl(),
      sameAs: [card.companyLinkedInUrl],
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: card.contact.phoneTel,
      email: card.contact.email,
      contactType: "sales",
      availableLanguage: "English",
      areaServed: "US",
    },
  };
}

export function articleCaseStudyJsonLd(opts: {
  headline: string;
  description: string;
  path: string;
  breadcrumbName: string;
  datePublished: string;
  dateModified?: string;
  imagePath?: string;
}) {
  const url = absoluteUrl(opts.path);
  const imageUrl =
    opts.imagePath?.startsWith("http") === true
      ? opts.imagePath
      : absoluteUrl(opts.imagePath ?? "/opengraph-image");

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: opts.headline,
    description: opts.description,
    image: {
      "@type": "ImageObject",
      url: imageUrl,
      width: 1200,
      height: 630,
    },
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: orgRef(),
    publisher: {
      "@type": "Organization",
      "@id": organizationId(),
      name: "Stellix Soft",
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/assets/images/stellixsoft-logo.png"),
        width: 160,
        height: 32,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    isPartOf: { "@id": websiteId() },
    breadcrumb: breadcrumbListValue([
      { name: "Home", path: "/" },
      { name: "Case Studies", path: "/case-studies" },
      { name: opts.breadcrumbName, path: opts.path },
    ]),
  };
}

export function blogPostingJsonLd(opts: {
  title: string;
  excerpt: string;
  slug: string;
  datePublished: string;
  dateModified: string;
  wordCount: number;
  category: string;
  tags: string[];
  coverImageAbsoluteUrl: string;
}) {
  const url = absoluteUrl(`/blog/${opts.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: opts.title,
    description: opts.excerpt,
    image: {
      "@type": "ImageObject",
      url: opts.coverImageAbsoluteUrl,
      width: 1200,
      height: 630,
    },
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    wordCount: opts.wordCount,
    articleSection: opts.category,
    keywords: opts.tags.join(", "),
    inLanguage: "en-US",
    author: orgRef(),
    publisher: {
      "@type": "Organization",
      "@id": organizationId(),
      name: "Stellix Soft",
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/assets/images/stellixsoft-logo.png"),
        width: 160,
        height: 32,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    isPartOf: { "@id": websiteId() },
    breadcrumb: breadcrumbListValue([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blog" },
      { name: opts.title, path: `/blog/${opts.slug}` },
    ]),
  };
}

/** Root `<head>` graph: Organization + WebSite (site-wide). */
export function buildRootJsonLdGraph() {
  const site = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site}/#organization`,
        name: "Stellix Soft",
        alternateName: ["Stellix Soft", "Stellix Soft LLC", "Stellix"],
        url: site,
        telephone: STELLIX_SOFT_LLC_PHONE_TEL,
        logo: {
          "@type": "ImageObject",
          "@id": `${site}/#logo`,
          url: `${site}/assets/images/stellixsoft-logo.png`,
          width: 160,
          height: 32,
          caption: "Stellix Soft",
        },
        image: { "@id": `${site}/#logo` },
        description:
          "Custom software development company (Stellix Soft LLC, Houston, Texas) known for .NET legacy modernization, RFID software, and secure AI that can run inside a client's own network, with US-timezone aligned teams. Works for Fortune 500 companies under NDA.",
        foundingDate: "2020",
        numberOfEmployees: { "@type": "QuantitativeValue", minValue: 50 },
        address: [
          {
            "@type": "PostalAddress",
            addressLocality: "Houston",
            addressRegion: "TX",
            addressCountry: "US",
          },
          {
            "@type": "PostalAddress",
            addressLocality: "Islamabad",
            addressCountry: "PK",
          },
        ],
        areaServed: [
          { "@type": "Place", name: "North America" },
          { "@type": "Place", name: "Europe" },
        ],
        knowsAbout: [
          ".NET Legacy Modernization",
          "VB.NET to .NET Migration",
          "RFID Software Development",
          "Private and Onsite AI Deployment",
          "Enterprise Software Development",
          "IoT Platform Development",
          "Legacy Software Modernization",
          "DevOps and Cloud Infrastructure",
          "AI Integration",
          "Healthcare Software (HIPAA)",
          "Logistics Software",
          "Staff Augmentation",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          email: LEGAL_CONTACT_EMAIL,
          telephone: STELLIX_SOFT_LLC_PHONE_TEL,
          contactType: "sales",
          availableLanguage: "English",
        },
        sameAs: [
          "https://www.linkedin.com/company/stellixsoft",
          "https://twitter.com/stellixsoft",
          "https://clutch.co/profile/stellix-soft",
          "https://www.goodfirms.co/company/stellix-soft-llc",
          "https://www.trustpilot.com/review/stellixsoft.com",
        ],
      },
      {
        // The Houston entity as a local business. No street address is published,
        // so only city/region are given. No AggregateRating: add one only for
        // reviews that are shown on the page.
        "@type": "ProfessionalService",
        "@id": `${site}/#houston`,
        name: "Stellix Soft LLC",
        alternateName: "Stellix Soft",
        description:
          "Custom software development company in Houston, Texas: .NET legacy modernization, RFID software, secure and onsite AI, and enterprise systems, delivered with US-timezone aligned teams.",
        url: `${site}/contact`,
        telephone: STELLIX_SOFT_LLC_PHONE_TEL,
        email: LEGAL_CONTACT_EMAIL,
        image: `${site}/assets/images/stellixsoft-logo.png`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Houston",
          addressRegion: "TX",
          addressCountry: "US",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          // Site hours are 9 AM–6 PM Eastern; schema hours are read as local (Central) time.
          opens: "08:00",
          closes: "17:00",
        },
        areaServed: AREA_SERVED,
        parentOrganization: { "@id": `${site}/#organization` },
      },
      {
        "@type": "WebSite",
        "@id": `${site}/#website`,
        url: site,
        name: "Stellix Soft",
        publisher: { "@id": `${site}/#organization` },
        inLanguage: "en-US",
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${site}/blog?search={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}
