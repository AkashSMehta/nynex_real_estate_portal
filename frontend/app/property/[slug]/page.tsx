
"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import "./property.css";
import SiteHeader from "@/components/SiteHeader";
import NewsletterFooter from "@/components/NewsletterFooter";

type Configuration = {
  type: string;
  price: string;
  area: string;
  pricePerSqFt?: string;
  monthlyPayment?: string;
  floorPlan?: string;
};

type Property = {
  name: string;
  location: string;
  price: string;
  images: string[];
  builder: string;
  status: string;
  possession: string;
  rera: string;
  area: string;
  propertyType?: string;
  configurations: Configuration[];
  amenities: string[];
  locationAdvantages: {
    name: string;
    distance: string;
  }[];
  description: string;
  highlights?: string[];
};

const sampleProperties: Record<string, Property> = {
  "bandra-bay": {
    name: "Bandra Bay",
    location: "Bandra, Western Suburbs",
    price: "₹1.1 Cr",
    builder: "Godrej Realty",
    status: "Under Construction",
    possession: "2028",
    rera: "2356/4564/5254",
    area: "Central Suburbs",
    propertyType: "Residential",
    description:
      "Enjoy efficient access to the Bandra-Worli Sea Link, Central Railway and Western Express Highway. The project offers convenient connectivity to important destinations, lifestyle hotspots, and everyday essentials.",
    images: [
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
    ],
    configurations: [
      {
        type: "1 BHK",
        price: "₹1.1 Cr",
        area: "475 sq ft",
        pricePerSqFt: "₹2,158",
        monthlyPayment: "₹76,256",
        floorPlan: "1 BHK floor plan",
      },
      {
        type: "2 BHK",
        price: "₹1.6 Cr",
        area: "650 sq ft",
        pricePerSqFt: "₹2,462",
        monthlyPayment: "₹1,10,920",
        floorPlan: "2 BHK floor plan",
      },
    ],
    amenities: [
      "Landscape podium garden",
      "Clubhouse and gym",
      "Children's play area",
      "Covered parking",
      "24/7 security & CCTV",
      "Multipurpose hall",
      "Jogging track and park",
    ],
    locationAdvantages: [
      { name: "Railway / Metro", distance: "Nearby" },
      { name: "School & Hospital", distance: "Nearby" },
    ],
  },

  avyaan: {
    name: "Avyaan",
    location: "Mumbai, Malad",
    price: "₹40 L",
    builder: "Sample Developer",
    status: "Under Construction",
    possession: "2028",
    rera: "Coming Soon",
    area: "Western Suburbs",
    propertyType: "Residential",
    description:
      "Explore modern residential living at Avyaan, Malad. Discover thoughtfully planned homes with convenient access to everyday essentials and important destinations.",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
    ],
    configurations: [
      {
        type: "1 BHK",
        price: "₹40 L",
        area: "400 sq ft",
        pricePerSqFt: "₹10,000",
        monthlyPayment: "₹27,740",
        floorPlan: "1 BHK floor plan",
      },
      {
        type: "2 BHK",
        price: "₹65 L",
        area: "600 sq ft",
        pricePerSqFt: "₹10,833",
        monthlyPayment: "₹45,080",
        floorPlan: "2 BHK floor plan",
      },
    ],
    amenities: [
      "Gymnasium",
      "Clubhouse",
      "Landscaped garden",
      "Children's play area",
      "24/7 security",
      "Multipurpose hall",
      "Indoor games",
    ],
    locationAdvantages: [
      { name: "Railway / Metro", distance: "Nearby" },
      { name: "School & Hospital", distance: "Nearby" },
    ],
  },

  "premium-residences": {
    name: "Premium Residences",
    location: "Mumbai, Andheri",
    price: "₹85 L",
    builder: "Sample Developer",
    status: "Under Construction",
    possession: "December 2028",
    rera: "Sample RERA Number",
    area: "Western Suburbs",
    propertyType: "Residential",
    description:
      "Premium Residences offers thoughtfully designed homes in Andheri, Mumbai. Explore comfortable living spaces with convenient access to important destinations. All project details shown here are temporary sample information.",
    images: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
    ],
    configurations: [
      {
        type: "2 BHK",
        area: "850 sq.ft.",
        price: "₹85 L onwards",
      },
    ],
    highlights: [
      "Contemporary architecture",
      "Thoughtfully planned homes",
      "Convenient connectivity",
      "Modern lifestyle amenities",
    ],
    amenities: [
      "Swimming Pool",
      "Gymnasium",
      "Clubhouse",
      "Landscaped Garden",
      "Children's Play Area",
      "Indoor Games",
    ],
    locationAdvantages: [
      { name: "Railway Station", distance: "Nearby" },
      { name: "Shopping Centres", distance: "Nearby" },
      { name: "Schools", distance: "Nearby" },
      { name: "Hospitals", distance: "Nearby" },
    ],
  },

  "skyline-towers": {
    name: "Skyline Towers",
    location: "Mumbai, Goregaon",
    price: "₹1.2 Cr",
    builder: "Sample Developer",
    status: "Under Construction",
    possession: "December 2029",
    rera: "Sample RERA Number",
    area: "Western Suburbs",
    propertyType: "Residential",
    description:
      "Skyline Towers brings contemporary residential living to Goregaon, Mumbai. Discover spacious homes and lifestyle features in a well-connected neighbourhood. All project details shown here are temporary sample information.",
    images: [
      "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
    ],
    configurations: [
      {
        type: "3 BHK",
        area: "1150 sq.ft.",
        price: "₹1.2 Cr onwards",
      },
    ],
    highlights: [
      "Modern high-rise development",
      "Spacious residential layouts",
      "Well-connected location",
      "Lifestyle amenities",
    ],
    amenities: [
      "Swimming Pool",
      "Gymnasium",
      "Clubhouse",
      "Landscaped Garden",
      "Children's Play Area",
      "Covered Parking",
    ],
    locationAdvantages: [
      { name: "Railway Station", distance: "Nearby" },
      { name: "Shopping Centres", distance: "Nearby" },
      { name: "Schools", distance: "Nearby" },
      { name: "Hospitals", distance: "Nearby" },
    ],
  },

  "the-residences": {
    name: "The Residences",
    location: "Mumbai, Worli",
    price: "₹2.5 Cr",
    builder: "Sample Developer",
    status: "Under Construction",
    possession: "December 2029",
    rera: "Sample RERA Number",
    area: "South Mumbai",
    propertyType: "Residential",
    description:
      "The Residences offers premium residential spaces in Worli, Mumbai. Enjoy thoughtfully planned homes with access to key destinations across the city. All project details shown here are temporary sample information.",
    images: [
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
    ],
    configurations: [
      {
        type: "3 BHK",
        area: "1450 sq.ft.",
        price: "₹2.5 Cr onwards",
      },
    ],
    highlights: [
      "Premium residential development",
      "Spacious living areas",
      "Prime city location",
      "Contemporary design",
    ],
    amenities: [
      "Swimming Pool",
      "Gymnasium",
      "Clubhouse",
      "Landscaped Garden",
      "Children's Play Area",
      "Indoor Games",
    ],
    locationAdvantages: [
      { name: "Railway Station", distance: "Nearby" },
      { name: "Shopping Centres", distance: "Nearby" },
      { name: "Schools", distance: "Nearby" },
      { name: "Hospitals", distance: "Nearby" },
    ],
  },

  "luxury-heights": {
    name: "Luxury Heights",
    location: "Mumbai, South Mumbai",
    price: "₹4.5 Cr",
    builder: "Sample Developer",
    status: "Under Construction",
    possession: "December 2030",
    rera: "Sample RERA Number",
    area: "South Mumbai",
    propertyType: "Residential",
    description:
      "Luxury Heights features premium residential spaces in South Mumbai. Explore spacious homes designed for comfortable urban living. All project details shown here are temporary sample information.",
    images: [
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
    ],
    configurations: [
      {
        type: "4 BHK",
        area: "1850 sq.ft.",
        price: "₹4.5 Cr onwards",
      },
    ],
    highlights: [
      "Luxury residential development",
      "Expansive home layouts",
      "Premium neighbourhood",
      "Modern lifestyle features",
    ],
    amenities: [
      "Swimming Pool",
      "Gymnasium",
      "Clubhouse",
      "Landscaped Garden",
      "Children's Play Area",
      "Multipurpose Hall",
    ],
    locationAdvantages: [
      { name: "Railway Station", distance: "Nearby" },
      { name: "Shopping Centres", distance: "Nearby" },
      { name: "Schools", distance: "Nearby" },
      { name: "Hospitals", distance: "Nearby" },
    ],
  },

  "urban-living": {
    name: "Urban Living",
    location: "Mumbai, Dadar",
    price: "₹95 L",
    builder: "Sample Developer",
    status: "Under Construction",
    possession: "December 2028",
    rera: "Sample RERA Number",
    area: "Central Mumbai",
    propertyType: "Residential",
    description:
      "Urban Living offers thoughtfully designed residential homes in Dadar, Mumbai. Experience convenient city living with access to everyday essentials and important destinations. All project details shown here are temporary sample information.",
    images: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1000",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
    ],
    configurations: [
      {
        type: "2 BHK",
        area: "950 sq.ft.",
        price: "₹95 L onwards",
      },
    ],
    highlights: [
      "Modern residential homes",
      "Efficiently planned layouts",
      "Convenient city connectivity",
      "Lifestyle amenities",
    ],
    amenities: [
      "Gymnasium",
      "Clubhouse",
      "Landscaped Garden",
      "Children's Play Area",
      "Covered Parking",
      "Security",
    ],
    locationAdvantages: [
      { name: "Railway Station", distance: "Nearby" },
      { name: "Shopping Centres", distance: "Nearby" },
      { name: "Schools", distance: "Nearby" },
      { name: "Hospitals", distance: "Nearby" },
    ],
  },
};

// TEMPORARY PROPERTY DETAILS FOR BUDGET DISCOVERY
function createBudgetProperty(
  name: string,
  location: string,
  price: string,
  area: string,
  bhk: number,
  image: string
): Property {
  return {
    name,
    location: `Mumbai, ${location}`,
    price,
    builder: "Sample Developer",
    status: "Under Construction",
    possession: "December 2029",
    rera: "Sample RERA Number",
    area,
    propertyType: "Residential",
    description: `${name} offers thoughtfully planned ${bhk} BHK residential homes in ${location}, Mumbai. Explore comfortable living spaces with convenient access to important destinations. All project details shown here are temporary sample information.`,
    images: [
      image,
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=700",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=700",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700",
    ],
    configurations: [
      {
        type: `${bhk} BHK`,
        price,
        area: "1000 sq.ft.",
        floorPlan: `${bhk} BHK floor plan`,
      },
    ],
    highlights: [
      "Contemporary architecture",
      "Thoughtfully planned homes",
      "Convenient connectivity",
      "Modern lifestyle amenities",
    ],
    amenities: [
      "Swimming Pool",
      "Gymnasium",
      "Clubhouse",
      "Landscaped Garden",
      "Children's Play Area",
      "Covered Parking",
    ],
    locationAdvantages: [
      { name: "Railway Station", distance: "Nearby" },
      { name: "Shopping Centres", distance: "Nearby" },
      { name: "Schools", distance: "Nearby" },
      { name: "Hospitals", distance: "Nearby" },
    ],
  };
}

const budgetProperties: Record<string, Property> = {
  "the-address": createBudgetProperty(
    "The Address",
    "Ghatkopar East",
    "₹11.5 Cr",
    "Central Suburbs",
    2,
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000"
  ),

  "lodha-bel-air": createBudgetProperty(
    "Lodha Bel Air",
    "Jogeshwari West",
    "₹18.5 Cr",
    "Western Suburbs",
    2,
    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000"
  ),

  "arihant-aspire": createBudgetProperty(
    "Arihant Aspire",
    "Panvel",
    "₹8.5 Cr",
    "Harbour & Navi Mumbai",
    1,
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000"
  ),

  "sea-view-residences": createBudgetProperty(
    "Sea View Residences",
    "Prabhadevi",
    "₹75 Cr",
    "South Mumbai",
    3,
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000"
  ),

  "runwal-gardens": createBudgetProperty(
    "Runwal Gardens",
    "Dombivli",
    "₹9.8 Cr",
    "Central Suburbs",
    2,
    "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000"
  ),

  "oberoi-sky-city": createBudgetProperty(
    "Oberoi Sky City",
    "Borivali East",
    "₹32 Cr",
    "Western Suburbs",
    3,
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000"
  ),

  "harbour-heights": createBudgetProperty(
    "Harbour Heights",
    "Seawoods",
    "₹13.2 Cr",
    "Harbour & Navi Mumbai",
    2,
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1000"
  ),

  "worli-sea-face": createBudgetProperty(
    "Worli Sea Face",
    "Worli",
    "₹95 Cr",
    "South Mumbai",
    4,
    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1000"
  ),
};

const similarHomes = [
  {
    name: "Avyaan",
    location: "Mumbai, Malad",
    price: "₹40 L",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500",
    slug: "avyaan",
  },
  {
    name: "Aarambh",
    location: "Mumbai, Malad",
    price: "₹42 L",
    image:
      "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=500",
    slug: "avyaan",
  },
  {
    name: "Godrej Thane",
    location: "Thane",
    price: "₹1.2 Cr",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500",
    slug: "bandra-bay",
  },
  {
    name: "Godrej Thane",
    location: "Thane",
    price: "₹1.2 Cr",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=500",
    slug: "bandra-bay",
  },
];

export default function PropertyPage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug;

  const property = sampleProperties[slug] ?? budgetProperties[slug];

  const [activeConfiguration, setActiveConfiguration] = useState(0);

  if (!property) {
    return (
      <main className="property-page">
        <SiteHeader />

        <div className="property-not-found">
          <h1>Property not found</h1>
          <a href="/search">Back to properties</a>
        </div>

        <NewsletterFooter />
      </main>
    );
  }

  const selectedConfiguration =
    property.configurations[activeConfiguration] ??
    property.configurations[0];

  if (!selectedConfiguration) {
    return (
      <main className="property-page">
        <SiteHeader />
        <div className="property-not-found">
          <h1>Configuration details unavailable</h1>
          <a href="/search">Back to properties</a>
        </div>
        <NewsletterFooter />
      </main>
    );
  }

  return (
    <main className="property-page">
      <SiteHeader />

      {/* PROPERTY INTRODUCTION */}
      <section className="property-intro">
        <a href="/search" className="all-properties-link">
          ← All Properties
        </a>

        <div className="property-title-row">
          <div>
            <h1>{property.name}</h1>
            <p>{property.location}</p>
          </div>

          <div className="property-starting-price">
            <span>Starting from</span>
            <strong>{property.price}</strong>
            <small>
              {selectedConfiguration.type} monthly payment:{" "}
              {selectedConfiguration.monthlyPayment ?? "—"}
            </small>
          </div>
        </div>

        {/* PROPERTY GALLERY */}
        <div className="property-gallery">
          {property.images.map((image, index) => (
            <div
              className={`property-gallery-image property-gallery-image-${index + 1}`}
              key={image}
            >
              <img
                src={image}
                alt={`${property.name} - Image ${index + 1}`}
              />
            </div>
          ))}
        </div>
      </section>

      {/* OVERVIEW AND ENQUIRY CARD */}
      <section className="property-main-content">
        <div className="property-main-left">
          {/* OVERVIEW */}
          <section className="property-detail-section" id="overview">
            <div className="property-section-heading">
              <span>// &nbsp; OVERVIEW</span>
              <h2>About {property.name}</h2>
            </div>

            <div className="property-overview-grid">
              <div className="property-overview-card">
                <span>Builder</span>
                <strong>{property.builder}</strong>
              </div>

              <div className="property-overview-card">
                <span>Status</span>
                <strong>{property.status}</strong>
              </div>

              <div className="property-overview-card">
                <span>Possession</span>
                <strong>{property.possession}</strong>
              </div>

              <div className="property-overview-card">
                <span>Area</span>
                <strong>{property.area}</strong>
              </div>

              <div className="property-overview-card">
                <span>RERA Number</span>
                <strong>{property.rera}</strong>
              </div>

              <div className="property-overview-card">
                <span>Configuration</span>
                <strong>
                  {property.configurations
                    .map((item) => item.type)
                    .join(", ")}
                </strong>
              </div>
            </div>

            <p className="property-description">{property.description}</p>
          </section>

          {/* CONFIGURATION AND PRICES */}
          <section className="property-detail-section" id="configurations">
            <div className="property-section-heading">
              <span>// &nbsp; CONFIGURATION & PRICES</span>
              <h2>Pick your home</h2>
            </div>

            <div className="property-configuration-tabs">
              {property.configurations.map((configuration, index) => (
                <button
                  type="button"
                  key={configuration.type}
                  className={activeConfiguration === index ? "active" : ""}
                  onClick={() => setActiveConfiguration(index)}
                >
                  <strong>{configuration.type}</strong>
                  <span>from {configuration.price}</span>
                </button>
              ))}
            </div>

            <div className="property-configuration-details">
              <div className="property-metrics-grid">
                <div className="property-metric-card">
                  <span>▦</span>
                  <div>
                    <small>Carpet area</small>
                    <strong>{selectedConfiguration.area}</strong>
                  </div>
                </div>

                <div className="property-metric-card">
                  <span>◇</span>
                  <div>
                    <small>Price</small>
                    <strong>{selectedConfiguration.price}</strong>
                  </div>
                </div>

                <div className="property-metric-card">
                  <span>⌘</span>
                  <div>
                    <small>Price per sq ft</small>
                    <strong>
                      {selectedConfiguration.pricePerSqFt ?? "—"}
                    </strong>
                  </div>
                </div>

                <div className="property-metric-card">
                  <span>▣</span>
                  <div>
                    <small>Monthly payment</small>
                    <strong>
                      {selectedConfiguration.monthlyPayment ?? "—"}
                    </strong>
                  </div>
                </div>

                <div className="property-metric-card">
                  <span>♧</span>
                  <div>
                    <small>Within your budget</small>
                    <strong>—</strong>
                  </div>
                </div>

                <div className="property-metric-card">
                  <span>◉</span>
                  <div>
                    <small>Down payment</small>
                    <strong>—</strong>
                  </div>
                </div>
              </div>

              <div className="property-floorplan-card">
                <div className="property-floorplan-icon">▧</div>

                <strong>
                  {selectedConfiguration.floorPlan ??
                    `${selectedConfiguration.type} floor plan`}
                </strong>

                <p>Upload or view the floor plan of this property.</p>

                <label className="property-upload-button">
                  Upload Image
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(event) => {
                      const file = event.target.files?.[0];

                      if (file) {
                        alert(`Selected file: ${file.name}`);
                      }
                    }}
                  />
                </label>
              </div>
            </div>
          </section>

          {/* AMENITIES */}
          <section className="property-detail-section" id="amenities">
            <div className="property-section-heading">
              <span>// &nbsp; AMENITIES</span>
              <h2>Life inside the project</h2>
            </div>

            <div className="property-amenities-grid">
              {property.amenities.map((amenity) => (
                <div className="property-amenity-item" key={amenity}>
                  <span>✓</span>
                  {amenity}
                </div>
              ))}
            </div>
          </section>

          {/* LOCATION */}
          <section className="property-detail-section" id="location">
            <div className="property-section-heading">
              <span>// &nbsp; LOCATION</span>
              <h2>{property.location}</h2>
            </div>

            <div className="property-map-placeholder">
              <strong>Map</strong>
              <span>Map integration coming soon</span>
            </div>

            <div className="property-location-advantages">
              {property.locationAdvantages.map((place) => (
                <div className="property-location-advantage" key={place.name}>
                  <strong>{place.name}</strong>
                  <span>{place.distance}</span>
                </div>
              ))}
            </div>
          </section>

          {/* VIDEOS */}
          <section className="property-detail-section" id="videos">
            <div className="property-section-heading">
              <span>// &nbsp; VIDEOS</span>
              <h2>See it before you visit</h2>
            </div>

            <div className="property-videos-grid">
              <div className="property-video-card property-video-main">
                <span className="property-video-play">▷</span>
                <div>
                  <strong>Project Walkthrough</strong>
                  <small>Video Coming Soon</small>
                </div>
              </div>

              <div className="property-video-card">
                <span className="property-video-play">▷</span>
                <div>
                  <strong>Sample flat tour</strong>
                  <small>Video Coming Soon</small>
                </div>
              </div>

              <div className="property-video-card">
                <span className="property-video-play">▷</span>
                <div>
                  <strong>Location and neighbourhood</strong>
                  <small>Video Coming Soon</small>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* STICKY ENQUIRY CARD */}
        <aside className="property-enquiry-sidebar">
          <div className="property-enquiry-card">
            <span>{selectedConfiguration.type} From</span>
            <h3>{selectedConfiguration.price}</h3>
            <p>About {selectedConfiguration.area}</p>

            <div className="property-estimated-payment">
              <span>Estimated monthly payment</span>
              <strong>
                {selectedConfiguration.monthlyPayment ?? "—"}
              </strong>
            </div>

            <a href="#property-enquiry" className="property-expert-button">
              Talk to an expert <span>➜</span>
            </a>

            <a href="#property-enquiry" className="property-outline-button">
              Book a visit
            </a>

            <a href="#property-enquiry" className="property-outline-button">
              WhatsApp an advisor
            </a>

            <small>No obligation.</small>
          </div>
        </aside>
      </section>

      {/* SIMILAR HOMES */}
      <section className="property-similar-section">
        <div className="property-section-heading">
          <span>// &nbsp; MORE IN MUMBAI</span>
          <h2>Similar homes</h2>
        </div>

        <div className="property-similar-grid">
          {similarHomes.map((home, index) => (
            <a
              href={`/property/${home.slug}`}
              className="property-similar-card"
              key={`${home.name}-${index}`}
            >
              <div className="property-similar-image">
                <img src={home.image} alt={home.name} />
                <span>New Launch</span>
              </div>

              <h3>{home.name}</h3>
              <p>{home.location}</p>

              <span className="property-similar-price">
                Start From <strong>{home.price}</strong>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ENQUIRY ANCHOR */}
      <div id="property-enquiry" className="property-enquiry-anchor">
        <p>
          Interested in {property.name}? Contact our property advisor to learn
          more about available homes.
        </p>

        <a href="mailto:info@nynex.in">Contact Nynex ↗</a>
      </div>

      <NewsletterFooter />
    </main>
  );
}
