
"use client";

import { useEffect, useRef, useState } from "react";
import "./WhyNynex.css";

const steps = [
  {
    number: "1",
    title: "Discover",
    description:
      "Say it, tap it or drag the tide. Every home in Mumbai and Dubai, in one view.",
  },
  {
    number: "2",
    title: "Decide",
    description:
      "Verified details, floor plans and site visits arranged by one advisor.",
  },
  {
    number: "3",
    title: "Finance",
    description:
      "See your monthly payment as you move the budget. Get pre-approved at no cost, without a form.",
  },
  {
    number: "4",
    title: "Move in",
    description:
      "The same Nynex advisor stays with you from shortlist to keys.",
  },
];

const statistics = [
  { value: 1240, suffix: "+", label: "Homes Sold" },
  { value: 38, suffix: "+", label: "Live Projects" },
  { value: 6, suffix: "+", label: "Cities" },
  { value: 850, suffix: "+", label: "Loans Arranged" },
];

export default function WhyNynex() {
  const [activeStep, setActiveStep] = useState(1);
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const [hasStarted, setHasStarted] = useState(false);

  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const statsRef = useRef<HTMLDivElement | null>(null);

  // Activate timeline steps while scrolling
  useEffect(() => {
    const handleScroll = () => {
      const triggerLine = window.innerHeight * 0.55;
      let currentStep = 0;

      stepRefs.current.forEach((step, index) => {
        if (step && step.getBoundingClientRect().top <= triggerLine) {
          currentStep = index;
        }
      });

      setActiveStep(currentStep);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Start statistics animation when the numbers enter the screen
  useEffect(() => {
    const element = statsRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [hasStarted]);

  // Count up animation
  useEffect(() => {
    if (!hasStarted) return;

    const duration = 1800;
    const startTime = performance.now();
    let animationFrame: number;

    const animate = (currentTime: number) => {
      const progress = Math.min(
        (currentTime - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      setCounts(
        statistics.map((stat) =>
          Math.floor(stat.value * easedProgress)
        )
      );

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [hasStarted]);

  return (
    <section className="why-nynex">

      <div className="why-main">

        <div className="why-intro">
          <p className="why-eyebrow">// WHY NYNEX</p>

          <h2>
            One gesture. One
            <br />
            team. One account.
          </h2>

          <p className="why-intro-description">
            Most buyers juggle a portal, a broker, a bank and a stack
            of paperwork. Nynex joins them: the budget you drag to
            find homes is the same one that gets your loan pre-approved.
          </p>
        </div>

        <div className="why-timeline">

          <div className="why-timeline-line">
            <div
              className="why-timeline-progress"
              style={{
                height: `${(activeStep / 3) * 100}%`,
              }}
            />
          </div>

          {steps.map((step, index) => (
            <div
              className={`why-step ${
                index <= activeStep ? "active" : ""
              }`}
              key={step.number}
              ref={(element) => {
                stepRefs.current[index] = element;
              }}
            >
              <div className="why-step-number">
                {step.number}
              </div>

              <div className="why-step-content">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}

        </div>

      </div>

      <div className="why-statistics" ref={statsRef}>
        {statistics.map((stat, index) => (
          <div className="why-stat" key={stat.label}>
            <h3>
              {counts[index]}
              {stat.suffix}
            </h3>

            <p>{stat.label}</p>
          </div>
        ))}
      </div>

    </section>
  );
}
