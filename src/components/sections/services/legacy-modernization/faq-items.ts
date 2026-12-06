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
      "No. Zero-downtime cutover is how we run modernization. The existing system keeps running while we build and validate the replacement, traffic moves over gradually, and every cutover has a rollback plan.",
  },
  {
    id: "performance",
    question: "What if the new system doesn't work as well as the old one?",
    answer:
      "Both systems run side by side before any cutover. We check behavioral parity with automated tests and compare results on real workflows, and we measure the legacy system's performance first so the new one has a target to meet.",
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
      "Data migration is planned and rehearsed before cutover. We verify it with row counts, checksums and business rule checks, and full backups and a rollback plan are in place before any production data moves.",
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
