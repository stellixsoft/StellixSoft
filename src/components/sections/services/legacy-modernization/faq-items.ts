/** FAQ copy shared by the legacy modernization FAQ section and its FAQPage schema. */
export const legacyFaqItems = [
  {
    id: "timeline",
    question: "How long does a typical modernization project take?",
    answer:
      "Timeline depends on the complexity and size of the legacy system. A focused migration of a single application typically takes 3-6 months. Larger enterprise portfolios use a phased approach over 6-18 months, with each phase delivering working software.",
  },
  {
    id: "downtime",
    question: "Will my business have to stop during the migration?",
    answer:
      "No. We specialize in zero-downtime migrations. Your existing system continues to run while we build and validate the modern replacement. Traffic is migrated gradually with instant rollback capability, so your users never experience disruption.",
  },
  {
    id: "performance",
    question: "What if the new system doesn't work as well as the old one?",
    answer:
      "We run comprehensive parallel testing before any cutover. Both systems run simultaneously, and we validate behavioral parity with automated test suites. Performance benchmarks are established on the legacy system and must be met or exceeded before migration.",
  },
  {
    id: "processes",
    question: "Do we need to change our business processes?",
    answer:
      "Not necessarily. We can modernize the technology while preserving your existing business logic and workflows. However, modernization is also an opportunity to optimize processes if desired - we'll advise on what makes sense.",
  },
  {
    id: "data",
    question: "What about our data? Is migration risky?",
    answer:
      "Data migration is carefully planned with validation at every step. We use checksums, row counts, and business rule verification to ensure 100% data integrity. Full backups and rollback plans are always in place before any data is moved.",
  },
  {
    id: "cost",
    question: "How much does legacy modernization cost?",
    answer:
      "The assessment is free. A pilot to test fit is often around $10,000 to $15,000. A first production slice is typically $15,000 to $40,000, a full program for one application commonly $40,000 to $100,000, and enterprise portfolios start from about $100,000. The team prices your actual code after the assessment.",
  },
  {
    id: "vbnet-dotnet8",
    question: "Can you migrate VB.NET to .NET 8?",
    answer:
      "Yes. VB.NET on .NET Framework can be upgraded to .NET 8 or later, either staying in VB.NET or moving to C#. We upgrade the projects, replace APIs that no longer exist (such as WebForms, WCF and System.Web), and add tests that record today's behavior before anything changes.",
  },
  {
    id: "rewrite-vs-migrate",
    question: "Should we rewrite from scratch or migrate in slices?",
    answer:
      "For business-critical systems we recommend slices. A big-bang rewrite carries all the risk to the final cutover. Migrating one workflow at a time puts working software in production within weeks, keeps the old system running, and lets you stop or change course after any slice.",
  },
];
