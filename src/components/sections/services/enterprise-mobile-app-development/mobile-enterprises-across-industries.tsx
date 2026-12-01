const industryItems = [
  {
    title: "Logistics & Supply Chain",
    description:
      "Real-time fleet tracking, driver dispatch, and offline proof-of-delivery apps",
  },
  {
    title: "Healthcare & MedTech",
    description:
      "HIPAA-compliant patient portals, telehealth, and connected medical device apps",
  },
  {
    title: "Manufacturing & IoT",
    description:
      "Smart equipment monitoring, warehouse inventory, and floor inspection software",
  },
  {
    title: "Finance & Retail",
    description:
      "Secure mobile banking workflows, B2B ordering, and customer loyalty platforms",
  },
];

export default function MobileEnterprisesAcrossIndustries() {
  return (
    <section
      className="py-16 md:py-24"
      style={{
        backgroundImage: "url('/assets/images/background-url.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-[var(--color-deepSpace)] mb-4">
          Mobile App Development for Enterprises Across Industries
        </h2>
        <p className="max-w-3xl mx-auto text-sm md:text-[15px] text-slate-600 leading-relaxed mb-10">
          We build industry-specific iOS and Android solutions tailored to strict
          compliance, operational, and security requirements:
        </p>

        <div className="max-w-4xl mx-auto w-full text-left">
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 list-none p-0 m-0">
            {industryItems.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-slate-200/80 bg-white/70 px-5 py-4 shadow-[0_8px_30px_rgba(15,23,42,0.04)]"
              >
                <p className="text-[13px] md:text-[14px] font-medium uppercase tracking-wide text-[var(--color-deepSpace)] mb-1.5">
                  {item.title}
                </p>
                <p className="text-sm md:text-[15px] text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
