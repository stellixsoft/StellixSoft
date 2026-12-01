function OfflineSyncIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      <path d="M17.5 19a4.5 4.5 0 0 0 .5-9 7 7 0 0 0-13.6 1.7A4 4 0 0 0 6 19h11.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 12v5M12 17l-2-2M12 17l2-2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function RealTimeBellIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 21a2 2 0 0 0 4 0" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SecureAuthIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      <path d="M12 3l8 4v5c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V7l8-4z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 11v4" strokeLinecap="round" />
      <circle cx="12" cy="9.5" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function BackendApiIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      <rect x="3" y="4" width="18" height="6" rx="1.5" />
      <rect x="3" y="14" width="18" height="6" rx="1.5" />
      <path d="M7 7h.01M7 17h.01M12 10v4" strokeLinecap="round" />
    </svg>
  );
}

function HardwareChipIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      <rect x="7" y="7" width="10" height="10" rx="1.5" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3" strokeLinecap="round" />
    </svg>
  );
}

function AnalyticsChartIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className} aria-hidden>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const capabilities = [
  {
    title: "Offline-First Architecture",
    description:
      "Apps that work without connectivity. Sync when back online. Essential for field teams and areas with poor signal.",
    iconAlt: "Offline-first sync capability icon",
    Icon: OfflineSyncIcon,
  },
  {
    title: "Real-Time Features",
    description:
      "Push notifications, live tracking, instant messaging. Keep users engaged and informed in real-time.",
    iconAlt: "Real-time push notifications icon",
    Icon: RealTimeBellIcon,
  },
  {
    title: "Secure Authentication",
    description:
      "Biometric login, SSO integration, role-based access. Enterprise-grade security for sensitive data.",
    iconAlt: "Biometric and SSO security icon",
    Icon: SecureAuthIcon,
  },
  {
    title: "Backend Integration",
    description:
      "REST APIs, GraphQL, real-time sync. We connect your mobile app to any backend system.",
    iconAlt: "REST and GraphQL API integration icon",
    Icon: BackendApiIcon,
  },
  {
    title: "Hardware Integration",
    description:
      "Bluetooth, NFC, cameras, sensors. Apps that communicate with physical devices and IoT equipment.",
    iconAlt: "Bluetooth and IoT hardware integration icon",
    Icon: HardwareChipIcon,
  },
  {
    title: "Analytics & Tracking",
    description:
      "User behavior analytics, crash reporting, performance monitoring. Data to improve your app.",
    iconAlt: "App analytics and crash reporting icon",
    Icon: AnalyticsChartIcon,
  },
];

export default function MobileDevelopmentCapabilities() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 bg-[#f5f7fb]">
      <div className="max-w-[1300px] mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-light text-[var(--color-deepSpace)] text-center">
          Mobile Development Capabilities
        </h2>
        <div
          className="w-16 h-0.5 mx-auto mt-4 mb-10 md:mb-12"
          style={{ backgroundColor: "var(--color-electricBlue-solid)" }}
          aria-hidden
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {capabilities.map((capability) => (
            <article key={capability.title} className="flex items-start gap-4">
              <div
                className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-electricBlue)]/8 text-[var(--color-electricBlue)]"
                role="img"
                aria-label={capability.iconAlt}
              >
                <capability.Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm md:text-[15px] font-medium uppercase text-[var(--color-deepSpace)] mb-2">
                  {capability.title}
                </h3>
                <p className="text-sm md:text-[15px] text-[var(--color-neutralGray)] leading-relaxed">
                  {capability.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
