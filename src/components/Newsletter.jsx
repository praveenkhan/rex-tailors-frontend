import React, { useState } from "react";
import { API_BASE_URL, EMAIL_REGEX, FIELD_LIMITS } from "../config/api";
import "./Newsletter.css";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    const trimmedEmail = email.trim();

    // 1. Validation
    if (!trimmedEmail) {
      setFeedback({
        type: "error",
        message: "Please enter your email address.",
      });
      return;
    }

    if (trimmedEmail.length > FIELD_LIMITS.EMAIL_MAX || !EMAIL_REGEX.test(trimmedEmail)) {
      setFeedback({
        type: "error",
        message: "Please provide a valid email address.",
      });
      return;
    }

    if (!API_BASE_URL) {
      setFeedback({
        type: "error",
        message: "Subscription service is temporarily unavailable. Please try again later.",
      });
      return;
    }

    setLoading(true);
    setFeedback({ type: "", message: "" });

    try {
      // 2. POST /api/subscribers
      const response = await fetch(`${API_BASE_URL}/api/subscribers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: trimmedEmail }),
      });

      const data = await response.json();

      if (response.status === 201 && data.success) {
        setFeedback({
          type: "success",
          message: data.message || "Subscribed successfully! 🎉 Welcome email sent.",
        });
        setEmail("");
      } else if (data.message && data.message.toLowerCase().includes("already subscribed")) {
        setFeedback({
          type: "warning",
          message: "⚠️ This email is already subscribed to our offers.",
        });
      } else {
        setFeedback({
          type: "error",
          message: data.message || "Failed to subscribe. Please try again.",
        });
      }
    } catch (err) {
      console.error("Newsletter Subscription Error:", err);
      setFeedback({
        type: "error",
        message: "Unable to connect to the server. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="newsletter-section" aria-label="Newsletter Subscription">
      <div className="newsletter-container">
        <span className="newsletter-badge">Exclusive Updates</span>
        <h2 className="newsletter-heading">Get Offer Details &amp; Updates</h2>
        <p className="newsletter-subtext">
          Subscribe to our newsletter to receive our latest styling offers, seasonal discounts, and craftsmanship updates.
        </p>

        <form onSubmit={handleSubmit} className="newsletter-form" noValidate>
          <div className="newsletter-input-wrapper">
            <input
              id="newsletter-email"
              type="email"
              name="email"
              maxLength={FIELD_LIMITS.EMAIL_MAX}
              className="newsletter-input"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (feedback.message) setFeedback({ type: "", message: "" });
              }}
              disabled={loading}
              aria-label="Email address for subscription"
            />
          </div>

          <button
            id="newsletter-submit"
            type="submit"
            className="newsletter-btn"
            disabled={loading}
          >
            {loading ? "Subscribing..." : "Subscribe"}
          </button>
        </form>

        {feedback.message && (
          <div
            className={`newsletter-feedback newsletter-feedback--${feedback.type}`}
            role="alert"
          >
            {feedback.message}
          </div>
        )}
      </div>
    </section>
  );
}
