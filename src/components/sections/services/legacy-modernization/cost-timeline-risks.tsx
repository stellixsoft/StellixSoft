import Link from "next/link";
import ContentSection from "@/src/components/sections/services/shared/content-section";

/**
 * Cost, timeline, risk and before/after blocks for /services/legacy-modernization.
 * Prices are the published ranges from the knowledge base; case-study numbers are
 * the ones already published on /case-studies/enterprise-portal-modernization.
 */
export default function LegacyCostTimelineRisks() {
  return (
    <>
      <ContentSection heading="VB.NET to .NET 8 migration: the short answer" id="vbnet-dotnet8">
        <p>
          Yes, a VB.NET or .NET Framework application can move to .NET 8 or later without stopping the
          business. Business logic and class libraries usually port to modern .NET, in C# or VB.NET.
          WebForms or WinForms screens, COM components and WCF services do not convert automatically;
          they are rebuilt, often as a React or Next.js front end over a modern .NET API. We do it one
          workflow at a time, with the old application running until each new piece is proven.
        </p>
      </ContentSection>

      <ContentSection heading="VB.NET to .NET 8 migration: cost and timeline" tone="gray" id="cost">
        <p>
          Most of our modernization work moves VB.NET, VB6, WebForms and .NET Framework systems to
          .NET 8 or later. These are typical ranges, not quotes. The team prices your actual code
          after the assessment.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table>
            <thead>
              <tr>
                <th>Stage</th>
                <th>What you get</th>
                <th>Typical cost (USD)</th>
                <th>Typical timeline</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Assessment</td>
                <td>Code and dependency inventory, risky areas, a slice plan with cost</td>
                <td>Free</td>
                <td>Before any build work starts</td>
              </tr>
              <tr>
                <td>Pilot (optional)</td>
                <td>A small proof that tests fit with your team and your code</td>
                <td>About $10k to $15k</td>
                <td>Agreed with you up front</td>
              </tr>
              <tr>
                <td>First slice</td>
                <td>The new foundation plus one workflow in production beside the old app</td>
                <td>About $15k to $40k</td>
                <td>About 6 to 12 weeks</td>
              </tr>
              <tr>
                <td>Full program, one application</td>
                <td>The remaining modules in slices, then cutover and retirement of the old system</td>
                <td>About $40k to $100k</td>
                <td>About 3 to 6 months</td>
              </tr>
              <tr>
                <td>Enterprise portfolio</td>
                <td>Several applications modernized in phases</td>
                <td>From about $100k</td>
                <td>6 to 18 months, in phases</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Want a number for your system first? Try the{" "}
          <Link href="/tools/dotnet-modernization-assessment">free .NET modernization assessment</Link>{" "}
          or see the details on <Link href="/services/dotnet-migration">.NET migration services</Link>{" "}
          and <Link href="/pricing">pricing</Link>.
        </p>
      </ContentSection>

      <ContentSection heading="Risks in a legacy migration, and how we handle them" id="risks">
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table>
            <thead>
              <tr>
                <th>Risk</th>
                <th>How we handle it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Undocumented business rules</td>
                <td>Characterization tests record what the current system does before any code changes.</td>
              </tr>
              <tr>
                <td>APIs missing in modern .NET (WebForms, WCF, System.Web, COM)</td>
                <td>Found in the assessment and priced into the slice plan, with a named replacement for each.</td>
              </tr>
              <tr>
                <td>Logic buried in stored procedures</td>
                <td>Kept in place at first, then moved into the application slice by slice with parity tests.</td>
              </tr>
              <tr>
                <td>Integrations with other systems</td>
                <td>Mapped in the assessment; each one gets a contract test so the old and new systems call it the same way.</td>
              </tr>
              <tr>
                <td>Data loss or drift during cutover</td>
                <td>Rehearsed on a copy first, then verified with row counts, checksums and business-rule checks, with a rollback plan for every cutover.</td>
              </tr>
              <tr>
                <td>Downtime for users</td>
                <td>Old and new run side by side; traffic moves gradually, so users keep working.</td>
              </tr>
              <tr>
                <td>Scope and budget creep</td>
                <td>Each slice has its own scope and price, so you can stop or change course after any slice.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </ContentSection>

      <ContentSection heading="Before and after: a VB.NET enterprise portal" tone="gray" id="before-after">
        <p>
          A global hardware manufacturer ran its customer portal on a legacy VB.NET monolith. We moved
          it onto .NET, React, SignalR, SQL Server and AWS while their teams kept using it every day.
          The client and its customers stay under NDA.
        </p>
        <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
          <table>
            <thead>
              <tr>
                <th>Before</th>
                <th>After</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Legacy VB.NET codebase with limited developer availability</td>
                <td>Modern .NET and React, maintained by a 6-developer extended team for 3+ years</td>
              </tr>
              <tr>
                <td>Monolith that couldn&apos;t scale</td>
                <td>Handles 10x the transaction volume, with 99.9% uptime since migration</td>
              </tr>
              <tr>
                <td>No real-time device monitoring</td>
                <td>10,000+ devices monitored in real time</td>
              </tr>
              <tr>
                <td>Features took 3 to 4 times longer than competitors</td>
                <td>60% faster feature delivery</td>
              </tr>
              <tr>
                <td>Support tickets rising</td>
                <td>85% of support tickets auto-resolved</td>
              </tr>
              <tr>
                <td>Risk of losing large enterprise contracts</td>
                <td>Zero downtime during the migration, 3 new Fortune 500 clients onboarded</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <Link href="/case-studies/enterprise-portal-modernization">Read the full enterprise portal modernization case study</Link>.
        </p>
      </ContentSection>
    </>
  );
}
