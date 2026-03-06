import { useState } from "react";

// ─── SVG Icons ────────────────────────────────────────────────────────────────

function ShieldIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
    </svg>
  );
}

function ShieldCheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  );
}

function DollarShieldIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <line x1="12" y1="8" x2="12" y2="16" />
      <path d="M14.5 10a2.5 2.5 0 0 0-5 0c0 1.38 1.12 2.5 2.5 2.5s2.5 1.12 2.5 2.5a2.5 2.5 0 0 1-5 0" />
    </svg>
  );
}

function StarIcon({
  className = "",
  filled = false,
}: { className?: string; filled?: boolean }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function WaterDropIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 7.42 2 13a10 10 0 0 0 20 0c0-5.58-4.48-11-10-11zm0 18a8 8 0 0 1-8-8c0-4.48 3.58-9 8-9s8 4.52 8 9a8 8 0 0 1-8 8z" />
      <path d="M12 5.5C9.24 5.5 7 9.01 7 13h10c0-3.99-2.24-7.5-5-7.5z" />
    </svg>
  );
}

function FlameIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
    </svg>
  );
}

function StormIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z" />
      <polyline points="11 16 9 20 13 20 11 24" />
    </svg>
  );
}

function BugIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="8" y="6" width="8" height="14" rx="4" />
      <path d="M19 7l-3 2" />
      <path d="M5 7l3 2" />
      <path d="M19 12h-2" />
      <path d="M7 12H5" />
      <path d="M19 17l-3-2" />
      <path d="M5 17l3-2" />
      <path d="M10 6V4a2 2 0 0 1 4 0v2" />
    </svg>
  );
}

function BuildingIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
      <path d="M9 22V12h6v10" />
      <path d="M8 7h.01" />
      <path d="M16 7h.01" />
      <path d="M8 11h.01" />
      <path d="M16 11h.01" />
    </svg>
  );
}

function HouseIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function ClipboardIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      <path d="M9 14l2 2 4-4" />
    </svg>
  );
}

function SearchClipboardIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
      <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
      <circle cx="11" cy="14" r="3" />
      <path d="m13.5 16.5 1.5 1.5" />
    </svg>
  );
}

function UmbrellaIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M23 12a11.05 11.05 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7" />
    </svg>
  );
}

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.4 19.79 19.79 0 0 1 1.62 4.8 2 2 0 0 1 3.62 2.6h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10.1a16 16 0 0 0 6 6l.94-.94a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function ChevronRightIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

function QuoteIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 0 1-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
    </svg>
  );
}

function MenuIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function XIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home", id: "nav.home.link", active: true },
    {
      label: "Services",
      href: "#services",
      id: "nav.services.link",
      active: false,
    },
    {
      label: "How It Works",
      href: "#how-it-works",
      id: "nav.how_it_works.link",
      active: false,
    },
    {
      label: "About Us",
      href: "#about",
      id: "nav.about_us.link",
      active: false,
    },
    {
      label: "Contact",
      href: "#contact",
      id: "nav.contact.link",
      active: false,
    },
  ];

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{ backgroundColor: "#0f1923" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="relative w-9 h-9 lg:w-11 lg:h-11">
              <ShieldIcon className="w-full h-full text-green-500" />
            </div>
            <div className="flex flex-col leading-tight">
              <div className="flex items-baseline gap-1">
                <span className="text-white font-bold text-lg lg:text-xl font-display tracking-tight">
                  1800
                </span>
                <span className="text-green-500 font-bold text-lg lg:text-xl font-display tracking-wide">
                  ADJUSTERS
                </span>
              </div>
              <span className="text-gray-400 text-[10px] lg:text-xs tracking-widest uppercase font-sans">
                Public Adjusters
              </span>
            </div>
          </div>

          {/* Center Nav — Desktop */}
          <nav
            className="hidden lg:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                data-ocid={link.id}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                  link.active ? "text-white" : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
                {link.active && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-green-500 rounded-full" />
                )}
              </a>
            ))}
          </nav>

          {/* Right CTA — Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-gray-400">Call Now:</span>
              <a
                href="tel:18001234567"
                className="text-white font-bold hover:text-green-400 transition-colors"
              >
                (1-800-123-4567)
              </a>
            </div>
            <a
              href="#contact"
              data-ocid="nav.free_claim_audit.button"
              className="bg-green-500 hover:bg-green-400 text-white text-sm font-bold px-4 py-2 rounded-full transition-colors duration-150 whitespace-nowrap"
            >
              Free Claim Audit
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden text-gray-300 hover:text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <XIcon className="w-6 h-6" />
            ) : (
              <MenuIcon className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-700 py-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                data-ocid={link.id}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  link.active
                    ? "text-white bg-gray-800"
                    : "text-gray-400 hover:text-white hover:bg-gray-800"
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 px-4 border-t border-gray-700 flex flex-col gap-3">
              <a
                href="tel:18001234567"
                className="text-white font-bold text-sm"
              >
                Call: (1-800-123-4567)
              </a>
              <a
                href="#contact"
                data-ocid="nav.free_claim_audit.button"
                className="inline-flex justify-center bg-green-500 text-white text-sm font-bold px-5 py-2.5 rounded-full"
              >
                Free Claim Audit
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

// ─── Hero Section ─────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[600px] lg:min-h-[680px] flex items-center overflow-hidden"
      style={{ backgroundColor: "#0c141d" }}
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent lg:to-transparent z-0" />

      {/* Hero image — right side desktop, full bg mobile */}
      <div className="absolute inset-0 lg:left-1/2">
        <img
          src="/assets/generated/hero-house-damage.dim_900x600.jpg"
          alt="Damaged house requiring insurance claim"
          className="w-full h-full object-cover opacity-60 lg:opacity-80"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c141d] via-[#0c141d]/50 to-transparent lg:via-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-24">
        <div className="max-w-xl lg:max-w-2xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold leading-tight text-white mb-2">
            Get the Maximum Settlement
          </h1>
          <div className="flex items-center gap-4 mb-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-green-500 leading-tight">
              You Deserve
            </h1>
            <div className="h-1 w-12 bg-green-500 rounded-full flex-shrink-0 hidden sm:block" />
          </div>

          <p className="text-gray-300 text-base lg:text-lg mb-6 leading-relaxed max-w-md">
            We Fight Insurance Companies to Recover More for Your Property
            Damage Claim
          </p>

          <div className="w-16 h-px bg-gray-600 mb-8" />

          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <a
              href="#contact"
              data-ocid="hero.start_audit.button"
              className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-6 py-3 rounded-lg transition-colors duration-150 text-sm lg:text-base"
            >
              Start Your Free Claim Audit
            </a>
            <a
              href="#how-it-works"
              data-ocid="hero.how_it_works.button"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white text-white font-bold px-6 py-3 rounded-lg transition-all duration-150 text-sm lg:text-base backdrop-blur-sm"
            >
              How It Works
            </a>
          </div>

          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <CheckIcon className="w-4 h-4 text-green-500 flex-shrink-0" />
            <span>No Upfront Cost • You Only Pay If We Recover More</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Stats Bar ────────────────────────────────────────────────────────────────

function StatsBar() {
  return (
    <section className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-gray-200 divide-y lg:divide-y-0">
          {/* Stat 1 */}
          <div className="flex items-center gap-4 px-4 py-6 sm:px-8 sm:py-8">
            <div className="flex-shrink-0 w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <ShieldIcon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="font-bold text-gray-900 font-display text-sm leading-tight">
                Licensed Public
              </p>
              <p className="text-gray-500 text-xs mt-0.5">Adjusters</p>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="flex items-center gap-4 px-4 py-6 sm:px-8 sm:py-8">
            <div className="flex-shrink-0 w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <ShieldCheckIcon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="font-bold text-gray-900 font-display text-xl leading-tight">
                20+
              </p>
              <p className="text-gray-500 text-xs mt-0.5">Years Experience</p>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="flex items-center gap-4 px-4 py-6 sm:px-8 sm:py-8">
            <div className="flex-shrink-0 w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <DollarShieldIcon className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="font-bold text-gray-900 font-display text-xl leading-tight">
                $100M+
              </p>
              <p className="text-gray-500 text-xs mt-0.5">
                Recovered for Clients
              </p>
            </div>
          </div>

          {/* Stat 4 */}
          <div className="flex items-center gap-4 px-4 py-6 sm:px-8 sm:py-8">
            <div className="flex-shrink-0 w-12 h-12 bg-yellow-50 rounded-xl flex items-center justify-center">
              <StarIcon className="w-6 h-6 text-yellow-500" filled />
            </div>
            <div>
              <div className="flex items-center gap-1 mb-0.5">
                <p className="font-bold text-gray-900 font-display text-xl leading-tight">
                  5-Star
                </p>
              </div>
              <div className="flex items-center gap-0.5">
                {["s1", "s2", "s3"].map((k) => (
                  <StarIcon
                    key={k}
                    className="w-3 h-3 text-yellow-400"
                    filled
                  />
                ))}
                <span className="text-gray-500 text-xs ml-1">Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Services Section ─────────────────────────────────────────────────────────

const services = [
  {
    id: "water",
    icon: <WaterDropIcon className="w-7 h-7 text-blue-500" />,
    bg: "bg-blue-50",
    title: "Water Damage",
    sub: "Leaks, Flooding, Pipes",
  },
  {
    id: "fire",
    icon: <FlameIcon className="w-7 h-7 text-orange-500" />,
    bg: "bg-orange-50",
    title: "Fire & Smoke",
    sub: "Home & Business",
  },
  {
    id: "storm",
    icon: <StormIcon className="w-7 h-7 text-green-600" />,
    bg: "bg-green-50",
    title: "Storm & Hurricane",
    sub: "Wind, Roof, Trees",
  },
  {
    id: "mold",
    icon: <BugIcon className="w-7 h-7 text-green-600" />,
    bg: "bg-green-50",
    title: "Mold Damage",
    sub: "Inspection & Removal",
  },
  {
    id: "commercial",
    icon: <BuildingIcon className="w-7 h-7 text-green-700" />,
    bg: "bg-green-50",
    title: "Commercial Claims",
    sub: "Businesses & Property",
  },
  {
    id: "other",
    icon: <HouseIcon className="w-7 h-7 text-green-600" />,
    bg: "bg-green-50",
    title: "Other Damage",
    sub: "Vandalism, Collapse & More",
  },
];

function ServicesSection() {
  return (
    <section
      id="services"
      className="py-16 lg:py-24"
      style={{ backgroundColor: "#f3f4f6" }}
      data-ocid="services.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-900 mb-3">
            Our Services
          </h2>
          <p className="text-gray-500 text-base lg:text-lg max-w-xl mx-auto">
            We Handle All Types of Property Damage Claims
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-xl p-5 flex items-center gap-4 border border-gray-100 hover:shadow-md transition-shadow duration-200 relative overflow-hidden group"
              style={{ borderBottom: "3px solid #22c55e" }}
            >
              <div
                className={`flex-shrink-0 w-12 h-12 ${service.bg} rounded-xl flex items-center justify-center`}
              >
                {service.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-gray-900 text-base leading-tight">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm mt-0.5">{service.sub}</p>
              </div>
              <ChevronRightIcon className="w-5 h-5 text-gray-300 group-hover:text-green-500 transition-colors ml-auto flex-shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── How It Works Section ─────────────────────────────────────────────────────

const steps = [
  {
    id: "review",
    icon: <ClipboardIcon className="w-8 h-8 text-green-600" />,
    num: "1",
    title: "Free Claim Review",
    sub: "Fast, No Obligation",
  },
  {
    id: "inspect",
    icon: <SearchClipboardIcon className="w-8 h-8 text-green-600" />,
    num: "2",
    title: "We Inspect & Document",
    sub: "Maximize Your Claim",
  },
  {
    id: "negotiate",
    icon: <UmbrellaIcon className="w-8 h-8 text-green-600" />,
    num: "3",
    title: "We Negotiate & Get Paid",
    sub: "Highest Settlement",
  },
];

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading with dashes */}
        <div className="flex items-center justify-center gap-4 mb-14">
          <div className="flex-1 max-w-[120px] h-px border-t-2 border-dashed border-gray-300" />
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-900 whitespace-nowrap">
            How It Works
          </h2>
          <div className="flex-1 max-w-[120px] h-px border-t-2 border-dashed border-gray-300" />
        </div>

        {/* Steps */}
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-4">
          {steps.map((step, stepIndex) => (
            <div
              key={step.id}
              className="flex lg:flex-1 flex-col lg:flex-row items-center gap-4 lg:gap-4 w-full"
            >
              <div className="flex-1 w-full">
                <div className="flex flex-col items-center text-center bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 p-8 relative">
                  {/* Step badge */}
                  <div className="relative mb-4">
                    <div className="w-20 h-20 rounded-full border-2 border-green-500 flex items-center justify-center bg-green-50">
                      {step.icon}
                    </div>
                    <div className="absolute -top-1 -right-1 w-7 h-7 bg-green-500 rounded-full flex items-center justify-center text-white text-xs font-bold font-display">
                      {step.num}
                    </div>
                  </div>
                  <h3 className="font-display font-bold text-gray-900 text-lg leading-tight mb-1">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{step.sub}</p>
                </div>
              </div>

              {/* Arrow between steps */}
              {stepIndex < steps.length - 1 && (
                <div className="flex-shrink-0 rotate-90 lg:rotate-0">
                  <ChevronRightIcon className="w-8 h-8 text-green-400" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Why Choose Us Section ────────────────────────────────────────────────────

const whyPoints = [
  {
    id: "point-you",
    text: (
      <>
        We Work For <strong>You</strong>, Not the Insurance
      </>
    ),
  },
  {
    id: "point-settlements",
    text: (
      <>
        Get <strong>2-3x Higher Settlements</strong>
      </>
    ),
  },
  {
    id: "point-cost",
    text: (
      <>
        No Upfront Cost – <strong>You Win, We Win</strong>
      </>
    ),
  },
  {
    id: "point-everything",
    text: (
      <>
        We Handle <strong>Everything</strong>, Stress-Free
      </>
    ),
  },
];

function WhyChooseUsSection() {
  return (
    <section
      id="about"
      className="py-16 lg:py-24 bg-white border-t border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-900 mb-8">
              Why Choose Us
            </h2>
            <ul className="space-y-5">
              {whyPoints.map((point) => (
                <li key={point.id} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-7 h-7 bg-green-500 rounded-full flex items-center justify-center mt-0.5">
                    <CheckIcon className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-gray-700 text-base lg:text-lg leading-relaxed [&_strong]:text-gray-900 [&_strong]:font-bold">
                    {point.text}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-green-500 hover:bg-green-400 text-white font-bold px-6 py-3 rounded-lg transition-colors text-sm lg:text-base"
              >
                Get Your Free Audit
              </a>
              <a
                href="tel:18001234567"
                className="inline-flex items-center justify-center gap-2 border-2 border-gray-200 hover:border-gray-400 text-gray-700 font-bold px-6 py-3 rounded-lg transition-colors text-sm lg:text-base"
              >
                <PhoneIcon className="w-4 h-4" />
                Call Us Now
              </a>
            </div>
          </div>

          {/* Right: Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/assets/generated/family-signing-documents.dim_700x480.jpg"
                alt="Family reviewing insurance documents with adjuster"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              {/* Overlay badge */}
              <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg flex items-center gap-3">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <DollarShieldIcon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-display font-bold text-gray-900 text-sm leading-tight">
                    $100M+ Recovered
                  </p>
                  <p className="text-gray-500 text-xs">
                    for our clients nationwide
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Testimonials Section ─────────────────────────────────────────────────────

const testimonials = [
  {
    id: "mark",
    quote: (
      <>
        1800 Adjusters got me{" "}
        <span className="bg-green-500/20 text-green-400 font-bold px-1 rounded">
          $45,000
        </span>{" "}
        more than the insurance offer. I couldn&apos;t believe the difference
        they made.
      </>
    ),
    name: "Mark S.",
    location: "Florida",
    stars: 5,
  },
  {
    id: "laura",
    quote:
      "Fast, professional, and they handled everything. I didn't have to stress at all during the whole claims process.",
    name: "Laura T.",
    location: "Miami, FL",
    stars: 5,
  },
  {
    id: "james",
    quote:
      "Best decision I made after my storm damage. They recovered nearly triple what the insurance initially offered.",
    name: "James R.",
    location: "Orlando, FL",
    stars: 5,
  },
];

function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-24" style={{ backgroundColor: "#0f1923" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex items-center justify-center gap-5 mb-12">
          <div className="flex-1 max-w-[80px] h-0.5 bg-green-500 rounded-full" />
          <h2 className="text-3xl lg:text-4xl font-display font-bold text-white text-center">
            What Our Clients Say
          </h2>
          <div className="flex-1 max-w-[80px] h-0.5 bg-green-500 rounded-full" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="rounded-2xl p-6 lg:p-8 flex flex-col relative group hover:scale-[1.02] transition-transform duration-200"
              style={{ backgroundColor: "#1a2535" }}
            >
              {/* Quote icon */}
              <QuoteIcon className="w-8 h-8 text-green-500/40 mb-4" />

              {/* Stars */}
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.stars }, (_, si) => `star-${si}`).map(
                  (sk) => (
                    <StarIcon
                      key={sk}
                      className="w-4 h-4 text-yellow-400"
                      filled
                    />
                  ),
                )}
              </div>

              {/* Text */}
              <p className="text-gray-300 text-sm lg:text-base leading-relaxed mb-6 flex-1">
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-bold text-green-400 font-display text-base">
                    {t.name}
                  </p>
                  <p className="text-gray-500 text-xs mt-0.5">{t.location}</p>
                </div>
                <div className="w-8 h-8 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/30 group-hover:bg-green-500/20 transition-colors">
                  <ChevronRightIcon className="w-4 h-4 text-green-500" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact CTA ──────────────────────────────────────────────────────────────

function ContactSection() {
  return (
    <section id="contact" className="py-16 lg:py-20 bg-green-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-4">
          Ready to Maximize Your Settlement?
        </h2>
        <p className="text-green-100 text-base lg:text-lg mb-8 max-w-2xl mx-auto">
          Get a free, no-obligation claim review today. Our licensed public
          adjusters will fight to get you every dollar you deserve.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:18001234567"
            className="inline-flex items-center justify-center gap-3 bg-white text-green-700 hover:bg-gray-50 font-bold px-8 py-4 rounded-xl text-base transition-colors shadow-lg"
          >
            <PhoneIcon className="w-5 h-5" />
            Call (1-800-123-4567)
          </a>
          <a
            href="#home"
            className="inline-flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold px-8 py-4 rounded-xl text-base transition-colors"
          >
            Start Free Claim Audit
          </a>
        </div>
        <p className="text-green-200 text-sm mt-6 flex items-center justify-center gap-2">
          <CheckIcon className="w-4 h-4" />
          No fees unless we recover more for you
        </p>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const year = new Date().getFullYear();

  const serviceLinks = [
    "Water Damage",
    "Fire & Smoke",
    "Storm & Hurricane",
    "Mold Damage",
    "Commercial",
  ];

  const quickLinks = [
    { label: "About Us", href: "#about" },
    { label: "Contact", href: "#contact" },
    { label: "FAQ", href: "#faq" },
    { label: "Blog", href: "#blog" },
  ];

  return (
    <footer
      className="border-t-2 border-green-500"
      style={{ backgroundColor: "#0f1923" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Logo + Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <ShieldIcon className="w-9 h-9 text-green-500" />
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="text-white font-bold text-lg font-display">
                    1800
                  </span>
                  <span className="text-green-500 font-bold text-lg font-display">
                    ADJUSTERS
                  </span>
                </div>
                <span className="text-gray-500 text-[10px] tracking-widest uppercase">
                  Public Adjusters
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Licensed public adjusters fighting for your maximum insurance
              settlement.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-2">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-150"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-green-400 text-sm transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA Box */}
          <div>
            <a
              href="tel:18001234567"
              data-ocid="footer.call.button"
              className="block bg-green-500 hover:bg-green-400 text-white font-bold text-center rounded-xl px-6 py-5 transition-colors duration-150 mb-3 group"
            >
              <PhoneIcon className="w-6 h-6 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <div className="text-lg font-display">Call (1-800-123-4567)</div>
            </a>
            <p className="text-gray-500 text-xs text-center flex items-center justify-center gap-1.5">
              <CheckIcon className="w-3 h-3 text-green-500" />
              No Fees Unless We Recover More
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {year} 1800 Adjusters. All rights reserved.</p>
          <p>
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-500 hover:text-green-400 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <StatsBar />
        <ServicesSection />
        <HowItWorksSection />
        <WhyChooseUsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
