
"use client";

import { useState } from "react";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Ashish Jha",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces",
    review:
      "Great experience! The team was helpful and made finding the right property much easier.",
    rating: 5,
  },
  {
    name: "Rahul Mehta",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=faces",
    review:
      "Very professional team. Loved the smooth coordination and personalised assistance.",
    rating: 5,
  },
  {
    name: "Amit Sharma",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces",
    review:
      "Quick responses, great support and a very smooth site visit experience.",
    rating: 5,
  },
  {
    name: "Vikram Shah",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop&crop=faces",
    review:
      "The team helped me understand my options and made the property search simple.",
    rating: 5,
  },
  {
    name: "Neeraj Kapoor",
    image: "https://images.unsplash.com/photo-1504257432389-52343af06ae3?w=120&h=120&fit=crop&crop=faces",
    review:
      "A seamless experience from the first enquiry to arranging the property visit.",
    rating: 5,
  },
  {
    name: "Karan Patel",
    image: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=120&h=120&fit=crop&crop=faces",
    review:
      "Helpful guidance throughout the process. I really appreciated the quick communication.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((current) =>
      current === testimonials.length - 1 ? 0 : current + 1
    );
  };

  const previousSlide = () => {
    setActiveIndex((current) =>
      current === 0 ? testimonials.length - 1 : current - 1
    );
  };

  return (
    <section className="testimonials-section">

      <div className="testimonials-inner">

        <div className="testimonials-heading">
          <p>What Our Clients Say</p>

          <h2>
            Trusted by Buyers.
            <br />
            Proven Through Experiences.
          </h2>
        </div>

        <div className="testimonials-carousel">

          <button
            className="testimonial-arrow testimonial-prev"
            onClick={previousSlide}
            aria-label="Previous testimonials"
            type="button"
          >
            &#8592;
          </button>

          <div className="testimonials-viewport">
            <div
              className="testimonials-track"
              style={{
                transform: `translateX(-${activeIndex * 33.333333}%)`,
              }}
            >
              {testimonials.map((item, index) => (
                <article
                  className="testimonial-card"
                  key={index}
                >
                  <img
                    className="testimonial-avatar"
                    src={item.image}
                    alt={`${item.name} portrait`}
                  />

                  <p className="testimonial-review">
                    "{item.review}"
                  </p>

                  <div className="testimonial-card-footer">
                    <span className="testimonial-name">
                      {item.name}
                    </span>

                    <span
                      className="testimonial-rating"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {"★".repeat(item.rating)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <button
            className="testimonial-arrow testimonial-next"
            onClick={nextSlide}
            aria-label="Next testimonials"
            type="button"
          >
            &#8594;
          </button>

        </div>

      </div>

    </section>
  );
}
