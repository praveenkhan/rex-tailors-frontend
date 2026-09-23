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
    padding: "40px 32px",
    background:
      "linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)",
    color: "#fff",
    justifyContent: "center",
    gap: "28px",
  },

  badge: {
    display: "inline-block",
    background: "rgba(255,255,255,0.12)",
    color: "#e2c97e",
    padding: "6px 16px",
    borderRadius: "20px",
    fontSize: "13px",
    fontWeight: 600,
    letterSpacing: "1px",
    textTransform: "uppercase",
    width: "fit-content",
  },

  heading: {
    fontSize: "clamp(28px, 4vw, 40px)",
    fontWeight: 800,
    lineHeight: 1.2,
    margin: 0,
    color: "#ffffff",
  },

  description: {
    fontSize: "15px",
    lineHeight: 1.7,
    color: "rgba(255,255,255,0.75)",
    margin: 0,
    maxWidth: "380px",
  },

  divider: {
    width: "60px",
    height: "3px",
    background: "#e2c97e",
    borderRadius: "2px",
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
  },

  icon: {
    fontSize: "20px",
    width: "36px",
    height: "36px",
    background: "rgba(255,255,255,0.1)",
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
  },

  buttonsRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
  },

  btn: {
    padding: "12px 22px",
    borderRadius: "10px",
    fontWeight: 700,
    fontSize: "14px",
    cursor: "pointer",
    border: "none",
    transition: "transform 0.15s ease, opacity 0.15s ease",
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
  },

  callBtn: {
    background: "#e2c97e",
    color: "#1a1a2e",
  },

  whatsappBtn: {
    background: "#25D366",
    color: "#fff",
  },

  emailBtn: {
    background: "rgba(255,255,255,0.12)",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.25)",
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
    <div style={styles.container}>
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

          <span>{LOCATION}</span>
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
