
"use client";

import "./AboutNynex.css";

const aboutCards = [
  {
    number: "01",
    label: "WHO WE ARE",
    title: "One place to find a home and finance it.",
    highlight: ["find", "finance"],
    description:
      "Nynex brings verified new homes in Mumbai and Dubai together with a loan advisor who stays with you from first tap to sanction.",
    position: "about-card-one",
  },
  {
    number: "02",
    label: "VERIFIED, ALWAYS",
    title: "Every project, verified.",
    highlight: ["verified"],
    description:
      "Explore trusted property information and discover projects with greater transparency and confidence.",
    position: "about-card-two",
  },
  {
    number: "03",
    label: "FINANCE MADE SIMPLE",
    title: "The right home, with the right guidance.",
    highlight: ["right guidance"],
    description:
      "Understand your home loan options and get support from your first enquiry to your financing decision.",
    position: "about-card-three",
  },
  {
    number: "04",
    label: "YOUR NEXT CHAPTER",
    title: "Find a place that feels like yours.",
    highlight: ["feels like yours"],
    description:
      "From discovering properties to exploring your options, make your next move with Nynex.",
    position: "about-card-four",
  },
];

function renderTitle(title: string, highlights: string[]) {
  const words = title.split(" ");
  return words.map((word, index) => {
    const cleanWord = word.replace(/[.,]/g, "");
    const isHighlighted = highlights.some((highlight) =>
      highlight.split(" ").includes(cleanWord)
    );

    return (
      <span
        key={index}
        className={isHighlighted ? "about-highlight" : ""}
      >
        {word}{" "}
      </span>
    );
  });
}

export default function AboutNynex() {
  return (
    <section className="about-nynex">

      <div className="about-intro">
        <div className="about-intro-inner">
          <div className="about-intro-left">
            <p className="about-eyebrow">// ABOUT NYNEX</p>
            <h2>
              A smarter way to
              <br />
              find your place in the world.
            </h2>
          </div>

          <div className="about-intro-right">
            <p>
              Nynex makes finding the right property simple and seamless.
              Whether you're looking to buy, rent or explore, discover
              properties with a smarter, easier search experience.
            </p>
          </div>
        </div>
      </div>

      <div className="about-parallax">
        <div className="about-parallax-overlay" />

        <div className="about-cards-container">
          {aboutCards.map((card) => (
            <article
              className={`about-info-card ${card.position}`}
              key={card.number}
            >
              <p className="about-card-eyebrow">
                // {card.number}. {card.label}
              </p>

              <h3>
                {renderTitle(card.title, card.highlight)}
              </h3>

              <p className="about-card-description">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>

    </section>
  );
}
