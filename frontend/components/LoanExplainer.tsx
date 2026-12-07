"use client";

import { useState } from "react";
import "./LoanExplainer.css";

type LoanExplainerProps = {
  budget: number;
};

export default function LoanExplainer({ budget }: LoanExplainerProps) {
  // Interactive loan settings
  const [downPaymentPercentage, setDownPaymentPercentage] = useState(20);
  const [annualInterestRate, setAnnualInterestRate] = useState(8.5);
  const [loanTenureYears, setLoanTenureYears] = useState(20);

  // Calculate property and loan amounts
  const propertyPrice = budget * 10000000;
  const upfrontPayment = propertyPrice * (downPaymentPercentage / 100);
  const bankLoan = propertyPrice - upfrontPayment;

  // Monthly EMI calculation
  const monthlyInterestRate = annualInterestRate / 12 / 100;
  const numberOfPayments = loanTenureYears * 12;

  const monthlyEMI =
    bankLoan <= 0
      ? 0
      : numberOfPayments === 0
        ? null
        : monthlyInterestRate === 0
          ? bankLoan / numberOfPayments
          : (bankLoan *
            monthlyInterestRate *
            Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
          (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);

  // Estimate monthly income required if EMI is 40% of income
  const requiredMonthlyIncome = monthlyEMI !== null ? monthlyEMI / 0.4 : null;

  const formatINR = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  const formatCrores = (amount: number) =>
    `₹${(amount / 10000000).toFixed(2)} Cr`;

  const whatsappMessage = encodeURIComponent(
    `Hi, I am interested in understanding home loan options for a property budget of ₹${budget} Cr. Please contact me.`
  );

  return (
    <section className="loan-section">
      <div className="loan-container">
        <div className="loan-left">
          <p className="loan-eyebrow">// YOUR LOAN, IN PLAIN WORDS</p>

          <h2>
            How the money works for{" "}
            <span>{formatCrores(propertyPrice)}</span> home
          </h2>

          <p className="loan-description">
            Here's a simple breakdown of what buying a home at this budget
            could look like.
          </p>

          <div className="loan-cards">
            <div className="loan-card">
              <p>YOU PAY UPFRONT</p>
              <h3>{formatCrores(upfrontPayment)}</h3>
              <span>20% down payment</span>
            </div>

            <div className="loan-card">
              <p>THE BANK LENDS</p>
              <h3>{formatCrores(bankLoan)}</h3>
              <span>80% home loan</span>
            </div>

            <div className="loan-card">
              <p>YOU REPAY MONTHLY</p>
              <h3>
                {monthlyEMI === null ? "Select tenure" : formatINR(monthlyEMI)}
              </h3>
              <span>Estimated monthly EMI</span>
            </div>
          </div>

          <div className="loan-adjustments">
            <div className="loan-adjustment">
              <div className="loan-adjustment-heading">
                <label htmlFor="loan-down-payment">Down Payment</label>
                <strong>{downPaymentPercentage}%</strong>
              </div>

              <input
                id="loan-down-payment"
                type="range"
                min="0"
                max="100"
                step="1"
                value={downPaymentPercentage}
                onChange={(event) =>
                  setDownPaymentPercentage(Number(event.target.value))
                }
              />

              <div className="loan-slider-labels">
                <span>0%</span>
                <span>100%</span>
              </div>
            </div>

            <div className="loan-adjustment">
              <div className="loan-adjustment-heading">
                <label htmlFor="loan-tenure">Loan Tenure</label>
                <strong>{loanTenureYears} Years</strong>
              </div>

              <input
                id="loan-tenure"
                type="range"
                min="0"
                max="30"
                step="1"
                value={loanTenureYears}
                onChange={(event) =>
                  setLoanTenureYears(Number(event.target.value))
                }
              />

              <div className="loan-slider-labels">
                <span>0 Years</span>
                <span>30 Years</span>
              </div>
            </div>

            <div className="loan-adjustment">
              <div className="loan-adjustment-heading">
                <label htmlFor="loan-interest-rate">Rate of Interest</label>
                <strong>{annualInterestRate.toFixed(1)}%</strong>
              </div>

              <input
                id="loan-interest-rate"
                type="range"
                min="5"
                max="15"
                step="0.1"
                value={annualInterestRate}
                onChange={(event) =>
                  setAnnualInterestRate(Number(event.target.value))
                }
              />

              <div className="loan-slider-labels">
                <span>5%</span>
                <span>15%</span>
              </div>
            </div>
          </div>
          <p className="loan-note">
            <strong>Can you comfortably afford it?</strong> Ideally, keep your
            home loan EMI around 40% of your monthly income. For this budget,
            that means an estimated monthly income of{" "}
            <strong>
              {requiredMonthlyIncome === null
                ? "Select a loan tenure to calculate"
                : formatINR(requiredMonthlyIncome)}
            </strong>.
          </p>

          <div className="loan-buttons">
            <a
              href="https://wa.me/?text=Hi%2C%20I%20would%20like%20to%20speak%20to%20a%20home%20loan%20advisor."
              target="_blank"
              rel="noopener noreferrer"
              className="loan-primary-button"
            >
              Talk to a loan advisor ↗
            </a>

            <a
              href={`https://wa.me/?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="loan-secondary-button"
            >
              WhatsApp an Advisor ↗
            </a>
          </div>

          <p className="loan-disclaimer">
            *Illustrative calculation based on 20% down payment, 8.5% annual
            interest and 20-year tenure. Actual terms depend on the lender.
          </p>
        </div>

        <div className="loan-right">
          <div className="loan-steps-card">
            <p className="steps-eyebrow">// SIMPLE. PERSONAL. NO PRESSURE.</p>

            <h3>Getting started is easy.</h3>

            <div className="loan-step">
              <span>01</span>
              <div>
                <h4>Tell us when to call</h4>
                <p>
                  Tap the button and leave a number and a good time. No
                  documents, no form.
                </p>
              </div>
            </div>

            <div className="loan-step">
              <span>02</span>
              <div>
                <h4>Explore your options</h4>
                <p>
                  An advisor calls you and shows which banks suit this budget.
                </p>
              </div>
            </div>

            <div className="loan-step">
              <span>03</span>
              <div>
                <h4>You decide</h4>
                <p>
                  Nothing is sent until you ask for the call.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
