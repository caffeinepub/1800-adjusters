import { useState } from "react";

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "success">("idle");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormStatus("success");
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  }
  const year = new Date().getFullYear();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        fontFamily: "sans-serif",
      }}
    >
      {/* ── TOP BAR ── */}
      <div
        style={{
          backgroundColor: "#1a2535",
          textAlign: "center",
          padding: "6px 1rem",
          fontSize: 13,
          color: "#d1d5db",
        }}
      >
        <a
          href="tel:+18002358783"
          style={{ color: "#22c55e", fontWeight: 700, textDecoration: "none" }}
        >
          Call Now 1-800-235-8783
        </a>
      </div>

      {/* ── NAVBAR ── */}
      <header
        style={{
          backgroundColor: "#0f1923",
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 64,
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <img
              src="/assets/uploads/IMG_5502-1.jpeg"
              alt="1800 Adjusters"
              style={{ height: 56, width: "auto", objectFit: "contain" }}
            />
          </div>

          {/* Desktop nav */}
          <nav style={{ display: "flex", gap: 8 }} className="desktop-nav">
            {[
              ["Services", "#services"],
              ["Claim Types", "#claim-types"],
              ["About Us", "#about"],
              ["Why Hire Us", "#why-hire"],
              ["Contact Us", "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                style={{
                  color: "#d1d5db",
                  textDecoration: "none",
                  padding: "6px 12px",
                  fontSize: 14,
                  fontWeight: 500,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#d1d5db";
                }}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div
            style={{ display: "flex", alignItems: "center", gap: 16 }}
            className="desktop-nav"
          >
            <span style={{ color: "#9ca3af", fontSize: 13 }}>
              <a
                href="tel:+17187584889"
                style={{
                  color: "#fff",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                NYC (718) 758-4889
              </a>
            </span>
            <a
              href="#contact"
              data-ocid="nav.free_claim_audit.button"
              style={{
                background: "#22c55e",
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                padding: "8px 18px",
                borderRadius: 999,
                textDecoration: "none",
              }}
            >
              Get Free Assessment
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#d1d5db",
              padding: 8,
            }}
            className="mobile-nav"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            style={{
              borderTop: "1px solid #374151",
              padding: "1rem 1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            {[
              ["Services", "#services"],
              ["Claim Types", "#claim-types"],
              ["About Us", "#about"],
              ["Why Hire Us", "#why-hire"],
              ["Contact Us", "#contact"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                style={{
                  color: "#d1d5db",
                  textDecoration: "none",
                  padding: "8px 12px",
                  fontSize: 14,
                  borderRadius: 6,
                }}
              >
                {label}
              </a>
            ))}
            <a
              href="tel:+18002358783"
              style={{
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                textDecoration: "none",
                padding: "8px 12px",
              }}
            >
              Call: 1-800-235-8783
            </a>
            <a
              href="tel:+17187584889"
              style={{
                color: "#22c55e",
                fontWeight: 700,
                fontSize: 14,
                textDecoration: "none",
                padding: "8px 12px",
              }}
            >
              NYC: (718) 758-4889
            </a>
            <a
              href="#contact"
              data-ocid="nav.free_claim_audit.button"
              style={{
                background: "#22c55e",
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                padding: "10px 18px",
                borderRadius: 999,
                textDecoration: "none",
                textAlign: "center",
              }}
            >
              Get Free Assessment
            </a>
          </div>
        )}
      </header>

      <main style={{ flex: 1 }}>
        {/* ── HERO ── */}
        <section
          id="home"
          style={{
            position: "relative",
            minHeight: 620,
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          {/* Background image */}
          <img
            src="/assets/generated/hero-bg-adjuster.dim_1920x1080.jpg"
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
              zIndex: 0,
            }}
          />
          {/* Dark overlay — heavier on the left so text pops */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.55) 55%, rgba(0,0,0,0.25) 100%)",
              zIndex: 1,
            }}
          />

          {/* Content */}
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              padding: "5rem 1.5rem",
              width: "100%",
              position: "relative",
              zIndex: 2,
            }}
          >
            {/* Left-aligned copy — max ~50% width */}
            <div style={{ maxWidth: 580 }}>
              <h1
                style={{
                  color: "#fff",
                  fontSize: "clamp(2.2rem, 4.5vw, 3.5rem)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  margin: "0 0 20px",
                  textShadow: "0 2px 8px rgba(0,0,0,0.5)",
                }}
              >
                Get The Most From Your{" "}
                <span style={{ color: "#22c55e" }}>Insurance Claim</span>
              </h1>
              <p
                style={{
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 18,
                  margin: "0 0 6px",
                  textShadow: "0 1px 4px rgba(0,0,0,0.6)",
                }}
              >
                Don't face the insurance company alone.
              </p>
              <p
                style={{
                  color: "#e5e7eb",
                  fontSize: 17,
                  lineHeight: 1.6,
                  marginBottom: 28,
                  textShadow: "0 1px 4px rgba(0,0,0,0.6)",
                }}
              >
                We negotiate to maximize your payout.
              </p>

              {/* Checkmark bullets */}
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "0 0 32px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                {[
                  "No upfront fees",
                  "We work for YOU, not the insurance company",
                  "Thousands of successful claims",
                ].map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      color: "#fff",
                      fontSize: 16,
                      textShadow: "0 1px 4px rgba(0,0,0,0.6)",
                    }}
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M20 6L9 17l-5-5"
                        stroke="#22c55e"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <a
                  href="#contact"
                  data-ocid="hero.start_audit.button"
                  style={{
                    display: "inline-block",
                    background: "#22c55e",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 16,
                    padding: "15px 30px",
                    borderRadius: 8,
                    textDecoration: "none",
                    boxShadow: "0 4px 14px rgba(34,197,94,0.4)",
                  }}
                >
                  Start Your Free Claim Audit
                </a>
                <a
                  href="#how-it-works"
                  data-ocid="hero.how_it_works.button"
                  style={{
                    display: "inline-block",
                    background: "transparent",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 16,
                    padding: "15px 30px",
                    borderRadius: 8,
                    textDecoration: "none",
                    border: "2px solid rgba(255,255,255,0.7)",
                    backdropFilter: "blur(4px)",
                  }}
                >
                  How Our Process Works
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHY CHOOSE US ── */}
        <section
          id="why-hire"
          style={{ background: "#fff", padding: "5rem 1.5rem" }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "4rem",
              alignItems: "center",
            }}
            className="why-choose-grid"
          >
            {/* Left: photo */}
            <div style={{ lineHeight: 0 }}>
              <img
                src="/assets/generated/why-choose-adjuster.dim_600x700.jpg"
                alt="Public adjuster inspecting fire damage"
                style={{
                  width: "100%",
                  maxWidth: 520,
                  height: 540,
                  objectFit: "cover",
                  objectPosition: "center top",
                  borderRadius: 4,
                  display: "block",
                }}
              />
            </div>

            {/* Right: copy */}
            <div>
              <h2
                style={{
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  fontWeight: 800,
                  color: "#1a2535",
                  marginBottom: 16,
                  lineHeight: 1.2,
                }}
              >
                Why Choose 1800 Adjusters?
              </h2>
              <p
                style={{
                  color: "#6b7280",
                  fontSize: 16,
                  lineHeight: 1.7,
                  marginBottom: 36,
                }}
              >
                We've helped thousands of property owners recover millions more
                than initial insurance offers.
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                {[
                  {
                    bold: "New York Public Adjuster",
                    rest: " network of experienced licensed, bonded experts",
                  },
                  {
                    bold: "We work exclusively for YOU, not insurance companies",
                    rest: "",
                  },
                  {
                    bold: "No upfront fees",
                    rest: " – we only get paid when you do",
                  },
                  {
                    bold: "Free consultation",
                    rest: " for claims of any size: Residential or Commercial",
                  },
                  {
                    bold: "Average 300-400%",
                    rest: " increase in payouts for our clients",
                  },
                ].map((item) => (
                  <div
                    key={item.bold}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 28,
                        height: 28,
                        background: "#22c55e",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: 1,
                      }}
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#fff"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <p
                      style={{
                        color: "#374151",
                        fontSize: 16,
                        lineHeight: 1.5,
                        margin: 0,
                      }}
                    >
                      <strong style={{ color: "#1a2535", fontWeight: 700 }}>
                        {item.bold}
                      </strong>
                      {item.rest}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FEATURE CARDS ── */}
        <section
          style={{
            background: "#f9fafb",
            padding: "4rem 1.5rem",
            borderTop: "1px solid #e5e7eb",
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: 32,
            }}
            className="feature-cards-grid"
          >
            {[
              {
                icon: (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7L12 2z"
                      stroke="#22c55e"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="none"
                    />
                  </svg>
                ),
                title: "Licensed and Insured",
                desc: "Our team of certified public adjusters is fully licensed and bonded in New York, giving you complete peace of mind throughout your claim process.",
                href: "#about",
                ocid: "feature.licensed.button",
              },
              {
                icon: (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 18v-6a9 9 0 0118 0v6"
                      stroke="#22c55e"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M21 19a2 2 0 01-2 2h-1a2 2 0 01-2-2v-3a2 2 0 012-2h3v3zM3 19a2 2 0 002 2h1a2 2 0 002-2v-3a2 2 0 00-2-2H3v3z"
                      stroke="#22c55e"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ),
                title: "24x7 Support When You Need It",
                desc: "Disasters don't keep business hours. Our adjusters are available around the clock to answer questions and guide you through every step of your claim.",
                href: "#contact",
                ocid: "feature.support.button",
              },
              {
                icon: (
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                      stroke="#22c55e"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 8v4M12 12h.01"
                      stroke="#22c55e"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9 11h6"
                      stroke="#22c55e"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="12" cy="11" r="1" fill="#22c55e" />
                  </svg>
                ),
                title: "Maximum Payout for Your Claim",
                desc: "We negotiate aggressively on your behalf, consistently securing 300–400% more than the insurance company's initial offer for our clients.",
                href: "#services",
                ocid: "feature.payout.button",
              },
            ].map((card) => (
              <div
                key={card.title}
                style={{
                  background: "#fff",
                  borderRadius: 12,
                  padding: "2.5rem 2rem",
                  boxShadow: "0 1px 8px rgba(0,0,0,0.07)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 16,
                  border: "1px solid #e5e7eb",
                  transition: "box-shadow 0.2s",
                }}
              >
                <div
                  style={{
                    width: 64,
                    height: 64,
                    background: "#f0fdf4",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {card.icon}
                </div>
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#111827",
                    margin: 0,
                    lineHeight: 1.3,
                  }}
                >
                  {card.title}
                </h3>
                <p
                  style={{
                    color: "#6b7280",
                    fontSize: 15,
                    lineHeight: 1.7,
                    margin: 0,
                    flexGrow: 1,
                  }}
                >
                  {card.desc}
                </p>
                <a
                  href={card.href}
                  data-ocid={card.ocid}
                  style={{
                    display: "inline-block",
                    background: "#22c55e",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 14,
                    padding: "10px 22px",
                    borderRadius: 6,
                    textDecoration: "none",
                    marginTop: 4,
                  }}
                >
                  Know More
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* ── SERVICES ── */}
        <section
          id="services"
          data-ocid="services.section"
          style={{ backgroundColor: "#f3f4f6", padding: "5rem 1.5rem" }}
        >
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <h2
              style={{
                textAlign: "center",
                fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                fontWeight: 700,
                color: "#111827",
                marginBottom: 8,
              }}
            >
              Our Public Adjuster Services
            </h2>

            {/* Disaster Recovery */}
            <div
              style={{
                background: "#fff",
                borderRadius: 16,
                padding: "2.5rem",
                marginBottom: 32,
                marginTop: 40,
                boxShadow: "0 1px 6px rgba(0,0,0,0.07)",
                borderLeft: "4px solid #22c55e",
              }}
            >
              <h3
                style={{
                  fontWeight: 700,
                  color: "#111827",
                  fontSize: 22,
                  marginBottom: 8,
                }}
              >
                Disaster Recovery Experts
              </h3>
              <p
                style={{
                  color: "#374151",
                  fontSize: 15,
                  lineHeight: 1.7,
                  marginBottom: 20,
                  fontWeight: 600,
                }}
              >
                When disaster upends your world, rely on our skilled team of
                recovery specialists to guide you through the chaos so you can
                quickly regain the life you had before.
              </p>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: "0 0 24px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {[
                  "Lightning-Fast Response: We're on-site within hours, not days.",
                  "Temporary Board-up service",
                  "Emergency Mitigation Services",
                  "Temporary Housing Specialist",
                  "Meticulous Damage Assessment: We uncover every loss, even those invisible to the untrained eye (using industry-leading estimating software)",
                  "Bulletproof Claim Filing: Our detailed documentation leaves no room for dispute (Claim Wizard CRM)",
                  "Relentless Negotiation: We go toe-to-toe with insurance companies to maximize your payout.",
                ].map((item) => (
                  <li
                    key={item}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: 10,
                    }}
                  >
                    <span
                      style={{
                        color: "#22c55e",
                        fontWeight: 700,
                        fontSize: 16,
                        flexShrink: 0,
                      }}
                    >
                      ✓
                    </span>
                    <span style={{ color: "#374151", fontSize: 14 }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                data-ocid="services.disaster_recovery.button"
                style={{
                  background: "#22c55e",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 14,
                  padding: "10px 22px",
                  borderRadius: 8,
                  textDecoration: "none",
                  display: "inline-block",
                }}
              >
                Activate Your Recovery Team Now
              </a>
            </div>

            {/* Residential & Commercial */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 24,
              }}
            >
              {[
                {
                  title: "Residential Claims",
                  desc: "Protect your home and assets with our tailored claim services. We're your shield against unfair settlements, from devastating storms to unexpected fires. Our experts ensure every damage is accounted for, maximizing your claim.",
                  items: [
                    "Fire Damage",
                    "Water Damage",
                    "Flood Damage",
                    "Storm damage",
                  ],
                  link: "Residential Claims",
                },
                {
                  title: "Commercial Claims",
                  desc: "Safeguard your business interests with our expert assistance. Business interruption can be catastrophic. Our commercial claim experts assess property damage and factor in lost revenue to secure your business's future.",
                  items: [
                    "Property loss assessment",
                    "Business interruption claims",
                    "CPA earning analysis",
                    "Disaster recovery planning",
                  ],
                  link: "Commercial Claims",
                },
              ].map((service) => (
                <div
                  key={service.title}
                  style={{
                    background: "#fff",
                    borderRadius: 16,
                    padding: "2rem",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                    borderBottom: "3px solid #22c55e",
                  }}
                >
                  <h3
                    style={{
                      fontWeight: 700,
                      color: "#111827",
                      fontSize: 20,
                      marginBottom: 12,
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    style={{
                      color: "#6b7280",
                      fontSize: 14,
                      lineHeight: 1.7,
                      marginBottom: 16,
                    }}
                  >
                    {service.desc}
                  </p>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: "0 0 20px",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    {service.items.map((item) => (
                      <li
                        key={item}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          color: "#374151",
                          fontSize: 14,
                          fontWeight: 600,
                        }}
                      >
                        <span style={{ color: "#22c55e" }}>✓</span> {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    style={{
                      color: "#16a34a",
                      fontWeight: 700,
                      fontSize: 14,
                      textDecoration: "none",
                    }}
                  >
                    {service.link} →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CLAIM TYPES ── */}
        <section
          id="claim-types"
          style={{ background: "#fff", padding: "5rem 1.5rem" }}
        >
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <h2
              style={{
                textAlign: "center",
                fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                fontWeight: 700,
                color: "#111827",
                marginBottom: 8,
              }}
            >
              Why You Need a Public Adjuster
            </h2>
            <p
              style={{
                textAlign: "center",
                color: "#374151",
                fontSize: 16,
                lineHeight: 1.7,
                maxWidth: 800,
                margin: "0 auto 48px",
              }}
            >
              Our public adjusters make all the difference where it counts. They
              fight to get all the compensation you deserve from your insurance
              carrier. Payouts are usually substantially higher when using a
              public adjuster than without. With experienced and professional
              insurance claim help, you can achieve a favorable outcome and
              secure the maximum payout from your insurance company.
            </p>

            {/* YouTube Video Placeholder */}
            <div
              data-ocid="video.canvas_target"
              style={{
                maxWidth: 900,
                margin: "0 auto 56px",
                borderRadius: 16,
                overflow: "hidden",
                boxShadow: "0 8px 40px rgba(0,0,0,0.18)",
                cursor: "pointer",
                position: "relative",
                background: "#111827",
              }}
              role="img"
              aria-label="Video placeholder: Why You Need a Public Adjuster"
            >
              {/* 16:9 aspect ratio container */}
              <div style={{ position: "relative", paddingTop: "56.25%" }}>
                {/* Dark gradient background mimicking a YouTube thumbnail */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(135deg, #1a2535 0%, #0f1923 40%, #1a2535 100%)",
                  }}
                />

                {/* Subtle grid texture overlay */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,0.03) 39px, rgba(255,255,255,0.03) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,0.03) 39px, rgba(255,255,255,0.03) 40px)",
                  }}
                />

                {/* YouTube-style progress bar at bottom of video area */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 52,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: "rgba(255,255,255,0.15)",
                    zIndex: 3,
                  }}
                >
                  <div
                    style={{
                      width: "30%",
                      height: "100%",
                      background: "#ff0000",
                      borderRadius: 2,
                    }}
                  />
                </div>

                {/* YouTube bottom controls bar */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 52,
                    background:
                      "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)",
                    zIndex: 3,
                    display: "flex",
                    alignItems: "center",
                    padding: "0 18px",
                    gap: 14,
                  }}
                >
                  {/* Play icon in controls */}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="#fff"
                    aria-hidden="true"
                  >
                    <polygon points="5,3 19,12 5,21" />
                  </svg>
                  {/* Volume icon */}
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                  </svg>
                  {/* Time */}
                  <span
                    style={{
                      color: "#fff",
                      fontSize: 12,
                      fontFamily: "monospace",
                    }}
                  >
                    0:00 / 3:42
                  </span>
                  {/* Spacer */}
                  <div style={{ flex: 1 }} />
                  {/* Settings icon */}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                  {/* Fullscreen icon */}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </svg>
                </div>

                {/* Center: YouTube-style red play button */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 2,
                    gap: 16,
                  }}
                >
                  {/* Red play button badge */}
                  <div
                    style={{
                      width: 80,
                      height: 56,
                      background: "#ff0000",
                      borderRadius: 14,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: "0 4px 24px rgba(255,0,0,0.5)",
                    }}
                  >
                    {/* YouTube logo SVG */}
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="#fff"
                      aria-hidden="true"
                    >
                      <polygon points="5,3 19,12 5,21" />
                    </svg>
                  </div>

                  <span
                    style={{
                      color: "#fff",
                      fontSize: 15,
                      fontWeight: 600,
                      letterSpacing: "0.02em",
                      textShadow: "0 1px 6px rgba(0,0,0,0.7)",
                    }}
                  >
                    Click to Play
                  </span>
                </div>

                {/* Video title overlay at bottom-left (above controls bar) */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 60,
                    left: 18,
                    right: 18,
                    zIndex: 4,
                    pointerEvents: "none",
                  }}
                >
                  <span
                    style={{
                      color: "#fff",
                      fontSize: 14,
                      fontWeight: 700,
                      textShadow: "0 1px 6px rgba(0,0,0,0.8)",
                      background: "rgba(0,0,0,0.45)",
                      padding: "4px 10px",
                      borderRadius: 4,
                    }}
                  >
                    Why You Need a Public Adjuster | 1800 Adjusters
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: 16,
              }}
            >
              {[
                { title: "Fire and Smoke Damage", icon: "🔥" },
                { title: "Water and Flood Damage", icon: "💧" },
                { title: "Mold and Mildew Damage", icon: "🏚️" },
                { title: "Business Interruption", icon: "🏢" },
                { title: "Hurricane & Tornado Damage", icon: "🌪️" },
                { title: "Cyber Security Attack", icon: "🔒" },
                { title: "Wind Damage", icon: "💨" },
                { title: "Sinkhole Damage", icon: "⛰️" },
                { title: "Earthquake Damage", icon: "🌍" },
                { title: "Hail Damage", icon: "🌨️" },
                { title: "Theft And Vandalism Damage", icon: "🔓" },
              ].map((claim) => (
                <div
                  key={claim.title}
                  style={{
                    background: "#f9fafb",
                    borderRadius: 10,
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    border: "1px solid #e5e7eb",
                  }}
                >
                  <span style={{ fontSize: 22, flexShrink: 0 }}>
                    {claim.icon}
                  </span>
                  <span
                    style={{ color: "#374151", fontWeight: 600, fontSize: 14 }}
                  >
                    {claim.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section
          id="how-it-works"
          style={{ background: "#f3f4f6", padding: "5rem 1.5rem" }}
        >
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <h2
              style={{
                textAlign: "center",
                fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                fontWeight: 700,
                color: "#111827",
                marginBottom: 12,
              }}
            >
              Insurance Claim Assistance
            </h2>
            <h3
              style={{
                textAlign: "center",
                color: "#374151",
                fontSize: 18,
                fontWeight: 600,
                marginBottom: 16,
              }}
            >
              – How it Works –
            </h3>
            <p
              style={{
                textAlign: "center",
                color: "#6b7280",
                fontSize: 15,
                marginBottom: 48,
                maxWidth: 600,
                margin: "0 auto 48px",
              }}
            >
              When disaster strikes, negotiating your property loss can be
              overwhelming. As your public adjuster, we will fight for you to
              get all the money you deserve.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 24,
              }}
            >
              {[
                {
                  num: "1",
                  title: "Free Initial Consultation",
                  sub: "We assess your situation at no cost.",
                },
                {
                  num: "2",
                  title: "Thorough Damage Assessment",
                  sub: "Our experts uncover all damages, even hidden ones.",
                },
                {
                  num: "3",
                  title: "Detailed Claim Filing",
                  sub: "We handle all paperwork and documentation.",
                },
                {
                  num: "4",
                  title: "Skilled Negotiation",
                  sub: "We leverage our expertise to maximize your payout.",
                },
                {
                  num: "5",
                  title: "Claim Resolution",
                  sub: "We stay with you until you're fully compensated.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  style={{
                    textAlign: "center",
                    background: "#fff",
                    borderRadius: 16,
                    border: "1px solid #e5e7eb",
                    padding: "2.5rem 1.5rem",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      display: "inline-block",
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 72,
                        height: 72,
                        borderRadius: "50%",
                        border: "2px solid #22c55e",
                        background: "#f0fdf4",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#16a34a"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
                        <rect x="8" y="2" width="8" height="4" rx="1" />
                        <path d="M9 14l2 2 4-4" />
                      </svg>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        top: -4,
                        right: -4,
                        width: 24,
                        height: 24,
                        background: "#22c55e",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: 12,
                      }}
                    >
                      {step.num}
                    </div>
                  </div>
                  <div
                    style={{
                      fontWeight: 700,
                      color: "#111827",
                      fontSize: 16,
                      marginBottom: 6,
                    }}
                  >
                    {step.title}
                  </div>
                  <div style={{ color: "#6b7280", fontSize: 14 }}>
                    {step.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── AREAS WE SERVICE ── */}
        <section style={{ background: "#fff", padding: "5rem 1.5rem" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <h2
              style={{
                fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                fontWeight: 700,
                color: "#111827",
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              Areas We Service
            </h2>
            <p
              style={{
                textAlign: "center",
                color: "#374151",
                fontWeight: 600,
                fontSize: 16,
                marginBottom: 12,
              }}
            >
              Long Island, Brooklyn, Queens, and NYC
            </p>
            <p
              style={{
                textAlign: "center",
                color: "#6b7280",
                fontSize: 14,
                marginBottom: 40,
              }}
            >
              Insurance Claims Adjuster Services for all of Suffolk and Nassau
              County Long Island, Queens Brooklyn, and Manhattan.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: 32,
              }}
            >
              {[
                {
                  region: "Long Island",
                  places: [
                    "Centereach",
                    "East Setauket",
                    "Freeport",
                    "Lindenhurst",
                    "Long Beach",
                    "Massapequa",
                    "Mastic and Moriches",
                    "Port Jefferson",
                    "Sound Beach",
                    "Stony Brook",
                  ],
                },
                {
                  region: "Queens",
                  places: [
                    "Broad Channel",
                    "Far Rockaway",
                    "Howard Beach",
                    "Jamaica",
                    "Rockaway Park",
                    "South Jamaica",
                    "Springfield Gardens",
                    "St. Albans",
                    "Woodhaven",
                    "Woodside",
                  ],
                },
                {
                  region: "Brooklyn",
                  places: [
                    "Bergen Beach",
                    "Canarsie",
                    "Coney Island",
                    "Flatlands",
                    "Gerritsen Beach",
                    "Gowanus",
                    "Gravesend",
                    "Mill Basin",
                    "Red Hook",
                    "Sheepshead Bay",
                  ],
                },
                {
                  region: "NYC",
                  places: [
                    "Battery Park City",
                    "Chelsea",
                    "Chinatown",
                    "East Harlem",
                    "East Village",
                    "Financial District",
                    "Harlem",
                    "Lower East Side",
                    "SoHo",
                    "Tribeca",
                  ],
                },
              ].map((area) => (
                <div key={area.region}>
                  <h4
                    style={{
                      color: "#111827",
                      fontWeight: 700,
                      fontSize: 16,
                      marginBottom: 12,
                      paddingBottom: 8,
                      borderBottom: "2px solid #22c55e",
                    }}
                  >
                    {area.region}
                  </h4>
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                    }}
                  >
                    {area.places.map((place) => (
                      <li
                        key={place}
                        style={{ color: "#6b7280", fontSize: 13 }}
                      >
                        {place}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Key Benefits */}
            <div
              style={{
                marginTop: 56,
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: 16,
              }}
            >
              <h3
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  fontWeight: 700,
                  color: "#111827",
                  fontSize: 20,
                  marginBottom: 8,
                }}
              >
                Key Benefits
              </h3>
              {[
                "Temporary relocation help",
                "Re-building support",
                "Legal counsel referral",
                "Remediation assistance",
              ].map((benefit) => (
                <div
                  key={benefit}
                  style={{
                    background: "#f0fdf4",
                    borderRadius: 10,
                    padding: "14px 18px",
                    color: "#15803d",
                    fontWeight: 600,
                    fontSize: 14,
                    textAlign: "center",
                    border: "1px solid #bbf7d0",
                  }}
                >
                  {benefit}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FIRE & WATER DAMAGE SECTION ── */}
        <section
          id="about"
          style={{
            background: "#f3f4f6",
            padding: "5rem 1.5rem",
          }}
        >
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <h2
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                fontWeight: 700,
                color: "#111827",
                marginBottom: 24,
                textAlign: "center",
              }}
            >
              Enjoy Peace of Mind for your Fire and Water Damage Insurance Claim
              with Public Adjusters in Brooklyn, Long Island, and Manhattan
            </h2>
            <p
              style={{
                color: "#374151",
                fontSize: 15,
                lineHeight: 1.8,
                marginBottom: 24,
                maxWidth: 900,
                margin: "0 auto 24px",
                textAlign: "center",
              }}
            >
              If you have experienced a disaster in your home due to a storm or
              other issue, then you are facing a frustrating insurance claim.
              With public adjusters from <strong>1800Adjusters™</strong>, you
              can quickly and easily resolve your claim in your favor.
            </p>
            <p
              style={{
                color: "#374151",
                fontSize: 15,
                lineHeight: 1.8,
                maxWidth: 900,
                margin: "0 auto 24px",
                textAlign: "center",
              }}
            >
              Offering services across Queens, NY, Manhattan, Long Island, and
              Brooklyn, our experienced team of licensed and bonded professional
              public adjusters in New York City, NY, work for you during your
              water damage claim to ensure that you receive the maximum payout
              under the terms of your policy.
            </p>
            <p
              style={{
                color: "#374151",
                fontSize: 15,
                lineHeight: 1.8,
                maxWidth: 900,
                margin: "0 auto",
                textAlign: "center",
                fontWeight: 600,
              }}
            >
              We work for you so that you can enjoy convenience, reliability and
              integrity during the process.
            </p>
          </div>
        </section>

        {/* ── CONTACT FORM ── */}
        <section
          id="contact"
          style={{
            backgroundColor: "#16a34a",
            padding: "5rem 1.5rem",
          }}
        >
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <h2
              style={{
                color: "#fff",
                fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                fontWeight: 700,
                textAlign: "center",
                marginBottom: 48,
              }}
            >
              Tell us About Your Damage
            </h2>

            <div
              className="contact-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 2fr",
                gap: 48,
                alignItems: "start",
              }}
            >
              {/* Left: contact info */}
              <div>
                <h3
                  style={{
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 22,
                    marginBottom: 28,
                  }}
                >
                  Reach Us
                </h3>

                <div style={{ marginBottom: 24 }}>
                  <div
                    style={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 15,
                      marginBottom: 6,
                    }}
                  >
                    Location :
                  </div>
                  <div
                    style={{ color: "#dcfce7", fontSize: 14, lineHeight: 1.6 }}
                  >
                    4614 Avenue N, Brooklyn, NY 11234,
                    <br />
                    United States
                  </div>
                </div>

                <div style={{ marginBottom: 24 }}>
                  <div
                    style={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 15,
                      marginBottom: 6,
                    }}
                  >
                    Email :
                  </div>
                  <a
                    href="mailto:inquire@1800adjusters.com"
                    style={{
                      color: "#dcfce7",
                      fontSize: 14,
                      textDecoration: "none",
                    }}
                  >
                    inquire@1800adjusters.com
                  </a>
                </div>

                <div>
                  <div
                    style={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 15,
                      marginBottom: 6,
                    }}
                  >
                    Phone :
                  </div>
                  <a
                    href="tel:+18002358783"
                    data-ocid="contact.call.button"
                    style={{
                      color: "#dcfce7",
                      fontSize: 14,
                      textDecoration: "none",
                    }}
                  >
                    1-800-Adjusters
                    <br />
                    (1-800-235-8783)
                  </a>
                </div>
              </div>

              {/* Right: form */}
              <form
                data-ocid="contact.form"
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                {formStatus === "success" && (
                  <div
                    data-ocid="contact.success_state"
                    style={{
                      background: "#f0fdf4",
                      border: "1px solid #bbf7d0",
                      color: "#15803d",
                      borderRadius: 8,
                      padding: "14px 18px",
                      fontWeight: 600,
                      fontSize: 15,
                    }}
                  >
                    Thank you! Your message has been sent. We will be in touch
                    shortly.
                  </div>
                )}

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 16,
                  }}
                >
                  <input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="First"
                    required
                    data-ocid="contact.first_name.input"
                    style={{
                      padding: "12px 16px",
                      borderRadius: 6,
                      border: "none",
                      fontSize: 14,
                      background: "#fff",
                      outline: "none",
                    }}
                  />
                  <input
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Last"
                    required
                    data-ocid="contact.last_name.input"
                    style={{
                      padding: "12px 16px",
                      borderRadius: 6,
                      border: "none",
                      fontSize: 14,
                      background: "#fff",
                      outline: "none",
                    }}
                  />
                </div>

                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                  required
                  data-ocid="contact.email.input"
                  style={{
                    padding: "12px 16px",
                    borderRadius: 6,
                    border: "none",
                    fontSize: 14,
                    background: "#fff",
                    outline: "none",
                  }}
                />

                <input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone"
                  data-ocid="contact.phone.input"
                  style={{
                    padding: "12px 16px",
                    borderRadius: 6,
                    border: "none",
                    fontSize: 14,
                    background: "#fff",
                    outline: "none",
                  }}
                />

                <input
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Subject/Damage"
                  data-ocid="contact.subject.input"
                  style={{
                    padding: "12px 16px",
                    borderRadius: 6,
                    border: "none",
                    fontSize: 14,
                    background: "#fff",
                    outline: "none",
                  }}
                />

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows={5}
                  data-ocid="contact.message.textarea"
                  style={{
                    padding: "12px 16px",
                    borderRadius: 6,
                    border: "none",
                    fontSize: 14,
                    background: "#fff",
                    outline: "none",
                    resize: "vertical",
                  }}
                />

                <div>
                  <button
                    type="submit"
                    data-ocid="contact.submit_button"
                    style={{
                      background: "#22c55e",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 15,
                      padding: "12px 32px",
                      borderRadius: 6,
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Submit
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer
        style={{ backgroundColor: "#0f1923", borderTop: "2px solid #22c55e" }}
      >
        <div
          style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 1.5rem" }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 40,
              marginBottom: 40,
            }}
          >
            <div>
              <div
                style={{
                  marginBottom: 12,
                }}
              >
                <span style={{ color: "#fff", fontWeight: 700 }}>1800 </span>
                <span style={{ color: "#22c55e", fontWeight: 700 }}>
                  ADJUSTERS
                </span>
              </div>
              <p style={{ color: "#9ca3af", fontSize: 13, lineHeight: 1.6 }}>
                Don't settle for less than you deserve. Let 1800Adjusters™ fight
                for your rights and maximize your insurance payout today!{" "}
                <em>1800Adjusters™ – Property Claims Done Right!</em>
              </p>
            </div>
            <div>
              <h4
                style={{
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 12,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 16,
                }}
              >
                Services
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                {[
                  "Residential Claims",
                  "Commercial Claims",
                  "Non-Profit Claims",
                  "Veteran Claims",
                ].map((s) => (
                  <li key={s}>
                    <a
                      href="#services"
                      style={{
                        color: "#9ca3af",
                        textDecoration: "none",
                        fontSize: 14,
                      }}
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4
                style={{
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 12,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: 16,
                }}
              >
                Quick Links
              </h4>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  margin: 0,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                {[
                  ["Services", "#services"],
                  ["Claim Types", "#claim-types"],
                  ["About Us", "#about"],
                  ["Why Hire Us", "#why-hire"],
                  ["Join Our Network", "#contact"],
                  ["Contact Us", "#contact"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      style={{
                        color: "#9ca3af",
                        textDecoration: "none",
                        fontSize: 14,
                      }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <a
                href="tel:+18002358783"
                data-ocid="footer.call.button"
                style={{
                  display: "block",
                  background: "#22c55e",
                  color: "#fff",
                  fontWeight: 700,
                  textAlign: "center",
                  borderRadius: 12,
                  padding: "20px 16px",
                  textDecoration: "none",
                  marginBottom: 10,
                }}
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="2"
                  style={{ display: "block", margin: "0 auto 8px" }}
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.4 19.79 19.79 0 0 1 1.62 4.8 2 2 0 0 1 3.62 2.6h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10.1a16 16 0 0 0 6 6l.94-.94a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call 1-800-235-8783
              </a>
              <p
                style={{ color: "#6b7280", fontSize: 11, textAlign: "center" }}
              >
                &#10003; No Fees Unless We Recover More
              </p>
              <div
                style={{
                  marginTop: 16,
                  color: "#9ca3af",
                  fontSize: 12,
                  textAlign: "center",
                }}
              >
                <div style={{ marginBottom: 4 }}>
                  Email: info@1800adjusters.com
                </div>
                <div>4614 Avenue N, Brooklyn, NY 11234</div>
              </div>
            </div>
          </div>
          <div
            style={{
              borderTop: "1px solid #1f2937",
              paddingTop: 20,
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            <p style={{ color: "#6b7280", fontSize: 12, margin: 0 }}>
              &copy; {year} 1800Adjusters. All rights reserved. We are a Network
              of Licensed &amp; Bonded Public Insurance Adjusters.
            </p>
            <p style={{ color: "#6b7280", fontSize: 12, margin: 0 }}>
              Built with{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#22c55e", textDecoration: "none" }}
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Responsive helpers */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav { display: flex !important; }
          .hero-photo { display: none !important; }
          .feature-cards-grid { grid-template-columns: 1fr !important; }
          .why-choose-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 769px) {
          .mobile-nav { display: none !important; }
        }
      `}</style>
    </div>
  );
}
