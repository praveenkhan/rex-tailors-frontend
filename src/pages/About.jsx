import tailorImg from '../assets/tailor_hero.png';
import './About.css';

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const APPROACH_CARDS = [
  {
    number: "01",
    title: "Precision Fit",
    desc: "Careful measurements and attention to proportion help create a fit that feels truly personal.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="approach-card__icon">
        <path d="M21.3 8.7 8.7 21.3a2.4 2.4 0 0 1-3.4 0L2.7 18.7a2.4 2.4 0 0 1 0-3.4L15.3 2.7a2.4 2.4 0 0 1 3.4 0l2.6 2.6a2.4 2.4 0 0 1 0 3.4Z" />
        <path d="m7.5 10.5 2 2" />
        <path d="m10.5 7.5 2 2" />
        <path d="m13.5 4.5 2 2" />
        <path d="m4.5 13.5 2 2" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Quality Craftsmanship",
    desc: "Every garment is finished with care, from stitching and structure to the smallest details.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="approach-card__icon">
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <line x1="20" y1="4" x2="8.12" y2="15.88" />
        <line x1="14.47" y1="14.48" x2="20" y2="20" />
        <line x1="8.12" y1="8.12" x2="12" y2="12" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Personal Style",
    desc: "Your preferences and style guide the design, fit, and finishing of every garment.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="approach-card__icon">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Attention To Detail",
    desc: "We believe the difference is in the details, so every part of the garment receives careful attention.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="approach-card__icon">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
      </svg>
    ),
  },
];

const WHY_POINTS = [
  "Made for your fit",
  "Tailored to your style",
  "Careful craftsmanship",
  "Attention to detail",
  "Professional service",
];

const PHONE_NUMBER = "919360974975";
const PHONE_DISPLAY = "+91 93609 74975";
const EMAIL_ADDRESS = "praveenprabha387@gmail.com";

/* ─────────────────────────────────────────
   COMPONENT
───────────────────────────────────────── */
export default function About() {
  return (
    <main className="about-page">

      {/* ── SECTION 1: ABOUT HERO ────────────── */}
      <section className="about-hero">
        <div className="about-hero__container">
          <span className="about-hero__label">ABOUT REX TAILORS</span>
          <h1 className="about-hero__heading">
            Crafted With Precision.<br />Designed Around You.
          </h1>
          <div className="about-hero__divider" />
          <p className="about-hero__sub">
            At Rex Tailors, we believe great clothing begins with the perfect fit,
            thoughtful craftsmanship, and attention to every detail.
          </p>
        </div>
      </section>

      {/* ── SECTION 2: WHO WE ARE ────────────── */}
      <section className="about-story">
        <div className="about-container">
          <div className="about-story__grid">

            {/* Left: Tailoring Media */}
            <div className="about-story__media">
              <div className="about-story__frame">
                <img
                  src={tailorImg}
                  alt="Rex Tailors Craftsmanship"
                  className="about-story__image"
                />
              </div>
            </div>

            {/* Right: Content */}
            <div className="about-story__content">
              <span className="about-section-label">WHO WE ARE</span>
              <h2 className="about-story__heading">
                Where Craftsmanship Meets Personal Style
              </h2>
              <div className="about-gold-line" />
              <p className="about-story__para">
                Rex Tailors is dedicated to creating well-fitted garments that reflect
                individual style, comfort, and confidence. Every piece is approached with
                care, from precise measurements to the final finishing.
              </p>
              <p className="about-story__para">
                We focus on clean tailoring, thoughtful details, and a fit that feels
                natural to the person wearing it. Our goal is simple — to create clothing
                that looks refined and feels made for you.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ── SECTION 3: OUR APPROACH ──────────── */}
      <section className="about-approach">
        <div className="about-container">
          <div className="about-approach__header">
            <span className="about-section-label">OUR METHOD</span>
            <h2 className="about-approach__heading">Our Approach</h2>
            <div className="about-gold-line about-gold-line--center" />
          </div>

          <div className="about-approach__grid">
            {APPROACH_CARDS.map((card) => (
              <div key={card.number} className="approach-card">
                <div className="approach-card__top">
                  <div className="approach-card__icon-box">
                    {card.icon}
                  </div>
                  <span className="approach-card__num">{card.number}</span>
                </div>
                <h3 className="approach-card__title">{card.title}</h3>
                <p className="approach-card__desc">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4: WHY REX TAILORS ───────── */}
      <section className="about-why">
        <div className="about-container">
          <div className="about-why__grid">

            {/* Left Header */}
            <div className="about-why__text">
              <span className="about-section-label">THE REX DIFFERENCE</span>
              <h2 className="about-why__heading">
                Why Choose<br />Rex Tailors?
              </h2>
              <div className="about-gold-line" />
              <p className="about-why__sub">
                Every stitch is guided by a commitment to perfection, bespoke fit, and timeless sophistication.
              </p>
            </div>

            {/* Right Points */}
            <div className="about-why__list-card">
              <ul className="about-why__list">
                {WHY_POINTS.map((point) => (
                  <li key={point} className="about-why__item">
                    <span className="about-why__check" aria-hidden="true">
                      <svg viewBox="0 0 20 20" fill="none" width="14" height="14">
                        <path
                          d="M4 10.5l4 4L16 6.5"
                          stroke="#c8973a"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="about-why__label">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ── SECTION 5: CONTACT CTA ───────────── */}
      <section className="about-cta">
        <div className="about-cta__container">
          <span className="about-cta__tag">GET IN TOUCH</span>
          <h2 className="about-cta__heading">Looking For The Perfect Fit?</h2>
          <div className="about-gold-line about-gold-line--center" />
          <p className="about-cta__text">
            Have a tailoring requirement or want to know more about our services? Get in touch with Rex Tailors.
          </p>

          <div className="about-cta__actions">
            <a
              href={`tel:+${PHONE_NUMBER}`}
              className="about-cta__btn about-cta__btn--call"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>Call Us</span>
            </a>

            <a
              href={`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent("Hi Rex Tailors, I have a tailoring enquiry.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="about-cta__btn about-cta__btn--whatsapp"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.122 1.528 5.855L.057 23.714a.5.5 0 0 0 .63.63l5.859-1.471A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 0 1-5.003-1.367l-.358-.213-3.718.934.934-3.718-.213-.358A9.8 9.8 0 0 1 2.182 12C2.182 6.565 6.565 2.182 12 2.182S21.818 6.565 21.818 12 17.435 21.818 12 21.818z" />
              </svg>
              <span>WhatsApp Us</span>
            </a>

            <a
              href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent("Tailoring Inquiry - Rex Tailors")}`}
              className="about-cta__btn about-cta__btn--email"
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

    </main>
  );
}
