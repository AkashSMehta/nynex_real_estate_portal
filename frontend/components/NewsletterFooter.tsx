
"use client";

import { useState } from "react";
import "./NewsletterFooter.css";

const socialLinks = [
  {
    name: "Facebook",
    url: "https://www.facebook.com/",
    icon: "f",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/",
    icon: "◎",
  },
  {
    name: "X",
    url: "https://x.com/",
    icon: "𝕏",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/",
    icon: "▶",
  },
  {
    name: "Pinterest",
    url: "https://www.pinterest.com/",
    icon: "p",
  },
];

export default function NewsletterFooter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setMessage("Thank you! Your email has been submitted.");
      setEmail("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to submit your email. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="nynex-footer">

      {/* Newsletter */}
      <div className="newsletter-wrapper">
        <div className="newsletter-box">
          <h2>
            Submit your email
            <br />
            to connect to newsletter
          </h2>

          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              aria-label="Email address"
            />

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Submit"}
            </button>
          </form>

          {message && (
            <p className="newsletter-message">{message}</p>
          )}
        </div>
      </div>

      {/* Footer links */}
      <div className="footer-links">
        <div className="footer-link-column">
          <h3>Find a Home That Feels Right</h3>
          <p>Explore properties across prime locations.</p>
          <a href="#properties" className="footer-explore-button">
            Explore Properties <span>→</span>
          </a>
        </div>

        <div className="footer-link-divider" />

        <div className="footer-link-column">
          <h3>Looking to List Your Property?</h3>
          <p>Reach potential buyers across leading locations.</p>
          <span className="footer-coming-soon">
            Coming Soon
          </span>
        </div>
      </div>

      {/* Social links and copyright */}
      <div className="footer-bottom">
        <div className="footer-socials">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
            >
              {social.icon}
            </a>
          ))}
        </div>

        <p>
          Copyright 2026 - Nynex Realty Venture Pvt Ltd.
        </p>
      </div>

    </footer>
  );
}
