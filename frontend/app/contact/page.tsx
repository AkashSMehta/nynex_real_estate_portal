
"use client";

import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import NewsletterFooter from "@/components/NewsletterFooter";
import "./contact.css";

const faqs = [
  {
    question: "Will checking eligibility affect my credit score?",
    answer:
      "No. An initial eligibility discussion does not affect your credit score. Any formal credit check will be explained to you beforehand.",
  },
  {
    question: "Will checking eligibility affect my credit score?",
    answer:
      "Our team will help you understand your eligibility and guide you through the available home loan options.",
  },
  {
    question: "What documents do I need?",
    answer:
      "Typically, you may need identity proof, address proof, income documents and bank statements. The exact requirements depend on your profile and lender.",
  },
  {
    question: "How long does the sanction process take?",
    answer:
      "The timeline depends on the lender, your documents and verification process. Our team can guide you through the next steps.",
  },
];

export default function ContactPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Frontend confirmation only.
    // Backend / CRM integration will be added later.
    setFormSubmitted(true);
  };

  return (
    <main className="contact-page">
      <SiteHeader />

      {/* CONTACT INTRO AND FORM */}
      <section className="contact-hero">
        <div className="contact-hero-inner">

          <div className="contact-intro">
            <span className="contact-eyebrow">
              WE'RE HERE TO HELP YOU
            </span>

            <h1>
              <strong>Talk</strong> to a
              <br />
              Nynex
              <br />
              Home Expert
            </h1>

            <p className="contact-description">
              Whether you're comparing projects, planning your budget
              or ready to book a visit, our team will guide you from
              first search to final sanction.
            </p>

            <div className="contact-details">

              <a
                href="mailto:nynex@gmail.com"
                className="contact-detail-item"
              >
                <span className="contact-detail-icon">✉</span>
                <span>
                  <small>Email</small>
                  <strong>nynex@gmail.com</strong>
                </span>
              </a>

              <a
                href="tel:+919525000000"
                className="contact-detail-item"
              >
                <span className="contact-detail-icon">⌕</span>
                <span>
                  <small>Phone Number</small>
                  <strong>+91 9525******</strong>
                </span>
              </a>

            </div>
          </div>

          {/* CALLBACK FORM */}
          <div className="contact-form-card">

            {formSubmitted ? (
              <div className="contact-success">
                <h2>Thank you!</h2>
                <p>
                  Your callback request has been recorded.
                  Our team will get in touch with you.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>

                <div className="contact-form-field">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    required
                  />
                </div>

                <div className="contact-form-field">
                  <label htmlFor="contact-mobile">Mobile Number</label>
                  <div className="contact-mobile-input">
                    <span>+91</span>
                    <input
                      id="contact-mobile"
                      type="tel"
                      name="mobile"
                      placeholder="Enter mobile number"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      inputMode="numeric"
                      required
                    />
                  </div>
                </div>

                <div className="contact-form-field">
                  <label htmlFor="contact-time">Best time to call</label>
                  <select
                    id="contact-time"
                    name="bestTime"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Select time
                    </option>
                    <option value="Morning (9 AM - 12 PM)">
                      Morning (9 AM - 12 PM)
                    </option>
                    <option value="Afternoon (12 PM - 3 PM)">
                      Afternoon (12 PM - 3 PM)
                    </option>
                    <option value="Evening (3 PM - 6 PM)">
                      Evening (3 PM - 6 PM)
                    </option>
                  </select>
                </div>

                <label className="contact-consent">
                  <input type="checkbox" required />
                  <span>
                    I agree to be contacted by Nynex about my loan
                    enquiry, including by call and WhatsApp.
                  </span>
                </label>

                <button type="submit" className="contact-submit-button">
                  <span>Request a call</span>
                  <span className="contact-submit-arrow">➜</span>
                </button>

              </form>
            )}

          </div>
        </div>
      </section>

      {/* HOME LOAN FAQS */}
      <section className="contact-faq-section">
        <div className="contact-faq-heading">
          <span>QUESTIONS</span>
          <h2>Home loan FAQs</h2>
        </div>

        <div className="contact-faq-list">
          {faqs.map((faq, index) => (
            <div className="contact-faq-item" key={index}>
              <button
                type="button"
                className="contact-faq-question"
                onClick={() =>
                  setActiveFaq(activeFaq === index ? null : index)
                }
                aria-expanded={activeFaq === index}
              >
                <span>{faq.question}</span>
                <span className="contact-faq-toggle">
                  {activeFaq === index ? "−" : "+"}
                </span>
              </button>

              {activeFaq === index && (
                <div className="contact-faq-answer">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <NewsletterFooter />
    </main>
  );
}
