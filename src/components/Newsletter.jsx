import React, { useState } from "react";
import "./Newsletter.css";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();

    // 1. Validation
    if (!trimmedEmail) {
      setFeedback({
        type: "error",
        message: "Please enter your email address.",
      });
      return;
    }

    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFeedback({
        type: "error",
        message: "Please provide a valid email address.",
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
