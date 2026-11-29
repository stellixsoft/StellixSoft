/**
 * Per-service internal links for SEO (2–3 contextual links per service page).
 * Excludes the current page; targets related services, hubs, and high-value pages.
 */
export type InternalLinkItem = {
  href: string;
  label: string;
  description: string;
};

export const serviceInternalLinksBySlug: Record<string, InternalLinkItem[]> = {
  "ai-integration-services": [
    {
      href: "/services/business-process-automation",
      label: "Business process automation",
      description: "Pair AI with workflow automation and internal tools.",
    },
    {
      href: "/services/enterprise-development",
      label: "Enterprise software development services",
      description: "Build platforms that host AI features at scale.",
    },
    {
      href: "/services/private-ai-deployment",
      label: "Private AI deployment",
      description: "On-premise or private-cloud LLMs when your data can't leave your network.",
    },
  ],
  "private-ai-deployment": [
    {
      href: "/services/ai-integration-services",
      label: "AI integration services",
      description: "Connected AI through OpenAI, Anthropic or Google when your policies allow it.",
    },
    {
      href: "/blog/shadow-ai-sovereign-offline-llms",
      label: "Shadow AI and offline LLMs",
      description: "Why public AI tools leak company data, and when a private model is the better control.",
    },
    {
      href: "/industries/healthcare-and-medtech",
      label: "Healthcare & medtech software",
      description: "Clinical and hospital systems where patient data has to stay inside.",
    },
  ],
  "business-process-automation": [
    {
      href: "/services/legacy-modernization",
      label: "Legacy modernization services",
      description: "Unblock automation when older systems limit integrations.",
    },
    {
      href: "/services/enterprise-development",
      label: "Enterprise software development services",
      description: "Build platforms that connect departments and operational systems.",
    },
    {
      href: "/services/ai-integration-services",
      label: "AI integration services",
      description: "Add intelligent automation to custom workflows.",
    },
  ],
  "blockchain-and-cryptography": [
    {
      href: "/services/enterprise-development",
      label: "Enterprise software development services",
      description: "Integrate ledger and crypto layers with core systems.",
    },
    {
      href: "/industries/healthcare-and-medtech",
      label: "Healthcare & MedTech",
      description: "Compliance-heavy industries we serve with secure systems.",
    },
    {
      href: "/contact",
      label: "Contact us",
      description: "Discuss feasibility and architecture for your use case.",
    },
  ],
  "hire-dedicated-development-team": [
    {
      href: "/services/staff-augmentation",
      label: "Staff augmentation",
      description: "Compare embedded engineers vs. a full dedicated team.",
    },
    {
      href: "/pricing",
      label: "Pricing",
      description: "Transparent rates and engagement models.",
    },
    {
      href: "/case-studies",
      label: "Case studies",
      description: "Proof of delivery with long-term client teams.",
    },
  ],
  "devops-and-cloud-services": [
    {
      href: "/services/legacy-modernization",
      label: "Legacy modernization",
      description: "Modernize apps before or alongside cloud migration.",
    },
    {
      href: "/services/maintenance-support",
      label: "Maintenance & support",
      description: "Keep production systems healthy after migration.",
    },
    {
      href: "/blog",
      label: "Blog",
      description: "Guides on cloud, CI/CD, and platform engineering.",
    },
    {
      href: "/blog/kubernetes-deployment-strategies-enterprise-apps",
      label: "Kubernetes deployment strategies",
      description: "Blue-green, canary and rolling releases for enterprise workloads.",
    },
  ],
  "e-commerce-development": [
    {
      href: "/services/enterprise-development",
      label: "Enterprise software development services",
      description: "Connect commerce to ERP, CRM, and custom backends.",
    },
    {
      href: "/case-studies",
      label: "Case studies",
      description: "Examples of complex platforms we’ve shipped.",
    },
    {
      href: "/contact",
      label: "Contact",
      description: "Scope headless, Shopify Plus, or custom storefront work.",
    },
    {
      href: "/blog/headless-commerce-enterprise-ecommerce",
      label: "Enterprise headless commerce guide",
      description: "When decoupling your storefront is worth it, and when it is not.",
    },
  ],
  "enterprise-development": [
    {
      href: "/services/legacy-modernization",
      label: "Legacy modernization",
      description: "Replace or refactor systems that hold your data today.",
    },
    {
      href: "/services/enterprise-mobile-app-development",
      label: "Enterprise mobile apps",
      description: "Extend platforms to iOS, Android, and field teams.",
    },
    {
      href: "/industries/enterprise-software-development",
      label: "Enterprise software industry",
      description: "Vertical context for large-scale software programs.",
    },
  ],
  "enterprise-mobile-app-development": [
    {
      href: "/services/iot-software",
      label: "IoT software development solutions",
      description: "Mobile apps for devices, fleets, and edge scenarios.",
    },
    {
      href: "/services/maintenance-support",
      label: "Maintenance & support",
      description: "Ship updates, monitoring, and store releases with confidence.",
    },
    {
      href: "/case-studies",
      label: "Case studies",
      description: "Mobile and field-service examples from our work.",
    },
  ],
  "dotnet-migration": [
    {
      href: "/services/legacy-modernization",
      label: "Legacy modernization services",
      description: "Classic ASP, PHP, Java and monolith modernization beyond .NET.",
    },
    {
      href: "/blog/vb-net-migration-strategies-modern-stack",
      label: "VB to .NET migration guide",
      description: "VB6 vs VB.NET paths, tools, timelines and cost.",
    },
    {
      href: "/tools/dotnet-modernization-assessment",
      label: ".NET modernization assessment",
      description: "Score your app's readiness before you plan the migration.",
    },
  ],
  "rfid-software-development": [
    {
      href: "/services/iot-software",
      label: "IoT software development services",
      description: "Device management, OTA updates and telemetry for other connected devices.",
    },
    {
      href: "/industries/logistics-and-supply-chain",
      label: "Logistics & supply chain software",
      description: "Tracking, WMS and dispatch systems around your RFID data.",
    },
    {
      href: "/tools/rfid-roi-calculator",
      label: "RFID ROI calculator",
      description: "Model payback before a rollout.",
    },
  ],
  "iot-software": [
    {
      href: "/services/rfid-software-development",
      label: "RFID software development",
      description: "Reader and tag workflows, asset tracking and ERP/WMS integration.",
    },
    {
      href: "/tools/rfid-roi-calculator",
      label: "RFID ROI calculator",
      description: "Model asset-loss savings, payback, and three-year ROI before an IoT rollout.",
    },
    {
      href: "/tools/iot-platform-demo",
      label: "IoT operations simulator",
      description: "Walk a warehouse control-room scenario with assets, gateways, and incidents.",
    },
    {
      href: "/industries/iot-and-hardware",
      label: "IoT & hardware industry",
      description: "How we partner with hardware-led companies.",
    },
  ],
  "legacy-modernization": [
    {
      href: "/services/dotnet-migration",
      label: ".NET migration services",
      description: "VB6, VB.NET, WebForms and .NET Framework to .NET 8, in slices.",
    },
    {
      href: "/tools/dotnet-modernization-assessment",
      label: ".NET modernization assessment",
      description: "Score readiness for .NET Framework, VB.NET, or Web Forms before migration.",
    },
    {
      href: "/services/devops-and-cloud-services",
      label: "DevOps & cloud services",
      description: "Target architecture for migrated workloads.",
    },
    {
      href: "/blog/legacy-net-framework-to-dotnet-8-migration-guide",
      label: ".NET Framework to .NET 8 guide",
      description: "Practical migration patterns for legacy Framework apps.",
    },
  ],
  "maintenance-support": [
    {
      href: "/services/hire-dedicated-development-team",
      label: "Dedicated development teams",
      description: "Augment your team for roadmap work beyond break-fix.",
    },
    {
      href: "/services/legacy-modernization",
      label: "Legacy modernization",
      description: "Reduce maintenance cost by upgrading critical systems.",
    },
    {
      href: "/pricing",
      label: "Pricing",
      description: "Support retainers and response-time options.",
    },
    {
      href: "/blog/software-maintenance-support-best-practices",
      label: "Software maintenance and support best practices",
      description: "Maintenance types, support agreement terms and what plans cost.",
    },
  ],
  "salesforce-development": [
    {
      href: "/services/enterprise-development",
      label: "Enterprise software development services",
      description: "Integrate Salesforce with custom and enterprise systems.",
    },
    {
      href: "/services/staff-augmentation",
      label: "Staff augmentation",
      description: "Add certified Salesforce capacity to your team.",
    },
    {
      href: "/contact",
      label: "Contact",
      description: "Discuss Apex, Lightning, and integration scope.",
    },
    {
      href: "/blog/salesforce-custom-development-best-practices",
      label: "Salesforce custom development best practices",
      description: "What to build in Salesforce, and how to keep it maintainable.",
    },
  ],
  "staff-augmentation": [
    {
      href: "/services/hire-dedicated-development-team",
      label: "Dedicated development teams",
      description: "When a full embedded team fits better than individuals.",
    },
    {
      href: "/pricing",
      label: "Pricing",
      description: "Rates and models for augmented engineers.",
    },
    {
      href: "/about",
      label: "About Stellix Soft",
      description: "How we vet engineers and align with your culture.",
    },
  ],
};
