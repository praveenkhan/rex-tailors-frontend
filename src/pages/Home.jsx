import { Link } from 'react-router-dom';
import './Home.css';

/* ── Service card data ──────────────────── */
const SERVICES = [
  {
    id: 'shirt',
    icon: '👔',
    title: 'Shirt Tailoring',
    desc: 'Perfectly fitted shirts, casual or formal, crafted to your exact measurements.',
  },
  {
    id: 'pant',
    icon: '👖',
    title: 'Pant Tailoring',
    desc: 'Trousers and pants with precise inseam, waist, and break — flawlessly finished.',
  },
  {
    id: 'suit',
    icon: '🤵',
    title: 'Suit & Blazer',
    desc: 'Custom-cut suits and blazers for weddings, events, or daily authority.',
  },
  {
    id: 'ladies',
    icon: '👗',
    title: 'Ladies Tailoring',
    desc: 'Elegant dresses, kurtas, and salwars stitched with care and refined detail.',
  },
  {
    id: 'blouse',
    icon: '🪡',
    title: 'Blouse Stitching',
    desc: 'Saree blouses crafted with intricate fits — designer neck, sleeve styles, and more.',
  },
  {
    id: 'alter',
    icon: '✂️',
    title: 'Alterations',
    desc: 'Expert alterations and repairs to bring any garment back to a perfect fit.',
  },
];

/* ── Contact options ────────────────────── */
const CONTACTS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+91 XXXXX XXXXX',
    href: 'https://wa.me/91XXXXXXXXXX',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
        <path d="M12 0C5.373 0 0 5.373 0 12c0 2.125.555 4.122 1.528 5.855L.057 23.714a.5.5 0 0 0 .63.63l5.859-1.471A11.944 11.944 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.8 9.8 0 0 1-5.003-1.367l-.358-.213-3.718.934.934-3.718-.213-.358A9.8 9.8 0 0 1 2.182 12C2.182 6.565 6.565 2.182 12 2.182S21.818 6.565 21.818 12 17.435 21.818 12 21.818z"/>
      </svg>
    ),
  },
  {
    id: 'call',
    label: 'Call Us',
    value: '+91 XXXXX XXXXX',
    href: 'tel:+91XXXXXXXXXX',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.16 21 3 13.84 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/>
      </svg>
    ),
  },
  {
    id: 'email',
    label: 'Email Us',
    value: 'info@rextailors.com',
    href: 'mailto:info@rextailors.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>
    ),
  },
];

export default function Home() {
  return (
    <main className="home">

      {/* ══════════════════════════════════
          1. HERO
      ══════════════════════════════════ */}
      <section className="hero">
        <div className="hero__overlay" />

        <div className="container hero__content">
          {/* Text side */}
          <div className="hero__text">
            <p className="section-label hero__label">Premium Tailoring</p>
            <h1 className="hero__heading">
              Tailoring That Fits<br />Your Style.
            </h1>
            <p className="hero__sub">
              Custom tailoring crafted with precision, quality,
              and attention to every detail.
            </p>
            <div className="hero__cta">
              <Link to="/services" className="btn-primary">Explore Services</Link>
              <Link to="/our-work" className="btn-outline light">View Our Work</Link>
            </div>
          </div>

          {/* Image side */}
          <div className="hero__image-wrap">
            <img
              src="/hero-tailoring.png"
              alt="Rex Tailors — premium craftsmanship"
              className="hero__image"
            />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hero__scroll">
          <span />
        </div>
      </section>

      {/* ══════════════════════════════════
          2. ABOUT PREVIEW
      ══════════════════════════════════ */}
      <section className="about-preview">
        <div className="container about-preview__inner">
          <div className="about-preview__deco" aria-hidden="true">
            <div className="deco-line" />
            <span className="deco-scissors">✂</span>
            <div className="deco-line" />
          </div>

          <div className="about-preview__content">
            <p className="section-label">Our Story</p>
            <h2 className="section-heading about-preview__heading">REX TAILORS</h2>
            <p className="about-preview__tagline">
              Where craftsmanship meets personal style.
            </p>
            <div className="gold-divider" />
            <p className="about-preview__body">
              At Rex Tailors, we create garments with a focus on precise fitting, quality stitching,
              and timeless style. Every piece is carefully crafted to reflect the individual wearing it.
            </p>
            <Link to="/about" className="btn-outline about-preview__btn">Know More →</Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          3. SERVICES PREVIEW
      ══════════════════════════════════ */}
      <section className="services-preview">
        <div className="container">
          <div className="services-preview__header">
            <p className="section-label">What We Do</p>
            <h2 className="section-heading">Our Tailoring Services</h2>
          </div>

          <div className="services-preview__grid">
            {SERVICES.map((s) => (
              <div key={s.id} className="service-card">
                <div className="service-card__icon">{s.icon}</div>
                <h3 className="service-card__title">{s.title}</h3>
                <p className="service-card__desc">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="services-preview__footer">
            <Link to="/services" className="btn-outline">Explore Services →</Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          4. CONTACT CTA
      ══════════════════════════════════ */}
      <section className="cta-section">
        <div className="container cta-section__inner">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-heading light">Looking For The Perfect Fit?</h2>
          <p className="cta-section__sub">
            Have a requirement or want to know more about our tailoring services?
            Get in touch with us.
          </p>

          <div className="cta-section__contacts">
            {CONTACTS.map((c) => (
              <a key={c.id} href={c.href} className="contact-card" target={c.id === 'whatsapp' ? '_blank' : undefined} rel="noreferrer">
                <span className="contact-card__icon">{c.icon}</span>
                <span className="contact-card__label">{c.label}</span>
                <span className="contact-card__value">{c.value}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}