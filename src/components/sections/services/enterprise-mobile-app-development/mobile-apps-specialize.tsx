function WorkforceIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IoTCompanionIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" strokeLinecap="round" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function CustomerAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <path d="M10 18h4" strokeLinecap="round" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function B2BPlatformIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      <path d="M3 21h18" strokeLinecap="round" />
      <path d="M5 21V8l7-4 7 4v13" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 21v-6h6v6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 10h.01M15 10h.01M12 10h.01M9 14h.01M15 14h.01M12 14h.01" strokeLinecap="round" />
    </svg>
  );
}

const categories = [
  {
    title: "Enterprise Mobile Apps",
    description:
      "Internal tools and field applications that connect your workforce to backend systems.",
    iconAlt: "Enterprise workforce mobile app icon",
    Icon: WorkforceIcon,
    items: [
      "Field service apps",
      "Inventory management",
      "Employee portals",
      "Approval workflows",
      "Offline-first capabilities",
    ],
  },
  {
    title: "IoT Companion Apps",
    description:
      "Mobile apps that pair with hardware devices for setup, control, and monitoring.",
    iconAlt: "IoT hardware companion app icon",
    Icon: IoTCompanionIcon,
    items: [
      "Device setup/pairing",
      "Bluetooth/WiFi configuration",
      "Real-time monitoring",
      "Push notifications",
      "Remote control",
    ],
  },
  {
    title: "Customer-Facing Apps",
    description:
      "Apps that extend your service to customers’ pockets and enhance their experience.",
    iconAlt: "Customer service mobile app icon",
    Icon: CustomerAppIcon,
    items: [
      "Service booking",
      "Order tracking",
      "Account management",
      "Support/ticketing",
      "Loyalty programs",
    ],
  },
  {
    title: "B2B Mobile Platforms",
    description:
      "Multi-tenant mobile applications purpose-built for business clients and partners.",
    iconAlt: "B2B multi-tenant mobile platform icon",
    Icon: B2BPlatformIcon,
    items: [
      "Partner portals",
      "Vendor management",
      "B2B ordering",
      "Analytics dashboards",
      "Role-based access",
    ],
  },
];

export default function MobileAppsWeSpecializeIn() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 bg-white">
      <div className="max-w-[1300px] mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-[var(--color-deepSpace)] text-center">
          Mobile Applications We Specialize In
        </h2>
        <p className="mt-3 text-sm md:text-base text-[var(--color-neutralGray)] text-center max-w-2xl mx-auto">
          Internal business apps and field software that connect your workforce to
          backend systems.
        </p>
        <div
          className="w-16 h-0.5 mx-auto mt-4 mb-10 md:mb-12"
          style={{ backgroundColor: "var(--color-electricBlue-solid)" }}
          aria-hidden
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {categories.map((category) => (
            <article
              key={category.title}
              className="rounded-[28px] bg-white border border-gray-100 shadow-[0_18px_60px_rgba(15,23,42,0.08)] px-6 py-8 md:px-8 md:py-10"
            >
              <div
                className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--color-electricBlue)]/10 text-[var(--color-electricBlue)]"
                role="img"
                aria-label={category.iconAlt}
              >
                <category.Icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm md:text-[15px] font-medium uppercase text-[var(--color-deepSpace)] mb-3">
                {category.title}
              </h3>
              <p className="text-sm md:text-[15px] text-[var(--color-neutralGray)] mb-4 leading-relaxed">
                {category.description}
              </p>
              <ul className="space-y-1.5 text-sm md:text-[15px] text-[var(--color-neutralGray)]">
                {category.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-[var(--color-electricBlue-solid)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
