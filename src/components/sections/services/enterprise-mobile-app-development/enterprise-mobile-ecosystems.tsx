const ecosystemItems = [
  "Seamless integration with ERP, CRM, and legacy backend systems",
  "Unified user experience across iOS, Android, and web portals",
  "Automated field and office workflows for higher productivity",
  "Real-time data visibility for faster executive decisions",
];

export default function EnterpriseMobileEcosystems() {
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
          Enterprise Application Development for Mobile Ecosystems
        </h2>
        <p className="max-w-3xl mx-auto text-sm md:text-[15px] text-slate-600 leading-relaxed mb-10">
          We build custom mobile solutions that connect deeply with your core
          business infrastructure—syncing seamlessly with backend databases, APIs,
          ERP, and CRM platforms so your teams work from a single source of truth.
        </p>

        <div className="max-w-3xl mx-auto w-full text-left">
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm md:text-[15px] text-slate-700 mb-0 list-none p-0 m-0">
            {ecosystemItems.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-[7px] h-[6px] w-[6px] rounded-full bg-sky-400 shrink-0" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
