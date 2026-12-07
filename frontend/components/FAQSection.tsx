
"use client";

import { useState } from "react";
import "./FAQSection.css";

const faqItems = [
  {
    question: "What does the loan advisor actually do?",
    answer:
      "Checks which banks suit your budget, explains the monthly payment in plain words, lists the documents you will need and guides you to approval. You get one person from first call to sanction.",
  },
  {
    question: "Do I need to share documents now?",
    answer:
      "No. You can first explore your options and understand your eligibility. Documents are generally needed when you decide to proceed with the loan application.",
  },
  {
    question: "Is pre-approval really free?",
    answer:
      "Yes. You can explore your home loan pre-approval options with Nynex without paying an advisory fee.",
  },
  {
    question: "How is my monthly payment worked out?",
    answer:
      "Your estimated monthly EMI depends on the loan amount, interest rate and repayment tenure. Our loan calculator helps you understand the approximate payment.",
  },
  {
    question: "New launch, under construction or ready?",
    answer:
      "You can explore different property stages on Nynex. Compare project details and choose a property that matches your budget and requirements.",
  },
];

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) =>
      current === index ? null : index
    );
  };

  return (
    <section className="faq-section">

      <div className="faq-inner">

        <div className="faq-heading">
          <p className="faq-eyebrow">// LOAN QUESTION</p>

          <h2>
            Answered before
            <br />
            you ask.
          </h2>
        </div>

        <div className="faq-list">
          {faqItems.map((item, index) => (
            <div
              className={`faq-item ${
                activeIndex === index ? "faq-active" : ""
              }`}
              key={index}
            >
              <button
                className="faq-question"
                type="button"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
              >
                <span>{item.question}</span>

                <span className="faq-icon">
                  {activeIndex === index ? "−" : "+"}
                </span>
              </button>

              <div
                className={`faq-answer-wrapper ${
                  activeIndex === index ? "open" : ""
                }`}
              >
                <p className="faq-answer">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
