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

  // Hero lead form state
  const [leadData, setLeadData] = useState({
    name: "",
    phone: "",
    email: "",
    damageType: "",
  });
  const [leadStatus, setLeadStatus] = useState<"idle" | "success">("idle");

  function handleLeadChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    setLeadData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleLeadSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLeadStatus("success");
    setLeadData({ name: "", phone: "", email: "", damageType: "" });
  }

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
            minHeight: 660,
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
              objectPosition: "right top",
              zIndex: 0,
            }}
          />
          {/* Dark overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to right, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.72) 60%, rgba(0,0,0,0.55) 100%)",
              zIndex: 1,
            }}
          />

          {/* Split layout content */}
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              padding: "5rem 1.5rem",
              width: "100%",
              position: "relative",
              zIndex: 2,
              display: "grid",
              gridTemplateColumns: "1fr 420px",
              gap: "3rem",
              alignItems: "center",
            }}
            className="hero-split-grid"
          >
            {/* LEFT: headline + bullets + CTA */}
            <div>
              <h1
                style={{
                  color: "#fff",
                  fontSize: "clamp(2rem, 4vw, 3.2rem)",
                  fontWeight: 800,
                  lineHeight: 1.1,
                  margin: "0 0 18px",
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
                  fontSize: 16,
                  lineHeight: 1.6,
                  marginBottom: 24,
                  textShadow: "0 1px 4px rgba(0,0,0,0.6)",
                }}
              >
                We negotiate to maximize your payout.
              </p>

              {/* Feature bullets with icons */}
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
                  {
                    text: "No upfront fees",
                    icon: (
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="#22c55e"
                          strokeWidth="2"
                        />
                        <path
                          d="M12 7v1m0 8v1M9.5 9.5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5c0 1.5-2.5 2.5-2.5 4"
                          stroke="#22c55e"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    ),
                  },
                  {
                    text: "We work for YOU, not the insurance company",
                    icon: (
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                          stroke="#22c55e"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="9"
                          cy="7"
                          r="4"
                          stroke="#22c55e"
                          strokeWidth="2"
                        />
                        <path
                          d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
                          stroke="#22c55e"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ),
                  },
                  {
                    text: "Thousands of successful claims",
                    icon: (
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                          stroke="#22c55e"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ),
                  },
                ].map((item) => (
                  <li
                    key={item.text}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      color: "#fff",
                      fontSize: 16,
                      textShadow: "0 1px 4px rgba(0,0,0,0.6)",
                    }}
                  >
                    {item.icon}
                    {item.text}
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
                    padding: "14px 28px",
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
                    padding: "14px 28px",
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

            {/* RIGHT: lead form card */}
            <div
              style={{
                background: "rgba(255,255,255,0.92)",
                borderRadius: 14,
                padding: "2rem 1.75rem",
                boxShadow:
                  "0 24px 64px rgba(0,0,0,0.55), 0 8px 24px rgba(0,0,0,0.30)",
                backdropFilter: "blur(18px)",
                WebkitBackdropFilter: "blur(18px)",
                border: "1px solid rgba(255,255,255,0.6)",
              }}
            >
              {/* Card header */}
              <div
                style={{
                  background:
                    "linear-gradient(135deg, #15803d 0%, #22c55e 100%)",
                  borderRadius: 10,
                  padding: "14px 18px",
                  marginBottom: 20,
                  textAlign: "center",
                }}
              >
                <p
                  style={{
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: 16,
                    margin: 0,
                    lineHeight: 1.3,
                  }}
                >
                  Get a Free Claim Review
                </p>
                <p
                  style={{
                    color: "rgba(255,255,255,0.85)",
                    fontSize: 12,
                    margin: "4px 0 0",
                  }}
                >
                  Takes less than 60 seconds
                </p>
              </div>

              {leadStatus === "success" ? (
                <div
                  data-ocid="hero.lead_form.success_state"
                  style={{
                    background: "#f0fdf4",
                    border: "1px solid #bbf7d0",
                    borderRadius: 8,
                    padding: "20px 16px",
                    textAlign: "center",
                  }}
                >
                  <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    style={{ margin: "0 auto 10px", display: "block" }}
                  >
                    <circle cx="12" cy="12" r="10" fill="#22c55e" />
                    <path
                      d="M8 12l3 3 5-5"
                      stroke="#fff"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <p
                    style={{
                      color: "#15803d",
                      fontWeight: 700,
                      fontSize: 15,
                      margin: 0,
                    }}
                  >
                    Request received!
                  </p>
                  <p
                    style={{
                      color: "#374151",
                      fontSize: 13,
                      marginTop: 6,
                    }}
                  >
                    We'll be in touch within 24 hours.
                  </p>
                </div>
              ) : (
                <form
                  data-ocid="hero.lead_form"
                  onSubmit={handleLeadSubmit}
                  style={{ display: "flex", flexDirection: "column", gap: 12 }}
                >
                  <input
                    name="name"
                    value={leadData.name}
                    onChange={handleLeadChange}
                    placeholder="Your Full Name"
                    required
                    data-ocid="hero.lead_form.name.input"
                    style={{
                      padding: "11px 14px",
                      borderRadius: 7,
                      border: "1.5px solid #e5e7eb",
                      fontSize: 14,
                      outline: "none",
                      color: "#111827",
                      background: "#f9fafb",
                      width: "100%",
                      boxSizing: "border-box",
                    }}
                  />
                  <input
                    name="phone"
                    type="tel"
                    value={leadData.phone}
                    onChange={handleLeadChange}
                    placeholder="Phone Number"
                    required
                    data-ocid="hero.lead_form.phone.input"
                    style={{
                      padding: "11px 14px",
                      borderRadius: 7,
                      border: "1.5px solid #e5e7eb",
                      fontSize: 14,
                      outline: "none",
                      color: "#111827",
                      background: "#f9fafb",
                      width: "100%",
                      boxSizing: "border-box",
                    }}
                  />
                  <input
                    name="email"
                    type="email"
                    value={leadData.email}
                    onChange={handleLeadChange}
                    placeholder="Email Address"
                    required
                    data-ocid="hero.lead_form.email.input"
                    style={{
                      padding: "11px 14px",
                      borderRadius: 7,
                      border: "1.5px solid #e5e7eb",
                      fontSize: 14,
                      outline: "none",
                      color: "#111827",
                      background: "#f9fafb",
                      width: "100%",
                      boxSizing: "border-box",
                    }}
                  />
                  <select
                    name="damageType"
                    value={leadData.damageType}
                    onChange={handleLeadChange}
                    required
                    data-ocid="hero.lead_form.damage_type.select"
                    style={{
                      padding: "11px 14px",
                      borderRadius: 7,
                      border: "1.5px solid #e5e7eb",
                      fontSize: 14,
                      outline: "none",
                      color: leadData.damageType ? "#111827" : "#6b7280",
                      background: "#f9fafb",
                      width: "100%",
                      boxSizing: "border-box",
                      appearance: "none",
                      cursor: "pointer",
                    }}
                  >
                    <option value="" disabled>
                      Type of Damage
                    </option>
                    <option value="fire">Fire Damage</option>
                    <option value="water">Water / Flood Damage</option>
                    <option value="storm">Storm / Wind Damage</option>
                    <option value="theft">Theft / Vandalism</option>
                    <option value="other">Other</option>
                  </select>
                  <button
                    type="submit"
                    data-ocid="hero.lead_form.submit_button"
                    style={{
                      background:
                        "linear-gradient(135deg, #22c55e 0%, #15803d 100%)",
                      color: "#fff",
                      fontWeight: 800,
                      fontSize: 15,
                      padding: "13px 20px",
                      borderRadius: 8,
                      border: "none",
                      cursor: "pointer",
                      width: "100%",
                      boxShadow: "0 4px 14px rgba(34,197,94,0.4)",
                      letterSpacing: "0.01em",
                    }}
                  >
                    Get My Free Review
                  </button>
                  <p
                    style={{
                      color: "#6b7280",
                      fontSize: 11,
                      textAlign: "center",
                      margin: 0,
                    }}
                  >
                    No upfront fees. No obligation.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* ── WHY CHOOSE US ── */}
        <section
          id="why-hire"
          style={{ background: "#f3f4f6", padding: "5rem 1.5rem" }}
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
            background: "#fff",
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
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      style={{ flexShrink: 0, marginTop: 1 }}
                    >
                      <circle cx="12" cy="12" r="10" fill="#dcfce7" />
                      <path
                        d="M7.5 12.5l3 3 6-6"
                        stroke="#16a34a"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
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
                    "Storm damage",
                    "Structural damage",
                    "Theft & vandalism",
                    "Natural disasters",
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
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          style={{ flexShrink: 0 }}
                        >
                          <circle cx="12" cy="12" r="10" fill="#dcfce7" />
                          <path
                            d="M7.5 12.5l3 3 6-6"
                            stroke="#16a34a"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {item}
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
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section
          id="testimonials"
          style={{ background: "#f5f5f5", padding: "5rem 1.5rem" }}
        >
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            {/* Heading */}
            <h2
              style={{
                textAlign: "center",
                fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                fontWeight: 800,
                color: "#111827",
                marginBottom: 20,
              }}
            >
              <span style={{ color: "#111827" }}>Client</span>{" "}
              <span style={{ color: "#22c55e" }}>Success Stories</span>
            </h2>

            {/* Star rating row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                marginBottom: 48,
              }}
            >
              <div
                style={{
                  flex: 1,
                  maxWidth: 80,
                  height: 1,
                  background: "linear-gradient(to right, transparent, #d1d5db)",
                }}
              />
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{ color: "#f59e0b", fontSize: 20, letterSpacing: 2 }}
                >
                  ★★★★★
                </span>
                <span
                  style={{ fontWeight: 700, color: "#111827", fontSize: 15 }}
                >
                  4.9 Rating from 35+ Google Reviews
                </span>
              </div>
              <div
                style={{
                  flex: 1,
                  maxWidth: 80,
                  height: 1,
                  background: "linear-gradient(to left, transparent, #d1d5db)",
                }}
              />
            </div>

            {/* Cards grid */}
            <div
              className="testimonials-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 28,
                marginBottom: 40,
              }}
            >
              {[
                {
                  initials: "AA",
                  avatarBg: "#22c55e",
                  name: "Avan Andy Panwar",
                  timeAgo: "1 year ago",
                  review: (
                    <>
                      On 4/2/2023 my warehouse was burglarized. I had all of my
                      Business property stolen along with my computers. I called
                      Kevin Decapua...{" "}
                      <span
                        style={{
                          color: "#22c55e",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        Read more
                      </span>
                    </>
                  ),
                  ocid: "testimonials.item.1",
                },
                {
                  initials: "LM",
                  avatarBg: "#374151",
                  name: "Lloyd Means",
                  timeAgo: "1 year ago",
                  review: (
                    <>
                      On 9/4 of this year I had a fire in my garage. All of my
                      personal items were destroyed and a part of my house was
                      also affected. I was told by the...{" "}
                      <span
                        style={{
                          color: "#22c55e",
                          fontWeight: 600,
                          cursor: "pointer",
                        }}
                      >
                        Read more
                      </span>
                    </>
                  ),
                  ocid: "testimonials.item.2",
                },
                {
                  initials: "JR",
                  avatarBg: "#16a34a",
                  name: "Jessica R.",
                  timeAgo: "2 years ago",
                  review: (
                    <>
                      "Professional, fast, and fought for every dollar I
                      deserved. The team at 1800 Adjusters made the entire
                      claims process stress-free."
                    </>
                  ),
                  ocid: "testimonials.item.3",
                },
              ].map((t) => (
                <div
                  key={t.name}
                  data-ocid={t.ocid}
                  style={{
                    background: "#fff",
                    borderRadius: 12,
                    border: "1px solid #e5e7eb",
                    padding: "1.75rem 1.5rem",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                  }}
                >
                  {/* Top: avatar + name + Google icon */}
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: "50%",
                        background: t.avatarBg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        fontWeight: 700,
                        fontSize: 16,
                        flexShrink: 0,
                      }}
                    >
                      {t.initials}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontWeight: 700,
                          color: "#111827",
                          fontSize: 15,
                        }}
                      >
                        {t.name}
                      </div>
                      <div style={{ color: "#6b7280", fontSize: 13 }}>
                        {t.timeAgo}
                      </div>
                    </div>
                    {/* Google G icon */}
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      aria-label="Google review"
                      role="img"
                    >
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        fill="#4285f4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34a853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        fill="#fbbc05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#ea4335"
                      />
                    </svg>
                  </div>

                  {/* Quote + review text */}
                  <div>
                    <div
                      style={{
                        color: "#22c55e",
                        fontSize: 36,
                        lineHeight: 1,
                        fontFamily: "Georgia, serif",
                        marginBottom: 4,
                      }}
                    >
                      "
                    </div>
                    <p
                      style={{
                        color: "#374151",
                        fontSize: 14,
                        lineHeight: 1.7,
                        margin: 0,
                      }}
                    >
                      {t.review}
                    </p>
                  </div>

                  {/* Stars */}
                  <div
                    style={{
                      color: "#f59e0b",
                      fontSize: 16,
                      letterSpacing: 2,
                      marginTop: "auto",
                    }}
                  >
                    ★★★★★
                  </div>
                </div>
              ))}
            </div>

            {/* Verified badge */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                color: "#6b7280",
                fontSize: 13,
              }}
            >
              {/* Green shield */}
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7L12 2z"
                  fill="#22c55e"
                  stroke="#22c55e"
                  strokeWidth="1"
                />
                <path
                  d="M9 12l2 2 4-4"
                  stroke="#fff"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Verified by</span>
              {/* Google G inline */}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285f4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34a853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#fbbc05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#ea4335"
                />
              </svg>
              <span style={{ fontWeight: 600, color: "#374151" }}>Google</span>
              <span>&amp; Trustindex</span>
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section
          id="how-it-works"
          style={{ background: "#fff", padding: "5rem 1.5rem" }}
        >
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <h2
              style={{
                textAlign: "center",
                fontSize: "clamp(1.75rem, 3vw, 2.25rem)",
                fontWeight: 700,
                color: "#111827",
                marginBottom: 48,
              }}
            >
              Insurance Claim Assistance
            </h2>

            <div
              className="how-it-works-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "4rem",
                alignItems: "start",
              }}
            >
              {/* Left: image */}
              <div style={{ lineHeight: 0 }}>
                <img
                  src="/assets/generated/adjuster-inspection.dim_600x700.jpg"
                  alt="Professional public adjuster inspecting property damage"
                  style={{
                    width: "100%",
                    borderRadius: 8,
                    display: "block",
                    objectFit: "cover",
                    maxHeight: 520,
                  }}
                />
              </div>

              {/* Right: how it works list */}
              <div>
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    color: "#111827",
                    marginBottom: 16,
                  }}
                >
                  – How it Works
                </h3>
                <p
                  style={{
                    color: "#374151",
                    fontSize: 15,
                    lineHeight: 1.7,
                    marginBottom: 28,
                  }}
                >
                  When disaster strikes, negotiating your property loss can be
                  overwhelming. As your public adjuster, we will fight for you
                  to get all the money you deserve.
                </p>
                <ol
                  style={{
                    paddingLeft: 20,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                  }}
                >
                  {[
                    {
                      bold: "Free Initial Consultation",
                      rest: ": We assess your situation at no cost.",
                    },
                    {
                      bold: "Thorough Damage Assessment",
                      rest: ": Our experts uncover all damages, even hidden ones.",
                    },
                    {
                      bold: "Detailed Claim Filing",
                      rest: ": We handle all paperwork and documentation.",
                    },
                    {
                      bold: "Skilled Negotiation",
                      rest: ": We leverage our expertise to maximize your payout.",
                    },
                    {
                      bold: "Claim Resolution",
                      rest: ": We stay with you until you're fully compensated.",
                    },
                  ].map((step) => (
                    <li
                      key={step.bold}
                      style={{
                        color: "#374151",
                        fontSize: 15,
                        lineHeight: 1.6,
                      }}
                    >
                      <strong style={{ color: "#111827" }}>{step.bold}</strong>
                      {step.rest}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* ── PREMIUM COVERAGE SECTION ── */}
        <section
          id="areas"
          style={{
            background:
              "linear-gradient(160deg, #050d14 0%, #081220 40%, #0a1828 70%, #061018 100%)",
            padding: "0 0 5rem",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <style>{`
            @keyframes pinPulse {
              0%, 100% { opacity: 1; r: 5; }
              50% { opacity: 0.6; r: 8; }
            }
            @keyframes heatPulse {
              0%, 100% { opacity: 0.18; }
              50% { opacity: 0.32; }
            }
            @keyframes lineDash {
              0% { stroke-dashoffset: 200; opacity: 0; }
              20% { opacity: 0.6; }
              80% { opacity: 0.6; }
              100% { stroke-dashoffset: 0; opacity: 0; }
            }
            @keyframes coverageCardHover {
              to { transform: translateY(-6px); }
            }
            .coverage-card {
              background: rgba(255,255,255,0.04);
              border: 1px solid rgba(34,197,94,0.45);
              border-radius: 18px;
              padding: 2rem 1.6rem 1.75rem;
              position: relative;
              overflow: hidden;
              transition: border-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
              backdrop-filter: blur(16px);
              -webkit-backdrop-filter: blur(16px);
              box-shadow: 0 4px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(34,197,94,0.12), inset 0 1px 0 rgba(255,255,255,0.06);
            }
            .coverage-card:hover {
              border-color: rgba(34,197,94,0.8);
              transform: translateY(-6px);
              box-shadow: 0 16px 48px rgba(0,0,0,0.5), 0 0 0 1px rgba(34,197,94,0.3), 0 0 40px rgba(34,197,94,0.12), inset 0 1px 0 rgba(255,255,255,0.1);
            }
            .coverage-cards-grid {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 20px;
            }
            @media (max-width: 1024px) {
              .coverage-cards-grid { grid-template-columns: repeat(2, 1fr); }
            }
            @media (max-width: 640px) {
              .coverage-cards-grid { grid-template-columns: 1fr; }
            }
          `}</style>

          {/* ── MAP BACKGROUND ── */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 420,
              opacity: 0.14,
              pointerEvents: "none",
              overflow: "hidden",
            }}
          >
            <svg
              viewBox="0 0 1200 300"
              preserveAspectRatio="xMidYMid slice"
              style={{ width: "100%", height: "100%" }}
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="pinGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity="1" />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="heatGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#22c55e" stopOpacity="0.9" />
                  <stop offset="60%" stopColor="#22c55e" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                </radialGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="strongGlow">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Long Island body — rough shape */}
              <path
                d="M 580 180 C 590 175 610 170 640 168 C 680 165 720 160 770 155 C 820 150 860 148 900 145 C 940 142 970 140 1010 138 C 1050 136 1080 135 1110 137 C 1140 139 1160 143 1170 148 L 1170 175 C 1160 178 1140 180 1110 180 C 1070 181 1030 180 990 178 C 950 176 910 172 870 170 C 830 168 800 166 760 164 C 720 162 680 163 640 165 C 620 166 600 170 585 175 Z"
                fill="rgba(34,197,94,0.15)"
                stroke="rgba(34,197,94,0.4)"
                strokeWidth="1.5"
              />
              {/* South Shore bays */}
              <path
                d="M 640 175 C 660 178 690 180 720 178 C 750 176 780 173 810 172 C 840 171 870 171 900 170"
                fill="none"
                stroke="rgba(34,197,94,0.3)"
                strokeWidth="1"
                strokeDasharray="4 3"
              />
              {/* NYC / Brooklyn / Queens blob */}
              <path
                d="M 510 145 C 520 140 535 138 548 140 C 560 142 568 148 572 155 C 576 162 575 172 570 178 C 565 184 555 188 545 187 C 535 186 525 182 518 175 C 511 168 507 158 510 145 Z"
                fill="rgba(34,197,94,0.12)"
                stroke="rgba(34,197,94,0.35)"
                strokeWidth="1.5"
              />
              {/* Manhattan thin strip */}
              <path
                d="M 498 100 C 502 98 508 97 512 99 C 516 101 517 106 516 115 C 515 124 512 132 509 138 C 506 144 503 148 500 148 C 497 148 494 144 493 138 C 492 130 493 120 496 110 C 497 105 497 102 498 100 Z"
                fill="rgba(34,197,94,0.1)"
                stroke="rgba(34,197,94,0.3)"
                strokeWidth="1"
              />
              {/* Water bodies */}
              <path
                d="M 560 195 C 580 200 620 202 660 200 C 700 198 740 195 780 193"
                fill="none"
                stroke="rgba(34,197,94,0.15)"
                strokeWidth="1"
              />

              {/* Network lines between locations */}
              {[
                { x1: 505, y1: 120, x2: 535, y2: 160 },
                { x1: 535, y1: 160, x2: 580, y2: 165 },
                { x1: 580, y1: 165, x2: 650, y2: 160 },
                { x1: 650, y1: 160, x2: 730, y2: 158 },
                { x1: 730, y1: 158, x2: 820, y2: 152 },
                { x1: 820, y1: 152, x2: 950, y2: 148 },
                { x1: 950, y1: 148, x2: 1060, y2: 145 },
                { x1: 535, y1: 160, x2: 560, y2: 175 },
                { x1: 560, y1: 175, x2: 650, y2: 172 },
                { x1: 505, y1: 120, x2: 498, y2: 105 },
              ].map((line, idx) => (
                <line
                  key={`line-${line.x1}-${line.y1}`}
                  x1={line.x1}
                  y1={line.y1}
                  x2={line.x2}
                  y2={line.y2}
                  stroke="#22c55e"
                  strokeWidth="1"
                  strokeDasharray="6 4"
                  strokeOpacity="0.4"
                  style={{
                    animation: `lineDash ${3 + (idx % 4) * 0.7}s ease-in-out infinite`,
                    animationDelay: `${idx * 0.4}s`,
                  }}
                />
              ))}

              {/* Heatmap glows around pin clusters */}
              {[
                { cx: 505, cy: 120, r: 45 },
                { cx: 535, cy: 162, r: 38 },
                { cx: 660, cy: 160, r: 42 },
                { cx: 850, cy: 152, r: 40 },
                { cx: 1060, cy: 145, r: 35 },
              ].map((h, idx) => (
                <circle
                  key={`heat-${h.cx}-${h.cy}`}
                  cx={h.cx}
                  cy={h.cy}
                  r={h.r}
                  fill="url(#heatGlow)"
                  style={{
                    animation: `heatPulse ${2.5 + (idx % 3) * 0.5}s ease-in-out infinite`,
                    animationDelay: `${idx * 0.3}s`,
                  }}
                />
              ))}

              {/* Location pins */}
              {[
                { cx: 505, cy: 120 }, // Manhattan
                { cx: 522, cy: 142 }, // Lower Manhattan
                { cx: 535, cy: 160 }, // Brooklyn
                { cx: 548, cy: 155 }, // Queens
                { cx: 580, cy: 165 }, // Howard Beach area
                { cx: 650, cy: 160 }, // Long Island west
                { cx: 700, cy: 158 }, // Freeport/Lynbrook
                { cx: 750, cy: 155 }, // Massapequa
                { cx: 820, cy: 152 }, // Long Beach / Port Jeff area
                { cx: 900, cy: 148 }, // Sound Beach
                { cx: 950, cy: 146 }, // Stony Brook
                { cx: 1000, cy: 144 }, // Port Jefferson
                { cx: 1060, cy: 143 }, // Far east LI
              ].map((pin, idx) => (
                <g key={`pin-${pin.cx}-${pin.cy}`} filter="url(#strongGlow)">
                  <circle
                    cx={pin.cx}
                    cy={pin.cy}
                    r="5"
                    fill="#22c55e"
                    opacity="0.95"
                    style={{
                      animation: `pinPulse ${1.8 + (idx % 5) * 0.3}s ease-in-out infinite`,
                      animationDelay: `${idx * 0.2}s`,
                    }}
                  />
                  <circle
                    cx={pin.cx}
                    cy={pin.cy}
                    r="10"
                    fill="#22c55e"
                    opacity="0.15"
                  />
                </g>
              ))}
            </svg>
          </div>

          {/* ── SECTION CONTENT ── */}
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              padding: "4rem 1.5rem 0",
              position: "relative",
              zIndex: 2,
            }}
          >
            {/* Heading block */}
            <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <p
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "#22c55e",
                  marginBottom: 16,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    width: 32,
                    height: 1,
                    background:
                      "linear-gradient(to right, transparent, #22c55e)",
                  }}
                />
                SERVING LONG ISLAND &amp; NYC
                <span
                  style={{
                    display: "inline-block",
                    width: 32,
                    height: 1,
                    background:
                      "linear-gradient(to left, transparent, #22c55e)",
                  }}
                />
              </p>
              <h2
                style={{
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  fontWeight: 900,
                  color: "#ffffff",
                  marginBottom: 16,
                  lineHeight: 1.1,
                  letterSpacing: "-0.02em",
                  textShadow: "0 2px 20px rgba(0,0,0,0.5)",
                }}
              >
                Local Public Adjusters{" "}
                <span
                  style={{
                    color: "#22c55e",
                    textShadow: "0 0 30px rgba(34,197,94,0.4)",
                  }}
                >
                  Near You
                </span>
              </h2>
              <p
                style={{
                  color: "#94a3b8",
                  fontSize: 16,
                  maxWidth: 520,
                  margin: "0 auto",
                  lineHeight: 1.7,
                  fontWeight: 400,
                }}
              >
                Local adjusters available across Long Island, Queens, Brooklyn
                &amp; Manhattan.
              </p>
            </div>

            {/* Coverage Cards */}
            <div className="coverage-cards-grid">
              {[
                {
                  title: "Long Island",
                  items: [
                    "Centereach",
                    "Freeport",
                    "Long Beach",
                    "Lynbrook",
                    "Massapequa",
                    "Port Jefferson",
                    "Sound Beach",
                    "Stony Brook",
                  ],
                },
                {
                  title: "Queens",
                  items: [
                    "Broad Channel",
                    "Howard Beach",
                    "Jamaica",
                    "Ozone Park",
                    "Rockaway Park",
                    "Springfield Gardens",
                    "St. Albans",
                    "Woodhaven",
                  ],
                },
                {
                  title: "Brooklyn",
                  items: [
                    "Bergen Beach",
                    "Canarsie",
                    "Coney Island",
                    "Gerritsen Beach",
                    "Gravesend",
                    "Mill Basin",
                    "Red Hook",
                    "Sheepshead Bay",
                  ],
                },
                {
                  title: "Manhattan",
                  items: [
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
              ].map((region) => (
                <div key={region.title} className="coverage-card">
                  {/* Subtle top glow line */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "15%",
                      right: "15%",
                      height: 1,
                      background:
                        "linear-gradient(90deg, transparent, rgba(34,197,94,0.6), transparent)",
                    }}
                  />
                  {/* Corner glow */}
                  <div
                    style={{
                      position: "absolute",
                      top: -40,
                      right: -40,
                      width: 120,
                      height: 120,
                      borderRadius: "50%",
                      background:
                        "radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)",
                      pointerEvents: "none",
                    }}
                  />

                  {/* Card header: icon + title */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 11,
                      marginBottom: 22,
                    }}
                  >
                    {/* Glowing pin icon */}
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        background: "rgba(34,197,94,0.1)",
                        border: "1px solid rgba(34,197,94,0.25)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        boxShadow: "0 0 12px rgba(34,197,94,0.2)",
                      }}
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
                          fill="#22c55e"
                          style={{ filter: "drop-shadow(0 0 4px #22c55e)" }}
                        />
                        <circle cx="12" cy="9" r="2.5" fill="#050d14" />
                      </svg>
                    </div>
                    <h3
                      style={{
                        fontSize: 17,
                        fontWeight: 800,
                        color: "#f1f5f9",
                        margin: 0,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {region.title}
                    </h3>
                  </div>

                  {/* Divider */}
                  <div
                    style={{
                      height: 1,
                      background:
                        "linear-gradient(90deg, rgba(34,197,94,0.3), rgba(34,197,94,0.06), transparent)",
                      marginBottom: 18,
                    }}
                  />

                  {/* Neighborhood list */}
                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: 0,
                      display: "flex",
                      flexDirection: "column",
                      gap: 9,
                    }}
                  >
                    {region.items.map((name) => (
                      <li
                        key={name}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          color: "#94a3b8",
                          fontSize: 13.5,
                          fontWeight: 500,
                          lineHeight: 1.3,
                        }}
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 14 14"
                          aria-hidden="true"
                          style={{ flexShrink: 0 }}
                        >
                          <circle
                            cx="7"
                            cy="7"
                            r="3"
                            fill="#22c55e"
                            opacity="0.8"
                          />
                          <circle
                            cx="7"
                            cy="7"
                            r="5.5"
                            fill="none"
                            stroke="#22c55e"
                            strokeWidth="0.5"
                            opacity="0.3"
                          />
                        </svg>
                        {name}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Bottom CTA bar */}
            <div
              style={{
                marginTop: 48,
                background:
                  "linear-gradient(135deg, rgba(34,197,94,0.1) 0%, rgba(21,128,61,0.15) 100%)",
                border: "1px solid rgba(34,197,94,0.25)",
                borderRadius: 16,
                padding: "2rem 2.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 20,
                backdropFilter: "blur(12px)",
                boxShadow:
                  "0 4px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: "clamp(1rem, 2vw, 1.2rem)",
                    fontWeight: 800,
                    color: "#ffffff",
                    marginBottom: 4,
                    lineHeight: 1.3,
                    letterSpacing: "-0.01em",
                  }}
                >
                  Serving All of Long Island, Queens, Brooklyn &amp; Manhattan
                </p>
                <p style={{ fontSize: 14, color: "#64748b", fontWeight: 500 }}>
                  Get Your Free Claim Review — No upfront fees, we work for you.
                </p>
              </div>
              <a
                href="#contact"
                data-ocid="areas.contact.button"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background:
                    "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: 15,
                  padding: "14px 28px",
                  borderRadius: 10,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  boxShadow: "0 4px 20px rgba(34,197,94,0.35)",
                  transition: "transform 0.15s, box-shadow 0.15s",
                  letterSpacing: "0.01em",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform =
                    "translateY(-2px)";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 8px 28px rgba(34,197,94,0.5)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.transform =
                    "translateY(0)";
                  (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                    "0 4px 20px rgba(34,197,94,0.35)";
                }}
              >
                Start Free Review
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* ── KEY BENEFITS ── */}
        <section style={{ background: "#fff", padding: "5rem 1.5rem" }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            {/* Header */}
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#22c55e",
                  marginBottom: 10,
                }}
              >
                What We Provide
              </p>
              <h2
                style={{
                  fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                  fontWeight: 900,
                  color: "#111827",
                  marginBottom: 14,
                  lineHeight: 1.15,
                }}
              >
                Key <span style={{ color: "#22c55e" }}>Benefits</span>
              </h2>
              <p
                style={{
                  color: "#6b7280",
                  fontSize: 16,
                  maxWidth: 560,
                  margin: "0 auto",
                  lineHeight: 1.65,
                }}
              >
                From the moment disaster strikes to your final settlement, we
                provide full-spectrum support every step of the way.
              </p>
            </div>

            {/* Cards */}
            <div
              className="key-benefits-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 24,
              }}
            >
              {[
                {
                  icon: (
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <polyline
                        points="9 22 9 12 15 12 15 22"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ),
                  label: "Temporary Relocation Help",
                  desc: "We coordinate emergency housing so your family stays safe and comfortable while repairs are underway.",
                },
                {
                  icon: (
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <rect
                        x="2"
                        y="3"
                        width="20"
                        height="14"
                        rx="2"
                        stroke="#22c55e"
                        strokeWidth="2"
                      />
                      <path
                        d="M8 21h8M12 17v4"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M7 9l3 3 5-5"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ),
                  label: "Re-building Support",
                  desc: "Our network of trusted contractors and restoration specialists ensures your property is fully restored.",
                },
                {
                  icon: (
                    <svg
                      width="36"
                      height="36"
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
                      />
                      <path
                        d="M9 12l2 2 4-4"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ),
                  label: "Legal Counsel Referral",
                  desc: "When claims turn complex, we connect you with top insurance attorneys who fight for your rights.",
                },
                {
                  icon: (
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ),
                  label: "Remediation Assistance",
                  desc: "We oversee mold, smoke, and water remediation to ensure all damage is properly documented and resolved.",
                },
              ].map((benefit) => (
                <div
                  key={benefit.label}
                  style={{
                    background: "#fff",
                    borderRadius: 16,
                    padding: "2.25rem 1.75rem",
                    boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
                    border: "1px solid #e5e7eb",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    transition: "box-shadow 0.2s, transform 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 8px 32px rgba(34,197,94,0.18)";
                    (e.currentTarget as HTMLDivElement).style.transform =
                      "translateY(-4px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                      "0 2px 16px rgba(0,0,0,0.07)";
                    (e.currentTarget as HTMLDivElement).style.transform =
                      "translateY(0)";
                  }}
                >
                  {/* Icon circle */}
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: "50%",
                      background: "#f0fdf4",
                      border: "2px solid #bbf7d0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    {benefit.icon}
                  </div>
                  {/* Label */}
                  <h3
                    style={{
                      fontSize: 17,
                      fontWeight: 800,
                      color: "#111827",
                      margin: 0,
                      lineHeight: 1.3,
                    }}
                  >
                    {benefit.label}
                  </h3>
                  {/* Desc */}
                  <p
                    style={{
                      color: "#6b7280",
                      fontSize: 14,
                      lineHeight: 1.7,
                      margin: 0,
                      flexGrow: 1,
                    }}
                  >
                    {benefit.desc}
                  </p>
                  {/* Green accent bottom line */}
                  <div
                    style={{
                      height: 3,
                      background: "linear-gradient(90deg, #22c55e, #16a34a)",
                      borderRadius: 2,
                      marginTop: 8,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ARE YOU FILING A FIRE OR WATER DAMAGE CLAIM? ── */}
        <section
          id="about"
          style={{
            background: "#f3f4f6",
            padding: "5rem 1.5rem",
          }}
        >
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
            }}
          >
            {/* Two-column layout: left = content, right = image */}
            <div
              className="fire-water-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "4rem",
                alignItems: "center",
              }}
            >
              {/* Left: headline + copy + checklist + CTAs */}
              <div>
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    textTransform: "uppercase",
                    color: "#16a34a",
                    marginBottom: 12,
                  }}
                >
                  Claim Assistance
                </p>
                <h2
                  style={{
                    fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                    fontWeight: 900,
                    color: "#0c141d",
                    marginBottom: 20,
                    lineHeight: 1.2,
                  }}
                >
                  Are You Filing a{" "}
                  <span style={{ color: "#16a34a" }}>Fire or Water</span> Damage
                  Claim?
                </h2>
                <p
                  style={{
                    color: "#475569",
                    fontSize: 16,
                    lineHeight: 1.75,
                    marginBottom: 18,
                  }}
                >
                  Fire and water damage can seriously affect your comfort and
                  safety. With public adjusters from{" "}
                  <strong style={{ color: "#0c141d" }}>1800Adjusters™</strong>,
                  you can easily have your damage insurance claim resolved in
                  your favor.
                </p>
                <p
                  style={{
                    color: "#475569",
                    fontSize: 16,
                    lineHeight: 1.75,
                    marginBottom: 18,
                  }}
                >
                  We offer commercial and residential services across{" "}
                  <strong style={{ color: "#0c141d" }}>Long Island</strong>,{" "}
                  <strong style={{ color: "#0c141d" }}>Brooklyn</strong>, and{" "}
                  <strong style={{ color: "#0c141d" }}>Manhattan</strong>, and
                  handle cases of any scale and complexity.
                </p>
                <p
                  style={{
                    color: "#475569",
                    fontSize: 16,
                    lineHeight: 1.75,
                    marginBottom: 32,
                  }}
                >
                  During your fire or water damage claim, we will provide
                  comprehensive inspections of your property to assess the
                  damage, filing paperwork quickly so that you can make repairs
                  before more damage is caused.
                </p>
              </div>

              {/* Right: fire/damage image */}
              <div style={{ position: "relative", lineHeight: 0 }}>
                <img
                  src="/assets/generated/house-fire-damage.dim_800x600.jpg"
                  alt="House fire and property damage representing insurance claim situation"
                  style={{
                    width: "100%",
                    height: 480,
                    borderRadius: 16,
                    display: "block",
                    objectFit: "cover",
                    objectPosition: "center",
                    boxShadow: "0 16px 48px rgba(0,0,0,0.18)",
                  }}
                />
                {/* Subtle overlay badge */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 20,
                    left: 20,
                    background: "rgba(0,0,0,0.72)",
                    backdropFilter: "blur(8px)",
                    borderRadius: 10,
                    padding: "10px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: "#22c55e",
                      boxShadow: "0 0 8px rgba(34,197,94,0.7)",
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      color: "#fff",
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  >
                    Available 24/7 — Call 1-800-235-8783
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CONTACT US FOR EXPERT CLAIM HELP ── */}
        <section
          id="expert-claim-help"
          style={{
            background: "#ffffff",
            padding: "5rem 1.5rem",
          }}
        >
          <style>{`
            @keyframes pulse-dot {
              0%, 100% { opacity: 1; transform: scale(1); }
              50% { opacity: 0.6; transform: scale(1.4); }
            }
            .expert-claim-two-col {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 3.5rem;
              align-items: stretch;
            }
            .expert-claim-list-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 10px 16px;
            }
            @media (max-width: 768px) {
              .expert-claim-two-col {
                grid-template-columns: 1fr;
                gap: 2rem;
              }
              .expert-claim-list-grid {
                grid-template-columns: 1fr;
              }
            }
          `}</style>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div className="expert-claim-two-col">
              {/* Left: stock photo */}
              <div
                style={{
                  borderRadius: 16,
                  overflow: "hidden",
                  boxShadow: "0 8px 40px rgba(0,0,0,0.13)",
                  position: "relative",
                  alignSelf: "stretch",
                  minHeight: 300,
                }}
              >
                <img
                  src="/assets/generated/contact-adjuster-woman.dim_600x500.jpg"
                  alt="Professional female public adjuster reviewing insurance claim documents"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center top",
                    display: "block",
                    position: "absolute",
                    inset: 0,
                  }}
                />
              </div>

              {/* Right: content */}
              <div style={{ paddingTop: 8 }}>
                {/* Small label */}
                <p
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#16a34a",
                    marginBottom: 12,
                  }}
                >
                  CLAIM HELP
                </p>

                {/* Heading */}
                <h2
                  style={{
                    fontSize: "clamp(1.75rem, 3vw, 2.4rem)",
                    fontWeight: 900,
                    color: "#0c141d",
                    marginBottom: 16,
                    lineHeight: 1.2,
                  }}
                >
                  Contact Us for Expert{" "}
                  <span style={{ color: "#16a34a" }}>Claim Help</span>
                </h2>

                {/* Tagline */}
                <p
                  style={{
                    color: "#475569",
                    fontSize: 16,
                    lineHeight: 1.75,
                    marginBottom: 24,
                  }}
                >
                  Don't settle for less than you deserve. Let{" "}
                  <strong style={{ color: "#0c141d" }}>1800Adjusters™</strong>{" "}
                  fight for your rights and maximize your insurance payout
                  today!
                </p>

                {/* 24/7 availability badge */}
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 9,
                    background: "#f0fdf4",
                    border: "1.5px solid #bbf7d0",
                    borderRadius: 999,
                    padding: "8px 20px",
                    marginBottom: 28,
                  }}
                >
                  <div
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      background: "#22c55e",
                      boxShadow: "0 0 8px rgba(34,197,94,0.7)",
                      animation: "pulse-dot 1.8s ease-in-out infinite",
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      color: "#16a34a",
                      fontWeight: 700,
                      fontSize: 14,
                      letterSpacing: "0.02em",
                    }}
                  >
                    We are here to help! 24/7/365
                  </span>
                </div>

                {/* Phone CTA block */}
                <div
                  style={{
                    marginBottom: 28,
                    paddingBottom: 28,
                    borderBottom: "1px solid #e5e7eb",
                  }}
                >
                  <p
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#9ca3af",
                      textTransform: "uppercase",
                      letterSpacing: "0.1em",
                      marginBottom: 6,
                    }}
                  >
                    Call Toll Free
                  </p>
                  <a
                    href="tel:+18002358783"
                    data-ocid="expert-claim.call.button"
                    style={{
                      display: "inline-block",
                      textDecoration: "none",
                      lineHeight: 1.25,
                    }}
                  >
                    <span
                      style={{
                        display: "block",
                        fontSize: "clamp(1.5rem, 3vw, 2rem)",
                        fontWeight: 900,
                        color: "#16a34a",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      1-800-Adjusters
                    </span>
                    <span
                      style={{
                        display: "block",
                        fontSize: "1rem",
                        fontWeight: 600,
                        color: "#475569",
                        marginTop: 2,
                      }}
                    >
                      (1-800-235-8783)
                    </span>
                  </a>
                </div>

                {/* Claim types list — 2-column grid */}
                <ul
                  className="expert-claim-list-grid"
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: "0 0 32px",
                  }}
                >
                  {[
                    {
                      label: "Fire",
                      icon: (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          style={{ flexShrink: 0 }}
                        >
                          <path
                            d="M12 2c0 0-4 4-4 8a4 4 0 0 0 8 0c0-1.5-.5-3-1.5-4.5C14 7 13 9 12 9c-1 0-2-1-2-2.5C10 5 11 3.5 12 2z"
                            fill="#f97316"
                            stroke="#ea580c"
                            strokeWidth="0.5"
                          />
                          <path
                            d="M8.5 15.5C7 14.5 6 12.5 6 10.5c0 2.5 1.5 5 3.5 6.5"
                            stroke="#ea580c"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                          <ellipse
                            cx="12"
                            cy="19"
                            rx="5"
                            ry="2"
                            fill="#fca5a5"
                            opacity="0.5"
                          />
                        </svg>
                      ),
                    },
                    {
                      label: "Flood and Water Damage",
                      icon: (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          style={{ flexShrink: 0 }}
                        >
                          <path
                            d="M12 2C12 2 6 9 6 14a6 6 0 0 0 12 0C18 9 12 2 12 2z"
                            fill="#60a5fa"
                            stroke="#2563eb"
                            strokeWidth="1.2"
                          />
                          <path
                            d="M9 15c1 1 3 1.5 3 1.5s2-.5 3-1.5"
                            stroke="#2563eb"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      ),
                    },
                    {
                      label: "Frozen Pipes",
                      icon: (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          style={{ flexShrink: 0 }}
                        >
                          <rect
                            x="10"
                            y="3"
                            width="4"
                            height="18"
                            rx="2"
                            fill="#bae6fd"
                            stroke="#0284c7"
                            strokeWidth="1.2"
                          />
                          <path
                            d="M7 8h10M7 12h10M7 16h10"
                            stroke="#0ea5e9"
                            strokeWidth="1"
                            strokeDasharray="2 2"
                          />
                          <path
                            d="M5 6l2 2M19 6l-2 2M5 18l2-2M19 18l-2-2"
                            stroke="#7dd3fc"
                            strokeWidth="1.2"
                            strokeLinecap="round"
                          />
                        </svg>
                      ),
                    },
                    {
                      label: "Smoke Damage",
                      icon: (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          style={{ flexShrink: 0 }}
                        >
                          <path
                            d="M8 20c0 0 1-4 4-4s4 4 4 4"
                            stroke="#6b7280"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M10 16c0 0 .5-3 2-5s1.5-4 .5-5"
                            stroke="#9ca3af"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M14 16c0 0 1-2 2-3s2-3 1-5"
                            stroke="#9ca3af"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                          <path
                            d="M6 20h12"
                            stroke="#374151"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      ),
                    },
                    {
                      label: "Business Interruption",
                      icon: (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          style={{ flexShrink: 0 }}
                        >
                          <rect
                            x="2"
                            y="7"
                            width="20"
                            height="14"
                            rx="2"
                            stroke="#16a34a"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"
                            stroke="#16a34a"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M12 12v4M10 14h4"
                            stroke="#22c55e"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      ),
                    },
                    {
                      label: "Homeowners Insurance Claims",
                      icon: (
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          aria-hidden="true"
                          style={{ flexShrink: 0 }}
                        >
                          <path
                            d="M3 12L12 3l9 9"
                            stroke="#16a34a"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M5 10v9a1 1 0 0 0 1 1h4v-5h4v5h4a1 1 0 0 0 1-1v-9"
                            stroke="#16a34a"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ),
                    },
                  ].map((claimType) => (
                    <li
                      key={claimType.label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 9,
                        color: "#1e293b",
                        fontSize: 15,
                        fontWeight: 600,
                        padding: "6px 0",
                      }}
                    >
                      {claimType.icon}
                      {claimType.label}
                    </li>
                  ))}
                </ul>

                {/* Schedule CTA button */}
                <a
                  href="#contact"
                  data-ocid="expert-claim.schedule.button"
                  style={{
                    display: "block",
                    textAlign: "center",
                    background:
                      "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: 17,
                    padding: "18px 32px",
                    borderRadius: 12,
                    textDecoration: "none",
                    boxShadow: "0 6px 24px rgba(34,197,94,0.38)",
                    letterSpacing: "0.01em",
                    transition: "transform 0.15s ease, box-shadow 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.transform =
                      "translateY(-2px)";
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                      "0 10px 30px rgba(34,197,94,0.48)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.transform =
                      "translateY(0)";
                    (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                      "0 6px 24px rgba(34,197,94,0.38)";
                  }}
                >
                  Schedule an Inspection
                </a>
              </div>
            </div>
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
          .testimonials-grid { grid-template-columns: 1fr !important; }
          .how-it-works-row { flex-direction: column !important; align-items: stretch !important; }
          .how-it-works-grid { grid-template-columns: 1fr !important; }
          .step-connector { display: none !important; }
          .areas-grid { grid-template-columns: 1fr !important; }
          .areas-columns { grid-template-columns: repeat(2, 1fr) !important; }
          .key-benefits-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .contact-grid { grid-template-columns: 1fr !important; }
          .fire-water-grid { grid-template-columns: 1fr !important; }
          .expert-claim-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 769px) {
          .mobile-nav { display: none !important; }
        }
      `}</style>
    </div>
  );
}
