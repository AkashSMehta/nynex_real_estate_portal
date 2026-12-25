
"use client";

import { useRouter } from "next/navigation";
import type { CSSProperties } from "react";
import "./DeveloperNetwork.css";


const developers = [
  { name: "Godrej Properties", x: 20, y: 45 },
  { name: "Lodha Developers", x: 30, y: 50 },
  { name: "Kalpataru Developers", x: 45, y: 79 },
  { name: "Adani Realty", x: 70, y: 62 },
  { name: "Raymond Realty", x: 83, y: 73 },
  { name: "Oberoi Realty", x: 59, y: 89 },
  { name: "Runwal Developers", x: 25, y: 90 },
  { name: "Rustomjee", x: 8, y: 70 },
  { name: "Birla Estates", x: 35, y: 75 },
  { name: "Prestige Group", x: 57, y: 70 },
  { name: "Shapoorji Pallonji", x: 19, y: 78 },
  { name: "L&T Realty", x: 77, y: 87 },
  { name: "Embassy Group", x: 9, y: 93 },
  { name: "Satellite Group", x: 5, y: 38 },
];


export default function DeveloperNetwork() {
  const router = useRouter();

  const openDeveloper = (developer: string) => {
    router.push(
      `/search?developer=${encodeURIComponent(developer)}`
    );
  };

  return (
    <section className="developer-network-section">

      <div className="developer-network-heading">
        <span className="developer-network-eyebrow">
          THE NYNEX CONNECTION
        </span>

        <h2>
          Nynex's Real Estate Developer Network
        </h2>

        <p>
          Explore leading real estate developers connected through
          the Nynex property network.
        </p>
      </div>

      <div className="developer-network-map">

        <div className="network-background-overlay" />

        <svg
          className="network-connections"
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {developers.map((developer) => (
            <line
              key={developer.name}
              x1="500"
              y1="300"
              x2={developer.x * 10}
              y2={developer.y * 6}
              className="network-line"
            />
          ))}

          <circle
            cx="500"
            cy="300"
            r="95"
            className="network-center-ring"
          />

          <circle
            cx="500"
            cy="300"
            r="125"
            className="network-center-ring outer"
          />
        </svg>

        {/* MUMBAI DEVELOPERS */}
        {developers.map((developer) => (
          <button
            type="button"
            key={developer.name}
            className="developer-network-marker"
            style={
              {
                left: `${developer.x}%`,
                top: `${developer.y}%`,
              } as CSSProperties
            }
            onClick={() => openDeveloper(developer.name)}
            aria-label={`Explore projects by ${developer.name}`}
          >
            <span className="developer-marker-dot" />

            <span className="developer-marker-label">
              {developer.name}
            </span>
          </button>
        ))}

        {/* CENTRAL NYNEX HUB */}
        <div className="developer-network-center">

          <div className="developer-network-logo">
            <img
              src="/images/nynex_logo.png"
              alt="Nynex"
            />
          </div>

          <span>NYNEX</span>

          <small>REAL ESTATE NETWORK</small>

        </div>

        {/* NYNEX DUBAI - CLICKABLE */}
        <button
          type="button"
          className="developer-network-marker nynex-dubai-marker"
          onClick={() => openDeveloper("Nynex Dubai")}
          aria-label="Explore Nynex Dubai"
        >
          <span className="developer-marker-dot" />
          <span className="developer-marker-label">
            NYNEX DUBAI
          </span>
        </button>

        <div className="network-map-caption">
          <span className="network-live-dot" />
          CONNECTING MUMBAI REAL ESTATE
        </div>

      </div>
    </section>
  );
}
