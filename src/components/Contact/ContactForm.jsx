import React, { useState } from "react";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    padding: "40px 32px",
    background: "#f8f8f5",
    justifyContent: "center",
    gap: "24px",
  },

  heading: {
    fontSize: "clamp(22px, 3vw, 30px)",
    fontWeight: 800,
    color: "#1a1a2e",
    margin: 0,
  },

  subtext: {
    fontSize: "14px",
    color: "#666",
    margin: 0,
    marginTop: "-12px",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  label: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    fontSize: "13px",
    fontWeight: 600,
    color: "#333",
    letterSpacing: "0.5px",
  },

  input: {
    padding: "13px 16px",
    borderRadius: "10px",
    border: "1.5px solid #ddd",
    fontSize: "15px",
    color: "#1a1a2e",
    outline: "none",
    background: "#fff",
    transition: "border 0.2s ease",
    fontFamily: "inherit",
  },

  textarea: {
    padding: "13px 16px",
    borderRadius: "10px",
    border: "1.5px solid #ddd",
    fontSize: "15px",
    color: "#1a1a2e",
    outline: "none",
    background: "#fff",
    transition: "border 0.2s ease",
    fontFamily: "inherit",
    resize: "vertical",
    minHeight: "120px",
  },

  submitBtn: {
    padding: "14px",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #1a1a2e, #0f3460)",
    color: "#fff",
    fontWeight: 700,
    fontSize: "16px",
    border: "none",
    cursor: "pointer",
    transition: "opacity 0.2s ease, transform 0.15s ease",
    letterSpacing: "0.5px",
  },

  submitBtnDisabled: {
    padding: "14px",
    borderRadius: "10px",
    background: "#6c757d",
    color: "#fff",
    fontWeight: 700,
    fontSize: "16px",
    border: "none",
    cursor: "not-allowed",
    opacity: 0.7,
    letterSpacing: "0.5px",
  },

  successBox: {
    padding: "16px 20px",
    background: "#d4edda",
    border: "1px solid #c3e6cb",
    borderRadius: "10px",
    color: "#155724",
    fontWeight: 600,
    fontSize: "15px",
    textAlign: "center",
  },

  errorBox: {
    padding: "16px 20px",
    background: "#f8d7da",
    border: "1px solid #f5c6cb",
    borderRadius: "10px",
    color: "#721c24",
    fontWeight: 600,
    fontSize: "15px",
  },
};

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    // ------------------------------------------
    // 1. Validation
    // ------------------------------------------
    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError("Please provide a valid email address.");
      return;
    }

    if (!trimmedMessage) {
      setError("Please enter your message.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      // ------------------------------------------
      // 2. POST /api/contact
      // ------------------------------------------
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(
          data.message || "Contact message submitted successfully"
        );
        setForm({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setError(data.message || "Unable to submit your message. Please try again.");
      }
    } catch (err) {
      console.error("Contact Form Submission Error:", err);
      setError("Unable to submit your message. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const focusStyle = (e) => {
    e.target.style.border = "1.5px solid #0f3460";
  };

  const blurStyle = (e) => {
    e.target.style.border = "1.5px solid #ddd";
  };

  return (
    <div style={styles.container}>
      {/* Heading */}
      <h3 style={styles.heading}>Send us a Message</h3>

      {/* Description */}
      <p style={styles.subtext}>
        We'll reply to your message within 24 hours.
      </p>

      {/* Success feedback */}
      {success && (
        <div style={styles.successBox}>
          🎉 {success}
        </div>
      )}

      {/* Error feedback */}
      {error && (
        <div style={styles.errorBox}>
          ⚠️ {error}
        </div>
      )}

      {/* Contact Form */}
      <form onSubmit={handleSubmit} style={styles.form} noValidate>
        {/* Name */}
        <label style={styles.label}>
          YOUR NAME
          <input
            id="contact-name"
            style={styles.input}
            type="text"
            name="name"
            placeholder="e.g. Ravi Kumar"
            value={form.name}
            onChange={handleChange}
            onFocus={focusStyle}
            onBlur={blurStyle}
            disabled={loading}
          />
        </label>

        {/* Email */}
        <label style={styles.label}>
          EMAIL ADDRESS
          <input
            id="contact-email"
            style={styles.input}
            type="email"
            name="email"
            placeholder="e.g. ravi@example.com"
            value={form.email}
            onChange={handleChange}
            onFocus={focusStyle}
            onBlur={blurStyle}
            disabled={loading}
          />
        </label>

        {/* Message */}
        <label style={styles.label}>
          MESSAGE
          <textarea
            id="contact-message"
            style={styles.textarea}
            name="message"
            placeholder="Tell us what you need stitched..."
            value={form.message}
            onChange={handleChange}
            onFocus={focusStyle}
            onBlur={blurStyle}
            disabled={loading}
          />
        </label>

        {/* Submit */}
        <button
          id="contact-submit"
          type="submit"
          style={loading ? styles.submitBtnDisabled : styles.submitBtn}
          disabled={loading}
          onMouseEnter={(e) => {
            if (!loading) e.currentTarget.style.opacity = "0.85";
          }}
          onMouseLeave={(e) => {
            if (!loading) e.currentTarget.style.opacity = "1";
          }}
        >
          {loading ? "Sending..." : "Send Message ✉️"}
        </button>
      </form>
    </div>
  );
}

export default ContactForm;