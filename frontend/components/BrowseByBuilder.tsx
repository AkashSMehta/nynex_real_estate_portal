
"use client";

import { useState } from "react";
import "./BrowseByBuilder.css";

type Project = {
  name: string;
  location: string;
  status: string;
  price: number;
};

type Builder = {
  name: string;
  projectCount: number;
  startingPrice: number;
  projects: Project[];
};

const builders: Builder[] = [
  {
    name: "Godrej",
    projectCount: 5,
    startingPrice: 0.95,
    projects: [
      { name: "Godrej Trilogy", location: "Worli", status: "New Launch", price: 0.95 },
      { name: "Godrej Thane", location: "Thane", status: "New Launch", price: 1.02 },
      { name: "Godrej Bandra Bay", location: "Bandra", status: "New Launch", price: 4.95 },
      { name: "Godrej Reserve", location: "Kandivali", status: "Under Construction", price: 1.05 },
    ],
  },
  {
    name: "Lodha",
    projectCount: 4,
    startingPrice: 1.5,
    projects: [
      { name: "Lodha Worli", location: "Worli", status: "New Launch", price: 5.5 },
      { name: "Lodha Bellevue", location: "Mahalaxmi", status: "Ready to Move", price: 4.2 },
      { name: "Lodha Crown", location: "Thane", status: "Under Construction", price: 0.85 },
      { name: "Lodha Woods", location: "Kandivali", status: "Under Construction", price: 1.5 },
    ],
  },
  {
    name: "Runwal Group",
    projectCount: 6,
    startingPrice: 0.8,
    projects: [
      { name: "Runwal Sanctuary", location: "Mulund", status: "New Launch", price: 1.4 },
      { name: "Runwal Gardens", location: "Dombivli", status: "Ready to Move", price: 0.8 },
      { name: "Runwal Pinnacle", location: "Mulund", status: "Under Construction", price: 1.8 },
      { name: "Runwal Avenue", location: "Kanjurmarg", status: "Under Construction", price: 1.25 },
    ],
  },
  {
    name: "L&T Realty",
    projectCount: 8,
    startingPrice: 1.2,
    projects: [
      { name: "L&T Emerald Isle", location: "Powai", status: "Ready to Move", price: 1.8 },
      { name: "L&T Rejuve 360", location: "Mulund", status: "Under Construction", price: 1.2 },
      { name: "L&T Island Cove", location: "Mahim", status: "New Launch", price: 2.1 },
      { name: "L&T Seawoods", location: "Seawoods", status: "Under Construction", price: 1.5 },
    ],
  },
];

const formatPrice = (price: number) =>
  `₹${price.toFixed(2)} Cr`;

export default function BrowseByBuilder() {
  const [selectedBuilder, setSelectedBuilder] = useState("Godrej");

  const activeBuilder =
    builders.find((builder) => builder.name === selectedBuilder) ??
    builders[0];

  return (
    <section className="builder-section">
      <div className="builder-container">
        <div className="builder-heading">
          <p className="builder-eyebrow">// BROWSE BY BUILDER</p>
          <h2>Know the builder, Then the building.</h2>
          <p className="builder-subtitle">
            Pick a developer to see all of its projects in Mumbai,
            with what fits your budget marked.
          </p>
        </div>

        <div className="builder-content">
          <div className="builder-list">
            {builders.map((builder) => (
              <button
                type="button"
                key={builder.name}
                className={`builder-item ${
                  selectedBuilder === builder.name ? "active" : ""
                }`}
                onClick={() => setSelectedBuilder(builder.name)}
              >
                <span className="builder-name">{builder.name}</span>
                <span className="builder-meta">
                  {builder.projectCount} Projects · From{" "}
                  {formatPrice(builder.startingPrice)}
                </span>
              </button>
            ))}
          </div>

          <div className="builder-projects">
            <p className="projects-eyebrow">
              // BROWSE BY BUILDER
            </p>

            {activeBuilder.projects.map((project) => (
              <div className="builder-project" key={project.name}>
                <div className="project-details">
                  <h3>{project.name}</h3>
                  <p>
                    {project.location} · {project.status}
                  </p>
                </div>

                <span className="project-price">
                  {formatPrice(project.price)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
