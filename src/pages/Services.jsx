import { useState } from "react";
import "./Services.css";

/* ─────────────────────────────────────────
   SERVICES DATA
───────────────────────────────────────── */
const CATEGORIES = [
  {
    id: "men",
    label: "Men's Tailoring",
    desc: "Custom tailored shirts, trousers, suits & blazers crafted to your precise measurements.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="cat-tab-icon">
        <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
      </svg>
    ),
    items: [
      {
        name: "Shirt Stitching",
        desc: "Formal, casual & party shirts stitched to your exact body measurements. Any fabric, any collar style.",
        price: "₹250 – ₹500",
        tags: ["Formal", "Casual", "Party Wear"],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" />
          </svg>
        ),
      },
      {
        name: "Pant Stitching",
        desc: "Comfortable, well-fitted pants — office trousers, jeans-style, or casual. Perfect length & waist every time.",
        price: "₹300 – ₹600",
        tags: ["Office Wear", "Casual", "Slim Fit"],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2v6h12V2" />
            <path d="M6 8 4 22h6l2-9 2 9h6L18 8" />
          </svg>
        ),
      },
      {
        name: "Suit / Blazer",
        desc: "Premium suit & blazer stitching with perfect shoulder, chest & length fitting. Wedding & formal occasions.",
        price: "₹1,200 – ₹3,000",
        tags: ["Wedding", "Formal", "Party"],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="m3 4 9 9 9-9" />
            <path d="M12 13v9" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "women",
    label: "Women's Tailoring",
    desc: "Designer blouses, salwar suits, and bridal couture tailored with elegance and finesse.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="cat-tab-icon">
        <path d="M6 3h12l2 6-4 2v10H8V11L4 9l2-6Z" />
        <path d="m10 3 2 4 2-4" />
      </svg>
    ),
    items: [
      {
        name: "Blouse Stitching",
        desc: "Saree blouses in all styles — back neck, sleeves, embroidery & designer cuts. Perfect fitting guaranteed.",
        price: "₹200 – ₹600",
        tags: ["Saree Blouse", "Designer", "Bridal"],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 3h12l2 6-4 2v10H8V11L4 9l2-6Z" />
            <path d="m10 3 2 4 2-4" />
          </svg>
        ),
      },
      {
        name: "Churidar / Salwar Suit",
        desc: "Churidar, patiyala & Anarkali suits stitched with precision. Dupatta & lining included if needed.",
        price: "₹350 – ₹800",
        tags: ["Churidar", "Salwar", "Anarkali"],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ),
      },
      {
        name: "Lehenga / Bridal Wear",
        desc: "Designer lehenga, skirts & bridal outfits stitched with care. We match your design exactly.",
        price: "₹800 – ₹4,000",
        tags: ["Bridal", "Wedding", "Designer"],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "alterations",
    label: "Alterations & Repairs",
    desc: "Precision size adjustments, length alteration, seam fixes, and zipper replacements.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="cat-tab-icon">
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <line x1="20" y1="4" x2="8.12" y2="15.88" />
        <line x1="14.47" y1="14.48" x2="20" y2="20" />
        <line x1="8.12" y1="8.12" x2="12" y2="12" />
      </svg>
    ),
    items: [
      {
        name: "Size Fixing",
        desc: "Loosen or tighten any outfit — shirts, pants, blouses, suits. We resize while keeping the original look.",
        price: "₹80 – ₹300",
        tags: ["Resize", "Waist", "Length"],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21.3 8.7 8.7 21.3a2.4 2.4 0 0 1-3.4 0L2.7 18.7a2.4 2.4 0 0 1 0-3.4L15.3 2.7a2.4 2.4 0 0 1 3.4 0l2.6 2.6a2.4 2.4 0 0 1 0 3.4Z" />
            <path d="m7.5 10.5 2 2" />
            <path d="m10.5 7.5 2 2" />
            <path d="m13.5 4.5 2 2" />
          </svg>
        ),
      },
      {
        name: "Repair & Stitching",
        desc: "Broken zip, torn seam, loose buttons, torn collar — quick repair done same or next day.",
        price: "₹50 – ₹200",
        tags: ["Zip Fix", "Seam Repair", "Buttons"],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 12h8" />
            <path d="M12 8v8" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "uniform",
    label: "Uniform Stitching",
    desc: "School and corporate uniform stitching with quality fabric handling and bulk discount options.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="cat-tab-icon">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    items: [
      {
        name: "School Uniform",
        desc: "Shirts, pants, skirts & pinafores for school children. Bulk orders accepted with discounts.",
        price: "₹150 – ₹350",
        tags: ["School", "Kids", "Bulk Orders"],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="m4 6 8-4 8 4" />
            <path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2" />
            <path d="M14 22v-4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v4" />
            <path d="M18 5v17" />
            <path d="M6 5v17" />
          </svg>
        ),
      },
      {
        name: "Office / Corporate Uniform",
        desc: "Smart office uniforms — shirts, trousers, aprons & blazers with your company logo & color.",
        price: "₹400 – ₹1,200",
        tags: ["Corporate", "Office", "Bulk"],
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect width="16" height="20" x="4" y="2" rx="2" />
            <path d="M9 22v-4h6v4" />
            <path d="M8 6h.01" />
            <path d="M16 6h.01" />
            <path d="M12 6h.01" />
            <path d="M12 10h.01" />
            <path d="M12 14h.01" />
            <path d="M16 10h.01" />
            <path d="M16 14h.01" />
            <path d="M8 10h.01" />
            <path d="M8 14h.01" />
          </svg>
        ),
      },
    ],
  },
];

const PHONE_NUMBER = "919360974975";
const EMAIL_ADDRESS = "praveenprabha387@gmail.com";

/* ─────────────────────────────────────────
   COMPONENT
───────────────────────────────────────── */
export default function Services() {
  const [activeTab, setActiveTab] = useState("men");

  const handleWhatsApp = (itemName) => {
    const msg = `Hi! I'm interested in *${itemName}* at Rex Tailors. Please share more details.`;
    window.open(`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  };

  const activeCategory = CATEGORIES.find((c) => c.id === activeTab) || CATEGORIES[0];

  return (
    <div className="services-page">

      {/* ── 1. HERO SECTION ──────────────────── */}
      <section className="services-hero">
        <div className="services-hero__container">
          <span className="services-hero__badge">OUR SERVICES</span>
          <h1 className="services-hero__title">Tailoring Crafted Around You.</h1>
          <div className="services-hero__divider" />
          <p className="services-hero__sub">
            From everyday essentials to special occasions, we create carefully tailored
            garments with precise fitting and attention to detail.
          </p>
        </div>
      </section>

      {/* ── 2. TAB BAR ───────────────────────── */}
      <div className="services-tab-wrapper">
        <div className="services-container">
          <div className="services-tab-bar" role="tablist">
            {CATEGORIES.map((cat) => {
              const isActive = activeTab === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  className={`services-tab-btn ${isActive ? "services-tab-btn--active" : ""}`}
                  onClick={() => setActiveTab(cat.id)}
                >
                  <span className="services-tab-icon">{cat.icon}</span>
                  <span className="services-tab-label">{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── 3. CATEGORY CONTENT ──────────────── */}
      <main className="services-content">
        <div className="services-container">

          {/* Category Banner */}
          <div className="services-cat-banner">
            <div className="services-cat-banner__left">
              <span className="services-cat-banner__tag">CATEGORY SPOTLIGHT</span>
              <h2 className="services-cat-banner__title">{activeCategory.label}</h2>
              <p className="services-cat-banner__desc">{activeCategory.desc}</p>
            </div>
            <div className="services-cat-banner__right">
              <span className="services-cat-banner__count">
                {activeCategory.items.length} {activeCategory.items.length === 1 ? "Service" : "Services"} Available
              </span>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="services-grid">
            {activeCategory.items.map((item, index) => (
              <div key={index} className="service-card">

                {/* Card Top Banner / Visual Area */}
                <div className="service-card__banner">
                  <div className="service-card__icon-box">
                    {item.icon}
                  </div>
                  <span className="service-card__category-indicator">{activeCategory.label}</span>
                </div>

                {/* Card Body */}
                <div className="service-card__body">
                  <h3 className="service-card__title">{item.name}</h3>
                  <p className="service-card__desc">{item.desc}</p>

                  {/* Tags */}
                  <div className="service-card__tag-row">
                    {item.tags.map((tag, ti) => (
                      <span key={ti} className="service-card__tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Price Box */}
                  <div className="service-card__price-row">
                    <span className="service-card__price-label">Price Range</span>
                    <span className="service-card__price">{item.price}</span>
                  </div>

                  {/* WhatsApp Action Button */}
                  <button
                    className="service-card__wa-btn"
                    onClick={() => handleWhatsApp(item.name)}
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" className="btn-icon">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.122 1.528 5.855L.057 23.714a.5.5 0 0 0 .63.63l5.859-1.471A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 0 1-5.003-1.367l-.358-.213-3.718.934.934-3.718-.213-.358A9.8 9.8 0 0 1 2.182 12C2.182 6.565 6.565 2.182 12 2.182S21.818 6.565 21.818 12 17.435 21.818 12 21.818z" />
                    </svg>
                    <span>Enquire on WhatsApp</span>
                  </button>
                </div>

              </div>
            ))}
          </div>

          {/* Pricing Disclaimer Note */}
          <div className="services-note">
            <div className="services-note__icon-wrap">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="20" height="20">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
            </div>
            <div className="services-note__content">
              <h4 className="services-note__title">Prices may vary based on fabric & design complexity</h4>
              <p className="services-note__text">
                Final price is confirmed after seeing your fabric & design. WhatsApp us for a free quote — we'll get back in minutes!
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* ── 4. BOTTOM CONTACT CTA ─────────────── */}
      <section className="services-cta">
        <div className="services-cta__container">
          <span className="services-cta__tag">GET IN TOUCH</span>
          <h2 className="services-cta__title">Need A Custom Fit?</h2>
          <div className="services-gold-line services-gold-line--center" />
          <p className="services-cta__sub">
            Have a tailoring requirement or want to know more about our services? Get in touch with Rex Tailors.
          </p>

          <div className="services-cta__buttons">
            <a
              href={`tel:+${PHONE_NUMBER}`}
              className="services-cta__btn services-cta__btn--call"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>Call Us</span>
            </a>

            <a
              href={`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent("Hi Rex Tailors, I would like to enquire about custom stitching.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="services-cta__btn services-cta__btn--whatsapp"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.122 1.528 5.855L.057 23.714a.5.5 0 0 0 .63.63l5.859-1.471A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 0 1-5.003-1.367l-.358-.213-3.718.934.934-3.718-.213-.358A9.8 9.8 0 0 1 2.182 12C2.182 6.565 6.565 2.182 12 2.182S21.818 6.565 21.818 12 17.435 21.818 12 21.818z" />
              </svg>
              <span>WhatsApp Us</span>
            </a>

            <a
              href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent("Services Enquiry - Rex Tailors")}`}
              className="services-cta__btn services-cta__btn--email"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
