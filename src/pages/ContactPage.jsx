import React from "react";
import ContactInfo from "../components/Contact/ContactInfo";
import ContactForm from "../components/Contact/ContactForm";
import Newsletter from "../components/Newsletter";

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#f4f1ea",
    paddingTop: "72px",
  },
  heroBar: {
    background: "#12100e",
    color: "#e2c97e",
    textAlign: "center",
    padding: "14px",
    fontSize: "13px",
    fontWeight: 600,
    letterSpacing: "1px",
  },
  wrapper: {
    flex: 1,
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    maxWidth: "1100px",
    margin: "56px auto",
    width: "calc(100% - 48px)",
    borderRadius: "16px",
    overflow: "hidden",
    border: "1px solid #e6dfd1",
    boxShadow: "0 18px 48px rgba(18, 16, 14, 0.1)",
  },
};

// Responsive media-query via a style tag injected once
const responsiveCSS = `
  @media (max-width: 860px) {
    .contact-wrapper {
      grid-template-columns: 1fr !important;
      margin: 24px auto !important;
      width: calc(100% - 32px) !important;
      border-radius: 16px !important;
    }
  }

  @media (max-width: 520px) {
    .contact-wrapper {
      margin: 0 !important;
      width: 100% !important;
      border-radius: 0 !important;
      box-shadow: none !important;
    }

    .contact-info-box,
    .contact-form-box {
      padding: 28px 20px !important;
    }
  }
`;

function ContactPage() {
  return (
    <div style={styles.page}>
      <style>{responsiveCSS}</style>
      <div className="contact-wrapper" style={styles.wrapper}>
        <ContactInfo />
        <ContactForm />
      </div>
      <Newsletter />
    </div>
  );
}

export default ContactPage;
