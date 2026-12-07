
"use client";

import { useState, type FormEvent } from "react";
import SiteHeader from "@/components/SiteHeader";
import NewsletterFooter from "@/components/NewsletterFooter";
import BankPartners from "@/components/BankPartners";
import "./loan.css";

const faqs = [
  {
    question: "Will checking eligibility affect my credit score?",
    answer:
      "An initial eligibility check generally does not affect your credit score. A lender may perform a formal credit enquiry when you submit a loan application.",
  },
  {
    question: "Will I need to pay anything to check my eligibility?",
    answer:
      "You can use this calculator to estimate your home loan requirements. Any lender-specific charges or processing fees will depend on the lender's terms.",
  },
  {
    question: "What documents do I need?",
    answer:
      "Commonly required documents include identity proof, address proof, income documents, bank statements and property-related documents.",
  },
  {
    question: "How long does the sanction process take?",
    answer:
      "The timeline depends on the lender, document verification and property checks. Your advisor can guide you through the process.",
  },
];

const processSteps = [
  {
    number: "1",
    title: "Check eligibility",
    description:
      "Use the calculator to understand your estimated eligibility and monthly payment.",
  },
  {
    number: "2",
    title: "Share your details",
    description:
      "Fill in your details so our loan advisor can understand your requirements.",
  },
  {
    number: "3",
    title: "Advisor calls you",
    description:
      "A Nynex advisor will connect with you and guide you through the next steps.",
  },
  {
    number: "4",
    title: "Guided to sanction",
    description:
      "Get assistance with lender options, documentation and the loan process.",
  },
];

export default function LoanPage() {
  const [propertyBudget, setPropertyBudget] = useState(20000000);
  const [downPayment, setDownPayment] = useState(20);
  const [tenure, setTenure] = useState(15);
  const [employment, setEmployment] = useState("Salaried");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [callTime, setCallTime] = useState("");
  const [consent, setConsent] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const loanAmount = propertyBudget * (1 - downPayment / 100);
  const monthlyRate = 8.5 / 12 / 100;
  const numberOfPayments = tenure * 12;

  const monthlyEmi =
    loanAmount > 0
      ? (loanAmount *
          monthlyRate *
          Math.pow(1 + monthlyRate, numberOfPayments)) /
        (Math.pow(1 + monthlyRate, numberOfPayments) - 1)
      : 0;

  const totalPayment = monthlyEmi * numberOfPayments;

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!consent) {
      alert("Please accept the contact consent to continue.");
      return;
    }

    setFormSubmitted(true);
  };

  return (
    <main className="loan-page">
      {/* HEADER */}
      <SiteHeader />

      {/* HERO SECTION */}
      <section className="loan-hero">
        <div className="loan-hero-inner">
          <span className="loan-eyebrow">
            // &nbsp; NYNEX HOME LOANS
          </span>

          <h1>
            Get your home loan
            <br />
            <span>pre-approved</span> at no cost.
          </h1>

          <p>
            See what you may qualify for, then let our advisors handle the rest.
          </p>

          <div className="loan-hero-pills">
            <span>Transparent process</span>
            <span>No obligation to check eligibility</span>
            <span>Advisor-assisted service</span>
          </div>
        </div>
      </section>

      {/* LOAN CALCULATOR */}
      <section className="loan-calculator-section">
        <div className="loan-calculator-inner">
          <div className="loan-calculator-controls">

            {/* PROPERTY BUDGET */}
            <div className="loan-control-group">
              <div className="loan-control-heading">
                <span className="loan-step-number">1</span>
                <h3>What's your home budget?</h3>
              </div>

              <strong className="loan-budget-value">
                {formatCurrency(propertyBudget)}
              </strong>

              <input
                className="loan-range-slider"
                type="range"
                min="4000000"
                max="100000000"
                step="1000000"
                value={propertyBudget}
                onChange={(event) =>
                  setPropertyBudget(Number(event.target.value))
                }
                style={{
                  background: `linear-gradient(to right, #263c52 ${
                    ((propertyBudget - 4000000) / 96000000) * 100
                  }%, #dedede ${
                    ((propertyBudget - 4000000) / 96000000) * 100
                  }%)`,
                }}
              />

              <div className="loan-slider-labels">
                <span>₹40 L</span>
                <span>₹10 Cr+</span>
              </div>
            </div>

            {/* DOWN PAYMENT */}
            <div className="loan-control-group">
              <div className="loan-control-heading">
                <span className="loan-step-number">2</span>
                <h3>How much can you pay upfront?</h3>
              </div>

              <div className="loan-option-buttons">
                {[10, 20, 30, 40].map((percentage) => (
                  <button
                    type="button"
                    key={percentage}
                    className={
                      downPayment === percentage ? "active" : ""
                    }
                    onClick={() => setDownPayment(percentage)}
                  >
                    {percentage}% ·{" "}
                    {formatCurrency(
                      (propertyBudget * percentage) / 100
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* LOAN TENURE */}
            <div className="loan-control-group">
              <div className="loan-control-heading">
                <span className="loan-step-number">3</span>
                <h3>Over how many years?</h3>
              </div>

              <div className="loan-option-buttons">
                {[10, 15, 20, 25, 30].map((years) => (
                  <button
                    type="button"
                    key={years}
                    className={tenure === years ? "active" : ""}
                    onClick={() => setTenure(years)}
                  >
                    {years} Years
                  </button>
                ))}
              </div>
            </div>

            {/* EMPLOYMENT TYPE */}
            <div className="loan-control-group">
              <div className="loan-control-heading">
                <span className="loan-step-number">4</span>
                <h3>How do you earn?</h3>
              </div>

              <div className="loan-option-buttons">
                {["Salaried", "Self Employed", "NRI"].map((option) => (
                  <button
                    type="button"
                    key={option}
                    className={employment === option ? "active" : ""}
                    onClick={() => setEmployment(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* DOCUMENT CHECKLIST */}
            <div className="loan-document-note">
              <strong>
                Keep these ready for later (not needed today):
              </strong>

              <ul>
                <li>ID and address proof</li>
                <li>Last 3 salary slips</li>
                <li>6 months of bank statements</li>
                <li>Form 16 or latest tax returns</li>
              </ul>
            </div>
          </div>

          {/* LOAN SUMMARY CARD */}
          <aside className="loan-summary-card">
            <span className="loan-card-eyebrow">
              // &nbsp; YOUR LOAN
            </span>

            <p>You'll repay about</p>

            <h2>{formatCurrency(monthlyEmi)}</h2>

            <span className="loan-monthly-label">a month</span>

            <div className="loan-summary-grid">
              <div>
                <small>Down payment</small>
                <strong>
                  {formatCurrency(
                    (propertyBudget * downPayment) / 100
                  )}
                </strong>
              </div>

              <div>
                <small>Loan amount</small>
                <strong>{formatCurrency(loanAmount)}</strong>
              </div>

              <div>
                <small>Total repayment</small>
                <strong>{formatCurrency(totalPayment)}</strong>
              </div>

              <div>
                <small>Interest rate</small>
                <strong>8.5%</strong>
              </div>
            </div>

            <p className="loan-summary-disclaimer">
              Banks usually take monthly payment and income into
              consideration. This is an illustrative estimate based on
              an assumed interest rate of 8.5%. Actual rates and eligibility
              depend on the lender and your profile.
            </p>

            <a href="#loan-advisor" className="loan-summary-primary">
              Talk to an expert <span>➜</span>
            </a>

            <a href="#loan-advisor" className="loan-summary-secondary">
              Book a visit
            </a>

            <a href="#loan-advisor" className="loan-summary-secondary">
              WhatsApp an advisor
            </a>
          </aside>
        </div>
      </section>

      {/* BANKING PARTNERS */}
      <BankPartners />

      {/* ADVISOR FORM */}
      <section className="loan-advisor-section" id="loan-advisor">
        <div className="loan-advisor-inner">
          <div className="loan-section-heading">
            <span>// &nbsp; YOUR ADVISOR</span>
            <h2>Choose how we reach you</h2>

            <p>
              Your loan advisor takes you through the next steps, so you
              receive support with the right information at a good time.
            </p>
          </div>

          <div className="loan-advisor-form-wrap">
            {formSubmitted ? (
              <div className="loan-form-success">
                <h3>Thank you for your interest!</h3>

                <p>
                  Your enquiry has been captured in this demo. The form
                  will be connected to the backend later.
                </p>

                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form
                className="loan-advisor-form"
                onSubmit={handleSubmit}
              >
                <div className="loan-form-field">
                  <label htmlFor="loan-name">Full Name</label>

                  <input
                    id="loan-name"
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                </div>

                <div className="loan-form-field">
                  <label htmlFor="loan-mobile">Mobile Number</label>

                  <div className="loan-mobile-input">
                    <span>+91</span>

                    <input
                      id="loan-mobile"
                      type="tel"
                      placeholder="Enter mobile number"
                      value={mobile}
                      onChange={(event) =>
                        setMobile(
                          event.target.value.replace(/\D/g, "").slice(0, 10)
                        )
                      }
                      pattern="[0-9]{10}"
                      maxLength={10}
                      required
                    />
                  </div>
                </div>

                <div className="loan-form-field">
                  <label htmlFor="loan-call-time">Best time to call</label>

                  <select
                    id="loan-call-time"
                    value={callTime}
                    onChange={(event) => setCallTime(event.target.value)}
                    required
                  >
                    <option value="">Select time</option>
                    <option value="Morning (9 AM - 12 PM)">
                      Morning (9 AM - 12 PM)
                    </option>
                    <option value="Afternoon (12 PM - 3 PM)">
                      Afternoon (12 PM - 3 PM)
                    </option>
                    <option value="Evening (3 PM - 6 PM)">
                      Evening (3 PM - 6 PM)
                    </option>
                    <option value="Anytime">Anytime</option>
                  </select>
                </div>

                <label className="loan-consent">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(event) =>
                      setConsent(event.target.checked)
                    }
                  />

                  <span>
                    I agree to be contacted by Nynex about my loan enquiry,
                    including by call and WhatsApp.
                  </span>
                </label>

                <button
                  type="submit"
                  className="loan-submit-button"
                >
                  Request a call <span>➜</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOUR STEPS */}
      <section className="loan-process-section">
        <div className="loan-process-inner">
          <div className="loan-section-heading">
            <span>// &nbsp; WHAT HAPPENS NEXT</span>
            <h2>Four steps. Zero paperwork today.</h2>
          </div>

          <div className="loan-process-grid">
            {processSteps.map((step) => (
              <div className="loan-process-card" key={step.number}>
                <span className="loan-process-number">
                  {step.number}
                </span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="loan-faq-section">
        <div className="loan-faq-inner">
          <div className="loan-section-heading">
            <span>QUESTIONS</span>
            <h2>Home loan FAQs</h2>
          </div>

          <div className="loan-faq-list">
            {faqs.map((faq, index) => (
              <div className="loan-faq-item" key={index}>
                <button
                  type="button"
                  className="loan-faq-question"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.question}</span>

                  <span className="loan-faq-toggle">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>

                {openFaq === index && (
                  <div className="loan-faq-answer">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER AND FOOTER */}
      <NewsletterFooter />
    </main>
  );
}
