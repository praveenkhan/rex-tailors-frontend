import React from "react";
import ContactInfo from "../components/Contact/ContactInfo";
import ContactForm from "../components/Contact/ContactForm";
import Newsletter from "../components/Newsletter";

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#f0ede8",
  },
  heroBar: {
    background: "#1a1a2e",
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
    margin: "48px auto",
    width: "calc(100% - 48px)",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
  },
};

// Responsive media-query via a style tag injected once
const responsiveCSS = `
  @media (max-width: 768px) {
    .contact-wrapper {
      grid-template-columns: 1fr !important;
      margin: 0 !important;
      width: 100% !important;
      border-radius: 0 !important;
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
