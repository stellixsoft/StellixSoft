import type { MetadataRoute } from "next";
import { getPublishedBlogPosts } from "@/src/lib/blog-service";
import {
  STATIC_CASE_STUDY_LAST_MOD,
  STATIC_HUB_LAST_MOD,
  STATIC_INDUSTRY_PAGE_LAST_MOD,
  STATIC_LEGAL_LAST_MOD,
  STATIC_PRODUCTS_LAST_MOD,
  STATIC_SERVICE_PAGE_LAST_MOD,
  STATIC_SERVICES_HUB_LAST_MOD,
  STATIC_TOOLS_LAST_MOD,
} from "@/src/lib/site-content-dates";
import { getSiteUrl } from "@/src/lib/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const SITE_URL = getSiteUrl();
  const blogPosts = await getPublishedBlogPosts();

  const staticPages: MetadataRoute.Sitemap = [
    ...[
      "/tools",
      "/tools/rfid-roi-calculator",
      "/tools/dotnet-modernization-assessment",
      "/tools/iot-platform-demo",
    ].map((path) => ({
      url: `${SITE_URL}${path}`,
      lastModified: STATIC_TOOLS_LAST_MOD,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
    { url: SITE_URL, lastModified: STATIC_HUB_LAST_MOD, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/about`, lastModified: STATIC_HUB_LAST_MOD, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/blog`, lastModified: STATIC_HUB_LAST_MOD, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/case-studies`, lastModified: STATIC_HUB_LAST_MOD, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: STATIC_HUB_LAST_MOD, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/faqs`, lastModified: STATIC_HUB_LAST_MOD, changeFrequency: "monthly", priority: 0.75 },
    { url: `${SITE_URL}/hannan`, lastModified: STATIC_HUB_LAST_MOD, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/imran`, lastModified: STATIC_HUB_LAST_MOD, changeFrequency: "yearly", priority: 0.5 },
    { url: `${SITE_URL}/industries`, lastModified: STATIC_HUB_LAST_MOD, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${SITE_URL}/products`,
      lastModified: STATIC_PRODUCTS_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/products/elementa`,
      lastModified: STATIC_PRODUCTS_LAST_MOD,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${SITE_URL}/pricing`, lastModified: STATIC_HUB_LAST_MOD, changeFrequency: "monthly", priority: 0.8 },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: STATIC_LEGAL_LAST_MOD,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    { url: `${SITE_URL}/services`, lastModified: STATIC_SERVICES_HUB_LAST_MOD, changeFrequency: "monthly", priority: 0.9 },
    {
      url: `${SITE_URL}/terms-of-service`,
      lastModified: STATIC_LEGAL_LAST_MOD,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const serviceSlugs = [
    "business-process-automation",
    "blockchain-and-cryptography",
    "hire-dedicated-development-team",
    "devops-and-cloud-services",
    "dotnet-migration",
    "e-commerce-development",
    "enterprise-development",
    "enterprise-mobile-app-development",
    "iot-software",
    "legacy-modernization",
    "maintenance-support",
    "medical-billing-services",
    "rfid-software-development",
    "ai-integration-services",
    "private-ai-deployment",
    "salesforce-development",
    "staff-augmentation",
  ] as const;

  const servicePages: MetadataRoute.Sitemap = serviceSlugs.map((slug) => ({
    url: `${SITE_URL}/services/${slug}`,
    lastModified: STATIC_SERVICE_PAGE_LAST_MOD,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const industrySlugs = [
    "enterprise-software-development",
    "healthcare-and-medtech",
    "iot-and-hardware",
    "logistics-and-supply-chain",
  ] as const;

  const industryPages: MetadataRoute.Sitemap = industrySlugs.map((slug) => ({
    url: `${SITE_URL}/industries/${slug}`,
    lastModified: STATIC_INDUSTRY_PAGE_LAST_MOD,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const caseStudySlugs = [
    "compliance-and-audit-management-system",
    "enterprise-portal-modernization",
    "logistics-management-platform",
    "multi-location-service-business-platform",
    "stock-options-and-equity-management-platform",
  ] as const;

  const caseStudyPages: MetadataRoute.Sitemap = caseStudySlugs.map((slug) => ({
    url: `${SITE_URL}/case-studies/${slug}`,
    lastModified: STATIC_CASE_STUDY_LAST_MOD,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt ?? post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...servicePages,
    ...industryPages,
    ...caseStudyPages,
    ...blogPages,
  ];
}
