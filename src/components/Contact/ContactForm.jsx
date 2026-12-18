import React, { useState } from "react";
import { API_BASE_URL, EMAIL_REGEX, FIELD_LIMITS } from "../../config/api";

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    padding: "44px 36px",
    background: "#fcfbf9",
    justifyContent: "center",
    gap: "22px",
  },

  heading: {
    fontFamily: "var(--font-serif)",
    fontSize: "clamp(24px, 3vw, 32px)",
    fontWeight: 600,
    letterSpacing: "-0.015em",
    color: "#12100e",
    margin: 0,
  },

  subtext: {
    fontSize: "14.5px",
    color: "#585147",
    margin: 0,
    marginTop: "-10px",
    lineHeight: 1.6,
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
  },

  label: {
    display: "flex",
    flexDirection: "column",
    gap: "7px",
    fontSize: "11.5px",
    fontWeight: 600,
    color: "#4a443c",
    letterSpacing: "1.2px",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 16px",
    borderRadius: "8px",
    border: "1.5px solid #e4ddd0",
    fontSize: "16px",
    color: "#12100e",
    outline: "none",
    background: "#fff",
    transition: "border-color 0.2s ease",
    fontFamily: "inherit",
  },

  textarea: {
    width: "100%",
    boxSizing: "border-box",
    padding: "13px 16px",
    borderRadius: "8px",
    border: "1.5px solid #e4ddd0",
    fontSize: "16px",
    color: "#12100e",
    outline: "none",
    background: "#fff",
    transition: "border-color 0.2s ease",
    fontFamily: "inherit",
    resize: "vertical",
    minHeight: "120px",
  },

  submitBtn: {
    width: "100%",
    minHeight: "48px",
    padding: "14px",
    borderRadius: "8px",
    background: "linear-gradient(135deg, #151310 0%, #262018 100%)",
    color: "#ffffff",
    fontWeight: 600,
    fontSize: "14px",
    border: "1px solid rgba(201, 168, 76, 0.45)",
    cursor: "pointer",
    transition: "opacity 0.2s ease, transform 0.2s ease",
    letterSpacing: "0.8px",
    textTransform: "uppercase",
  },

  submitBtnDisabled: {
    width: "100%",
    minHeight: "48px",
    padding: "14px",
    borderRadius: "8px",
    background: "#6c757d",
    color: "#fff",
    fontWeight: 600,
    fontSize: "14px",
    border: "none",
    cursor: "not-allowed",
    opacity: 0.7,
    letterSpacing: "0.8px",
    textTransform: "uppercase",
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
    if (loading) return;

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

    if (trimmedName.length > FIELD_LIMITS.NAME_MAX) {
      setError(`Name cannot exceed ${FIELD_LIMITS.NAME_MAX} characters.`);
      return;
    }

    if (!trimmedEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (trimmedEmail.length > FIELD_LIMITS.EMAIL_MAX || !EMAIL_REGEX.test(trimmedEmail)) {
      setError("Please provide a valid email address.");
      return;
    }

    if (!trimmedMessage) {
      setError("Please enter your message.");
      return;
    }

    if (trimmedMessage.length > FIELD_LIMITS.MESSAGE_MAX) {
      setError(`Message cannot exceed ${FIELD_LIMITS.MESSAGE_MAX} characters.`);
      return;
    }

    if (!API_BASE_URL) {
      setError("Contact service is temporarily unavailable. Please try again later.");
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
    e.target.style.border = "1.5px solid #C9A84C";
  };

  const blurStyle = (e) => {
    e.target.style.border = "1.5px solid #e4ddd0";
  };

  return (
    <div className="contact-form-box" style={styles.container}>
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
            maxLength={FIELD_LIMITS.NAME_MAX}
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
            maxLength={FIELD_LIMITS.EMAIL_MAX}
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
            maxLength={FIELD_LIMITS.MESSAGE_MAX}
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