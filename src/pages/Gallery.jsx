import { useState } from "react";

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
    tagColor: "#1e4d8c",
  },
  {
    id: 2,
    src: mensImg,
    title: "Custom Shirt Stitching",
    desc: "Formal & casual shirts stitched with precision collar & sleeve finish.",
    category: "mens",
    tag: "Men's Tailoring",
    tagColor: "#1e4d8c",
  },
  {
    id: 3,
    src: blouseImg,
    title: "Saree Blouse Designs",
    desc: "Silk saree blouses with back-neck design, embroidery & custom sleeve styles.",
    category: "womens",
    tag: "Women's Tailoring",
    tagColor: "#8c1e5c",
  },
  {
    id: 4,
    src: churidarImg,
    title: "Churidar & Anarkali Suits",
    desc: "Elegant Anarkali & churidar suits stitched in cotton, silk & georgette.",
    category: "womens",
    tag: "Women's Tailoring",
    tagColor: "#8c1e5c",
  },
  {
    id: 5,
    src: bridalImg,
    title: "Bridal Lehenga & Designer Wear",
    desc: "Luxurious bridal lehenga with gold zari embroidery — your dream outfit made real.",
    category: "bridal",
    tag: "Bridal / Designer",
    tagColor: "#8c4a1e",
  },
  {
    id: 6,
    src: womenImg,
    title: "Designer Women's Collection",
    desc: "Special occasion outfits — party wear, event wear & festive collections.",
    category: "womens",
    tag: "Women's Tailoring",
    tagColor: "#8c1e5c",
  },
  {
    id: 7,
    src: alterImg,
    title: "Alteration & Repairs",
    desc: "Size fixing, hem adjustments, zip replacement & seam repairs done with care.",
    category: "alterations",
    tag: "Alterations",
    tagColor: "#1e6b3a",
  },
  {
    id: 8,
    src: heroImg,
    title: "Our Tailor Shop",
    desc: "Experienced tailors, premium fabrics & a passion for the perfect fit — every time.",
    category: "shop",
    tag: "Our Shop",
    tagColor: "#5a3e10",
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
  const [lightbox, setLightbox] = useState(null); // photo object or null

  const visible = active === ALL ? photos : photos.filter((p) => p.category === active);

  const openLightbox  = (photo) => setLightbox(photo);
  const closeLightbox = ()      => setLightbox(null);

  const handleWhatsApp = () => {
    window.open(
      "https://wa.me/919999999999?text=Hi!%20I%20saw%20your%20gallery%20and%20want%20to%20enquire%20about%20stitching.",
      "_blank"
    );
  };

  // Navigate lightbox prev / next
  const navigate = (dir) => {
    if (!lightbox) return;
    const idx = visible.findIndex((p) => p.id === lightbox.id);
    const next = visible[(idx + dir + visible.length) % visible.length];
    setLightbox(next);
  };

  return (
    <div style={s.page}>

      {/* ── HEADER ─────────────────────────────── */}
      <section style={s.header}>
        <span style={s.badge}>📸 Our Work</span>
        <h1 style={s.headerTitle}>Gallery</h1>
        <p style={s.headerSub}>
          Real outfits, real customers, real results.
          Every stitch is a promise of <em>perfect fit</em>.
        </p>
      </section>

      {/* ── FILTER TABS ────────────────────────── */}
      <div style={s.filterBar}>
        {filters.map((f) => (
          <button
            key={f.id}
            style={{
              ...s.filterBtn,
              ...(active === f.id ? s.filterBtnActive : {}),
            }}
            onClick={() => setActive(f.id)}
          >
            <span>{f.icon}</span> {f.label}
          </button>
        ))}
      </div>

      {/* ── COUNT ──────────────────────────────── */}
      <p style={s.count}>
        Showing <strong>{visible.length}</strong> photo{visible.length !== 1 ? "s" : ""}
      </p>

      {/* ── MASONRY-STYLE GRID ─────────────────── */}
      <div style={s.grid}>
        {visible.map((photo) => (
          <div
            key={photo.id}
            style={s.card}
            onClick={() => openLightbox(photo)}
          >
            <div style={s.imgWrap}>
              <img src={photo.src} alt={photo.title} style={s.img} />
              <div style={s.overlay}>
                <span style={s.overlayIcon}>🔍</span>
                <span style={s.overlayText}>View Full</span>
              </div>
            </div>
            <div style={s.cardBody}>
              <span style={{ ...s.tag, background: photo.tagColor }}>{photo.tag}</span>
              <h3 style={s.cardTitle}>{photo.title}</h3>
              <p style={s.cardDesc}>{photo.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── LIGHTBOX ───────────────────────────── */}
      {lightbox && (
        <div style={s.lbOverlay} onClick={closeLightbox}>
          <div style={s.lbBox} onClick={(e) => e.stopPropagation()}>
            {/* Close */}
            <button style={s.lbClose} onClick={closeLightbox}>✕</button>

            {/* Prev */}
            <button style={{ ...s.lbNav, left: 0 }} onClick={() => navigate(-1)}>‹</button>

            <img src={lightbox.src} alt={lightbox.title} style={s.lbImg} />

            {/* Next */}
            <button style={{ ...s.lbNav, right: 0 }} onClick={() => navigate(1)}>›</button>

            <div style={s.lbInfo}>
              <span style={{ ...s.tag, background: lightbox.tagColor }}>{lightbox.tag}</span>
              <h3 style={s.lbTitle}>{lightbox.title}</h3>
              <p style={s.lbDesc}>{lightbox.desc}</p>
              <button style={s.lbWaBtn} onClick={handleWhatsApp}>
                💬 Enquire on WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── BOTTOM CTA ─────────────────────────── */}
      <section style={s.cta}>
        <div style={s.ctaInner}>
          <h2 style={s.ctaTitle}>❤️ Love What You See?</h2>
          <p style={s.ctaSub}>
            These are made by our expert tailors — and your outfit can look just as good!
            <br />Send us a photo of your design & we'll get started.
          </p>
          <div style={s.ctaBtns}>
            <button style={s.callBtn} onClick={() => (window.location.href = "tel:+919999999999")}>
              📞 Call Now
            </button>
            <button style={s.waBtn} onClick={handleWhatsApp}>
              💬 WhatsApp Your Design
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ─────────────────────────────────────────
   STYLES
───────────────────────────────────────── */
const s = {
  page: {
    fontFamily: "'Segoe UI', 'Inter', sans-serif",
    background: "#f4f0e8",
    minHeight: "100vh",
    color: "#1a1208",
  },

  /* HEADER */
  header: {
    background: "linear-gradient(135deg, #0f0a05, #2a1a08)",
    textAlign: "center",
    padding: "64px 24px 52px",
    color: "#fff",
  },
  badge: {
    display: "inline-block",
    background: "rgba(200,151,58,0.2)",
    border: "1px solid rgba(200,151,58,0.45)",
    color: "#ffd166",
    padding: "5px 18px",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    marginBottom: "18px",
  },
  headerTitle: {
    fontSize: "clamp(2rem, 5vw, 3.5rem)",
    fontWeight: 900,
    margin: "0 0 16px",
    letterSpacing: "-0.02em",
  },
  headerSub: {
    fontSize: "16px",
    color: "rgba(255,255,255,0.75)",
    maxWidth: "500px",
    margin: "0 auto",
    lineHeight: 1.8,
  },

  /* FILTERS */
  filterBar: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    justifyContent: "center",
    padding: "28px 20px 16px",
    background: "#fff",
    borderBottom: "1px solid #ece4d0",
    position: "sticky",
    top: 0,
    zIndex: 40,
    boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
  },
  filterBtn: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    padding: "9px 18px",
    fontSize: "13px",
    fontWeight: 600,
    background: "#f0ebe0",
    color: "#5a4a30",
    border: "1px solid #ddd4be",
    borderRadius: "999px",
    cursor: "pointer",
    transition: "all 0.18s ease",
    whiteSpace: "nowrap",
  },
  filterBtnActive: {
    background: "linear-gradient(135deg, #c8973a, #e8a020)",
    color: "#fff",
    border: "1px solid transparent",
    boxShadow: "0 4px 14px rgba(200,151,58,0.4)",
  },

  /* COUNT */
  count: {
    textAlign: "center",
    fontSize: "14px",
    color: "#888",
    margin: "20px 0 4px",
  },

  /* GRID */
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "22px",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "16px 20px 48px",
  },

  /* CARD */
  card: {
    background: "#fff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,0.09)",
    border: "1px solid #ece6d6",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  imgWrap: {
    position: "relative",
    overflow: "hidden",
    height: "240px",
  },
  img: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
    transition: "transform 0.4s ease",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(15,10,5,0.55)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    opacity: 0,
    transition: "opacity 0.25s ease",
    gap: "8px",
  },
  overlayIcon: {
    fontSize: "2rem",
  },
  overlayText: {
    color: "#fff",
    fontWeight: 700,
    fontSize: "14px",
    letterSpacing: "0.05em",
    textTransform: "uppercase",
  },
  cardBody: {
    padding: "18px 18px 22px",
  },
  tag: {
    display: "inline-block",
    color: "#fff",
    fontSize: "11px",
    fontWeight: 700,
    padding: "3px 10px",
    borderRadius: "999px",
    marginBottom: "8px",
    letterSpacing: "0.04em",
    textTransform: "uppercase",
  },
  cardTitle: {
    fontSize: "16px",
    fontWeight: 800,
    margin: "0 0 6px",
    color: "#1a1208",
  },
  cardDesc: {
    fontSize: "13px",
    color: "#777",
    lineHeight: 1.7,
    margin: 0,
  },

  /* LIGHTBOX */
  lbOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(5,3,1,0.88)",
    zIndex: 1000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    backdropFilter: "blur(6px)",
  },
  lbBox: {
    position: "relative",
    background: "#fff",
    borderRadius: "18px",
    overflow: "hidden",
    maxWidth: "820px",
    width: "100%",
    maxHeight: "90vh",
    overflowY: "auto",
    boxShadow: "0 24px 80px rgba(0,0,0,0.6)",
    display: "flex",
    flexDirection: "column",
  },
  lbClose: {
    position: "absolute",
    top: "14px",
    right: "14px",
    zIndex: 10,
    background: "rgba(0,0,0,0.55)",
    color: "#fff",
    border: "none",
    borderRadius: "50%",
    width: "36px",
    height: "36px",
    fontSize: "18px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
  },
  lbNav: {
    position: "absolute",
    top: "50%",
    transform: "translateY(-50%)",
    background: "rgba(0,0,0,0.45)",
    color: "#fff",
    border: "none",
    fontSize: "2.2rem",
    padding: "8px 14px",
    cursor: "pointer",
    zIndex: 10,
    lineHeight: 1,
    borderRadius: "4px",
  },
  lbImg: {
    width: "100%",
    maxHeight: "460px",
    objectFit: "cover",
    display: "block",
  },
  lbInfo: {
    padding: "24px 28px 28px",
  },
  lbTitle: {
    fontSize: "1.3rem",
    fontWeight: 800,
    margin: "8px 0 8px",
    color: "#1a1208",
  },
  lbDesc: {
    fontSize: "14px",
    color: "#666",
    lineHeight: 1.8,
    marginBottom: "20px",
  },
  lbWaBtn: {
    padding: "12px 28px",
    fontSize: "15px",
    fontWeight: 700,
    background: "linear-gradient(135deg, #25d366, #128c7e)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    boxShadow: "0 4px 16px rgba(37,211,102,0.35)",
  },

  /* CTA */
  cta: {
    background: "linear-gradient(135deg, #1a1208, #2a1a08)",
    padding: "64px 24px",
    textAlign: "center",
    color: "#fff",
  },
  ctaInner: {
    maxWidth: "600px",
    margin: "0 auto",
  },
  ctaTitle: {
    fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
    fontWeight: 800,
    marginBottom: "14px",
  },
  ctaSub: {
    fontSize: "15px",
    color: "rgba(255,255,255,0.78)",
    lineHeight: 1.8,
    marginBottom: "30px",
  },
  ctaBtns: {
    display: "flex",
    gap: "14px",
    justifyContent: "center",
    flexWrap: "wrap",
  },
  callBtn: {
    padding: "14px 30px",
    fontSize: "15px",
    fontWeight: 700,
    background: "#fff",
    color: "#1a1208",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
  },
  waBtn: {
    padding: "14px 30px",
    fontSize: "15px",
    fontWeight: 700,
    background: "linear-gradient(135deg, #25d366, #128c7e)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    boxShadow: "0 4px 16px rgba(37,211,102,0.35)",
  },
};
