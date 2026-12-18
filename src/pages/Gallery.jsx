import { useState } from "react";
import "./Gallery.css";

import blouseImg    from "../assets/gallery_blouse.png";
import suitImg      from "../assets/gallery_mens_suit.png";
import bridalImg    from "../assets/gallery_bridal.png";
import churidarImg  from "../assets/gallery_churidar.png";
import alterImg     from "../assets/gallery_alterations.png";
import mensImg      from "../assets/mens.jpg";
import womenImg     from "../assets/women.jpg";
import heroImg      from "../assets/tailor_hero.png";

/* ─────────────────────────────────────────
   GALLERY DATA
───────────────────────────────────────── */
const ALL = "all";

const photos = [
  {
    id: 1,
    src: suitImg,
    title: "Premium Men's Suit",
    desc: "3-piece custom formal suit — perfect chest, shoulder & length fit.",
    category: "mens",
    tag: "Men's Tailoring",
    tagColor: "#2c4666",
  },
  {
    id: 2,
    src: mensImg,
    title: "Custom Shirt Stitching",
    desc: "Formal & casual shirts stitched with precision collar & sleeve finish.",
    category: "mens",
    tag: "Men's Tailoring",
    tagColor: "#2c4666",
  },
  {
    id: 3,
    src: blouseImg,
    title: "Saree Blouse Designs",
    desc: "Silk saree blouses with back-neck design, embroidery & custom sleeve styles.",
    category: "womens",
    tag: "Women's Tailoring",
    tagColor: "#6d294a",
  },
  {
    id: 4,
    src: churidarImg,
    title: "Churidar & Anarkali Suits",
    desc: "Elegant Anarkali & churidar suits stitched in cotton, silk & georgette.",
    category: "womens",
    tag: "Women's Tailoring",
    tagColor: "#6d294a",
  },
  {
    id: 5,
    src: bridalImg,
    title: "Bridal Lehenga & Designer Wear",
    desc: "Luxurious bridal lehenga with gold zari embroidery — your dream outfit made real.",
    category: "bridal",
    tag: "Bridal / Designer",
    tagColor: "#7c4b1e",
  },
  {
    id: 6,
    src: womenImg,
    title: "Designer Women's Collection",
    desc: "Special occasion outfits — party wear, event wear & festive collections.",
    category: "womens",
    tag: "Women's Tailoring",
    tagColor: "#6d294a",
  },
  {
    id: 7,
    src: alterImg,
    title: "Alteration & Repairs",
    desc: "Size fixing, hem adjustments, zip replacement & seam repairs done with care.",
    category: "alterations",
    tag: "Alterations",
    tagColor: "#26593a",
  },
  {
    id: 8,
    src: heroImg,
    title: "Our Tailor Shop",
    desc: "Experienced tailors, premium fabrics & a passion for the perfect fit — every time.",
    category: "shop",
    tag: "Our Shop",
    tagColor: "#5a421a",
  },
];

const filters = [
  { id: ALL,          label: "All Work",           icon: "🪡" },
  { id: "mens",       label: "Men's Tailoring",     icon: "👔" },
  { id: "womens",     label: "Women's Tailoring",   icon: "👗" },
  { id: "bridal",     label: "Bridal / Designer",   icon: "💍" },
  { id: "alterations",label: "Alterations",         icon: "✂️" },
  { id: "shop",       label: "Our Shop",            icon: "🏪" },
];

/* ─────────────────────────────────────────
   COMPONENT
───────────────────────────────────────── */
export default function Gallery() {
  const [active, setActive]     = useState(ALL);
  const [lightbox, setLightbox] = useState(null);

  const visible = active === ALL ? photos : photos.filter((p) => p.category === active);

  const openLightbox  = (photo) => setLightbox(photo);
  const closeLightbox = ()      => setLightbox(null);

  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/919999999999?text=Hi!%20I%20saw%20your%20gallery%20and%20want%20to%20enquire%20about%20stitching.",
      "_blank"
    );
  };

  const navigate = (dir) => {
    if (!lightbox) return;
    const idx = visible.findIndex((p) => p.id === lightbox.id);
    const next = visible[(idx + dir + visible.length) % visible.length];
    setLightbox(next);
  };

  return (
    <div className="gallery-page">

      {/* ── HEADER ─────────────────────────────── */}
      <section className="gallery-header">
        <span className="gallery-badge">📸 Our Work</span>
        <h1 className="gallery-header__title">Gallery</h1>
        <p className="gallery-header__sub">
          Real outfits, real customers, real results.
          Every stitch is a promise of <em>perfect fit</em>.
        </p>
      </section>

      {/* ── FILTER TABS ────────────────────────── */}
      <div className="gallery-filter-bar">
        {filters.map((f) => (
          <button
            key={f.id}
            className={`gallery-filter-btn${active === f.id ? " gallery-filter-btn--active" : ""}`}
            onClick={() => setActive(f.id)}
          >
            <span>{f.icon}</span> {f.label}
          </button>
        ))}
      </div>

      {/* ── COUNT ──────────────────────────────── */}
      <p className="gallery-count">
        Showing <strong>{visible.length}</strong> photo{visible.length !== 1 ? "s" : ""}
      </p>

      {/* ── MASONRY-STYLE GRID ─────────────────── */}
      <div className="gallery-grid">
        {visible.map((photo) => (
          <div
            key={photo.id}
            className="gallery-card"
            onClick={() => openLightbox(photo)}
          >
            <div className="gallery-card__img-wrap">
              <img src={photo.src} alt={photo.title} className="gallery-card__img" />
              <div className="gallery-card__overlay">
                <span className="gallery-card__overlay-icon">🔍</span>
                <span className="gallery-card__overlay-text">View Full</span>
              </div>
            </div>
            <div className="gallery-card__body">
              <span className="gallery-tag" style={{ background: photo.tagColor }}>{photo.tag}</span>
              <h3 className="gallery-card__title">{photo.title}</h3>
              <p className="gallery-card__desc">{photo.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── LIGHTBOX ───────────────────────────── */}
      {lightbox && (
        <div className="gallery-lb-overlay" onClick={closeLightbox}>
          <div className="gallery-lb-box" onClick={(e) => e.stopPropagation()}>
            <button className="gallery-lb-close" aria-label="Close lightbox" onClick={closeLightbox}>✕</button>

            <div className="gallery-lb-media">
              <button className="gallery-lb-nav" style={{ left: 10 }} aria-label="Previous photo" onClick={() => navigate(-1)}>‹</button>
              <img className="gallery-lb-img" src={lightbox.src} alt={lightbox.title} />
              <button className="gallery-lb-nav" style={{ right: 10 }} aria-label="Next photo" onClick={() => navigate(1)}>›</button>
            </div>

            <div className="gallery-lb-info">
              <span className="gallery-tag" style={{ background: lightbox.tagColor }}>{lightbox.tag}</span>
              <h3 className="gallery-lb-title">{lightbox.title}</h3>
              <p className="gallery-lb-desc">{lightbox.desc}</p>
              <button className="gallery-lb-wa-btn" onClick={handleWhatsApp}>
                💬 Enquire on WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── BOTTOM CTA ─────────────────────────── */}
      <section className="gallery-cta">
        <div className="gallery-cta__inner">
          <h2 className="gallery-cta__title">❤️ Love What You See?</h2>
          <p className="gallery-cta__sub">
            These are made by our expert tailors — and your outfit can look just as good!
            <br />Send us a photo of your design & we'll get started.
          </p>
          <div className="gallery-cta-btns">
            <button className="gallery-cta__call-btn" onClick={() => (window.location.href = "tel:+919999999999")}>
              📞 Call Now
            </button>
            <button className="gallery-cta__wa-btn" onClick={handleWhatsApp}>
              💬 WhatsApp Your Design
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
