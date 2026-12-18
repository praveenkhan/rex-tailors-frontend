import React from "react";

const PHONE = "919360974975";
const PHONE_DISPLAY = "+91 93609 74975";
const EMAIL = "prabha.dhinakaran.35@gmail.com";
const LOCATION = "123, Tailor Street, Your City, 400001";

const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi, I need stitching service"
);

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    padding: "44px 36px",
    background:
      "linear-gradient(145deg, #13110e 0%, #1d1914 60%, #262018 100%)",
    color: "#fff",
    justifyContent: "center",
    gap: "24px",
  },

  badge: {
    display: "inline-block",
    background: "rgba(201, 168, 76, 0.14)",
    border: "1px solid rgba(201, 168, 76, 0.35)",
    color: "#e2c97e",
    padding: "5px 16px",
    borderRadius: "999px",
    fontSize: "11.5px",
    fontWeight: 600,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    width: "fit-content",
  },

  heading: {
    fontFamily: "var(--font-serif)",
    fontSize: "clamp(28px, 3.8vw, 38px)",
    fontWeight: 600,
    lineHeight: 1.18,
    letterSpacing: "-0.015em",
    margin: 0,
    color: "#ffffff",
  },

  description: {
    fontSize: "15px",
    lineHeight: 1.75,
    color: "rgba(255,255,255,0.74)",
    margin: 0,
    maxWidth: "390px",
  },

  divider: {
    width: "48px",
    height: "2px",
    background: "#C9A84C",
    borderRadius: "1px",
  },

  infoList: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },

  infoItem: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    fontSize: "15px",
    color: "rgba(255,255,255,0.88)",
    minWidth: 0,
  },

  icon: {
    fontSize: "18px",
    width: "38px",
    height: "38px",
    background: "rgba(201, 168, 76, 0.12)",
    border: "1px solid rgba(201, 168, 76, 0.25)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },

  link: {
    color: "#e2c97e",
    textDecoration: "none",
    fontWeight: 600,
    minWidth: 0,
    overflowWrap: "anywhere",
    wordBreak: "break-word",
  },

  infoText: {
    minWidth: 0,
    overflowWrap: "anywhere",
    wordBreak: "break-word",
  },

  buttonsRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
  },

  btn: {
    padding: "12px 22px",
    minHeight: "44px",
    borderRadius: "8px",
    fontWeight: 600,
    fontSize: "13.5px",
    letterSpacing: "0.03em",
    cursor: "pointer",
    border: "none",
    transition: "transform 0.2s ease, opacity 0.2s ease",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },

  callBtn: {
    background: "#C9A84C",
    color: "#12100e",
  },

  whatsappBtn: {
    background: "linear-gradient(135deg, #167A52, #116241)",
    color: "#fff",
  },

  emailBtn: {
    background: "rgba(255,255,255,0.08)",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.24)",
  },
};

function ContactInfo() {
  const hoverEnter = (e) => {
    e.currentTarget.style.transform = "translateY(-2px)";
    e.currentTarget.style.opacity = "0.88";
  };

  const hoverLeave = (e) => {
    e.currentTarget.style.transform = "translateY(0)";
    e.currentTarget.style.opacity = "1";
  };

  return (
    <div className="contact-info-box" style={styles.container}>
      <span style={styles.badge}>✂️ Tailor Shop</span>

      <h2 style={styles.heading}>
        Let's stitch your style ✂️
      </h2>

      <p style={styles.description}>
        From custom suits to bridal wear, we bring your vision to life with
        precision and care. Reach out, and we'll get you measured and stitched
        to perfection.
      </p>

      <div style={styles.divider} />

      <div style={styles.infoList}>
        <div style={styles.infoItem}>
          <div style={styles.icon}>📞</div>

          <a
            href={`tel:+${PHONE}`}
            style={styles.link}
          >
            {PHONE_DISPLAY}
          </a>
        </div>

        <div style={styles.infoItem}>
          <div style={styles.icon}>📧</div>

          <a
            href={`mailto:${EMAIL}`}
            style={styles.link}
          >
            {EMAIL}
          </a>
        </div>

        <div style={styles.infoItem}>
          <div style={styles.icon}>📍</div>

          <span style={styles.infoText}>{LOCATION}</span>
        </div>
      </div>

      <div style={styles.buttonsRow}>
        <a
          href={`tel:+${PHONE}`}
          style={{
            ...styles.btn,
            ...styles.callBtn,
          }}
          onMouseEnter={hoverEnter}
          onMouseLeave={hoverLeave}
        >
          📞 Call Now
        </a>

        <a
          href={`https://wa.me/${PHONE}?text=${WHATSAPP_MESSAGE}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            ...styles.btn,
            ...styles.whatsappBtn,
          }}
          onMouseEnter={hoverEnter}
          onMouseLeave={hoverLeave}
        >
          💬 WhatsApp
        </a>

        <a
          href={`mailto:${EMAIL}`}
          style={{
            ...styles.btn,
            ...styles.emailBtn,
          }}
          onMouseEnter={hoverEnter}
          onMouseLeave={hoverLeave}
        >
          ✉️ Email
        </a>
      </div>
    </div>
  );
}

export default ContactInfo;
