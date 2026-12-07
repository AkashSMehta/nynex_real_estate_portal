
"use client";

import { useState } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import NewsletterFooter from "@/components/NewsletterFooter";
import "./about.css";

const directors = [
    {
        name: "Chirag Dholakia",
        experience: "21 Years of experience in financial markets",
        image: "/images/director-1.png",
    },
    {
        name: "Nirav Vyaas",
        experience: "18 Years of experience in financial markets",
        image: "/images/director-2.png",
    },
    {
        name: "Bhavya Sanghani",
        experience: "18 Years of experience in financial markets",
        image: "/images/director-3.png",
    },
];

const values = [
    {
        number: "01",
        title: "Client Partnerships",
        description: "Partnering with clients at every step.",
    },
    {
        number: "02",
        title: "Lasting Relationships",
        description: "Building connections that grow over time.",
    },
    {
        number: "03",
        title: "Trust & Transparency",
        description: "Making every interaction reliable and clear.",
    },
    {
        number: "04",
        title: "Personalized Guidance",
        description:
            "Delivering tailored solutions that bring financial peace of mind and confidence.",
    },
    {
        number: "05",
        title: "Empowering Dreams",
        description: "Helping clients pursue their goals.",
    },
];

const faqs = [
    {
        question: "What does the loan advisor actually do?",
        answer:
            "Our loan advisor helps you understand your home loan options, compares suitable lenders, explains monthly payments and guides you through the documentation and approval process.",
    },
    {
        question: "Do I need to share documents now?",
        answer:
            "No. You can explore properties and understand your options first. Documents are required only when you decide to proceed with a relevant service.",
    },
    {
        question: "Is pre-approval really free?",
        answer:
            "You can speak with our team to understand the home loan pre-approval process and the applicable terms before proceeding.",
    },
    {
        question: "How is my monthly payment worked out?",
        answer:
            "Your estimated EMI is calculated using the loan amount, interest rate and repayment tenure. You can adjust these values in our loan calculator to explore different scenarios.",
    },
    {
        question: "New launch, under construction or ready?",
        answer:
            "We help you explore different property stages, understand the available options and find properties that match your requirements.",
    },
];

export default function AboutPage() {
    const [activeValue, setActiveValue] = useState(2);
    const [activeFaq, setActiveFaq] = useState<number | null>(0);

    return (
        <>
            <SiteHeader />

            <main className="about-page">
                {/* WHO WE ARE */}
                <section className="about-intro">
                    <div className="about-intro-title">
                        <h1>WHO WE ARE?</h1>
                    </div>

                    <div className="about-intro-content">
                        <p>
                            Nynex is an AI-powered PropTech marketplace redefining how
                            people discover, explore and invest in real estate. Combining
                            intelligent voice-led property discovery with expert market
                            insights and end-to-end advisory, we make finding the right
                            property smarter, faster and more seamless. From discovery to
                            documentation, we simplify every step of your property journey.
                        </p>

                        <div className="about-intro-actions">
                            <Link href="/contact" className="about-dark-button">
                                Talk to an expert <span>↗</span>
                            </Link>

                            <Link href="/search" className="about-outline-button">
                                Search Property <span className="about-mic-icon">🎙</span>
                            </Link>
                        </div>
                    </div>
                </section>

                {/* DIRECTORS */}
                <section className="about-directors">
                    <h2 className="about-section-title">OUR DIRECTORS</h2>

                    <div className="directors-grid">
                        {directors.map((director, index) => (
                            <article className="director-card" key={index}>
                                <div className="director-image">
                                    <img src={director.image} alt={director.name} />

                                    <div className="director-overlay">
                                        <h3>{director.name}</h3>
                                        <p>{director.experience}</p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* BUILDING TRUST */}
                <section className="about-trust">
                    <div className="trust-heading">
                        <h2>
                            BUILDING TRUST
                            <br />
                            CREATING OPPORTUNITIES
                        </h2>

                        <p>
                            We bring clients and opportunities together through transparent
                            guidance, meaningful relationships and solutions designed
                            around their goals.
                        </p>
                    </div>

                    <div className="trust-values">
                        {values.map((value, index) => (
                            <button
                                type="button"
                                key={value.number}
                                className={`trust-value-card ${activeValue === index ? "active" : ""
                                    } ${index === 3 ? "trust-value-wide" : ""}`}
                                onClick={() => setActiveValue(index)}
                            >
                                <span className="trust-value-number">{value.number}</span>
                                <h3>{value.title}</h3>
                                <p>{value.description}</p>
                            </button>
                        ))}
                    </div>
                </section>

                {/* VISION */}
                <section className="about-vision">
                    <h2 className="about-section-title">OUR VISION</h2>
                    <h3>Helping you move forward with confidence.</h3>

                    <p>
                        Our vision is to help clients feel confident about their future
                        and achieve their financial goals through personalised strategies
                        and trusted guidance. We strive to build multi-generational
                        relationships, create lasting value and go beyond expectations.
                    </p>
                </section>

                {/* FAQ */}
                <section className="about-faq">
                    <div className="about-faq-heading">
                        <span className="about-faq-eyebrow">// &nbsp; FAQ</span>
                        <h2>
                            Answered before
                            <br />
                            you ask.
                        </h2>
                    </div>

                    <div className="about-faq-list">
                        {faqs.map((faq, index) => (
                            <div
                                className={`about-faq-item ${activeFaq === index ? "open" : ""
                                    }`}
                                key={index}
                            >
                                <button
                                    type="button"
                                    className="about-faq-question"
                                    onClick={() =>
                                        setActiveFaq(activeFaq === index ? null : index)
                                    }
                                    aria-expanded={activeFaq === index}
                                >
                                    <span>{faq.question}</span>
                                    <span className="about-faq-icon">
                                        {activeFaq === index ? "−" : "+"}
                                    </span>
                                </button>

                                {activeFaq === index && (
                                    <p className="about-faq-answer">{faq.answer}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

            </main>

            <NewsletterFooter />
        </>
    );
}
