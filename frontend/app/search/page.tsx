
"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import NewsletterFooter from "@/components/NewsletterFooter";
import "./search.css";

type SpeechResultEvent = {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
};

type SpeechRecognitionInstance = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;


type Property = {
  id: number;
  slug: string;
  name: string;
  developer: string;
  location: string;
  locality: string;
  area: string;
  price: string;
  priceInLakhs: number;
  bedrooms: number;
  carpetArea: number;
  image: string;
};


// Temporary sample data.
// These properties will come from the backend/database later.
// Temporary sample data.
// These properties will come from the backend/database later.
const properties: Property[] = [
  {
    id: 1,
    slug: "avyaan",
    name: "Avyaan",
    developer: "Satellite Group",
    location: "Mumbai, Malad West",
    locality: "Malad West",
    area: "Western Suburbs",
    price: "₹40 L",
    priceInLakhs: 40,
    bedrooms: 1,
    carpetArea: 450,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=700",
  },
  {
    id: 2,
    slug: "premium-residences",
    name: "Premium Residences",
    developer: "Godrej Properties",
    location: "Mumbai, Andheri West",
    locality: "Andheri West",
    area: "Western Suburbs",
    price: "₹85 L",
    priceInLakhs: 85,
    bedrooms: 2,
    carpetArea: 850,
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700",
  },
  {
    id: 3,
    slug: "skyline-towers",
    name: "Skyline Towers",
    developer: "Kalpataru Developers",
    location: "Mumbai, Goregaon East",
    locality: "Goregaon East",
    area: "Western Suburbs",
    price: "₹1.2 Cr",
    priceInLakhs: 120,
    bedrooms: 3,
    carpetArea: 1150,
    image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=700",
  },
  {
    id: 4,
    slug: "the-residences",
    name: "The Residences",
    developer: "Prestige Group",
    location: "Mumbai, Worli",
    locality: "Worli",
    area: "South Mumbai",
    price: "₹2.5 Cr",
    priceInLakhs: 250,
    bedrooms: 3,
    carpetArea: 1450,
    image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=700",
  },
  {
    id: 5,
    slug: "luxury-heights",
    name: "Luxury Heights",
    developer: "Birla Estates",
    location: "Mumbai, South Mumbai",
    locality: "South Mumbai",
    area: "South Mumbai",
    price: "₹4.5 Cr",
    priceInLakhs: 450,
    bedrooms: 4,
    carpetArea: 1850,
    image: "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=700",
  },
  {
    id: 6,
    slug: "urban-living",
    name: "Urban Living",
    developer: "Adani Realty",
    location: "Mumbai, Dadar",
    locality: "Dadar",
    area: "Central Mumbai",
    price: "₹95 L",
    priceInLakhs: 95,
    bedrooms: 2,
    carpetArea: 950,
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=700",
  },
];

const mumbaiLocalities = [
  {
    zone: "South Mumbai",
    locations: [
      "Colaba",
      "Churchgate",
      "Marine Drive",
      "Nariman Point",
      "Fort",
      "Cuffe Parade",
      "Malabar Hill",
      "Walkeshwar",
      "Napean Sea Road",
      "Tardeo",
      "Mahalaxmi",
      "Mumbai Central",
      "Byculla",
      "Lower Parel",
      "Parel",
      "Prabhadevi",
      "Worli",
      "Dadar West",
    ],
  },
  {
    zone: "Western Suburbs",
    locations: [
      "Bandra West",
      "Bandra East",
      "Khar West",
      "Khar East",
      "Santacruz West",
      "Santacruz East",
      "Vile Parle West",
      "Vile Parle East",
      "Andheri West",
      "Andheri East",
      "Jogeshwari West",
      "Jogeshwari East",
      "Goregaon West",
      "Goregaon East",
      "Malad West",
      "Malad East",
      "Kandivali West",
      "Kandivali East",
      "Borivali West",
      "Borivali East",
      "Dahisar West",
      "Dahisar East",
    ],
  },
  {
    zone: "Central Mumbai",
    locations: [
      "Dadar East",
      "Matunga West",
      "Matunga East",
      "Mahim",
      "Sion",
      "Wadala",
      "Antop Hill",
      "King's Circle",
      "Parel East",
      "Lalbaug",
      "Byculla East",
      "Kurla West",
      "Kurla East",
      "Ghatkopar West",
      "Ghatkopar East",
      "Vikhroli West",
      "Vikhroli East",
      "Kanjurmarg",
      "Bhandup West",
      "Bhandup East",
      "Mulund West",
      "Mulund East",
    ],
  },
  {
    zone: "Harbour & Eastern Suburbs",
    locations: [
      "Chembur",
      "Govandi",
      "Mankhurd",
      "Deonar",
      "Tilak Nagar",
      "Chunabhatti",
      "Vidyavihar",
      "Powai",
      "Chandivali",
      "Marol",
      "Saki Naka",
      "Vile Parle East",
      "Trombay",
      "Ghatkopar East",
    ],
  },
];

function interpretSearchQuery(searchText: string) {
  const text = searchText.toLowerCase().replace(/[.,]/g, " ");

  let location = "";
  let bedroom = "";
  let budget = "";
  let developer = "";

  // Detect bedrooms
  const bedroomMatch = text.match(
    /\b([1-5])\s*(?:bhk|bedrooms?|bed\s*rooms?)\b/
  );

  if (bedroomMatch) {
    bedroom = bedroomMatch[1];
  }

  // Detect individual Mumbai localities
  const detectedLocalities: string[] = [];

  const allLocalities = mumbaiLocalities.flatMap(
    (zone) => zone.locations
  );

  // First detect specific names, such as Malad West.
  allLocalities.forEach((locality) => {
    const normalizedLocality = locality.toLowerCase();

    if (text.includes(normalizedLocality)) {
      detectedLocalities.push(locality);
    }
  });

  // Then detect broader names, such as Malad, Bandra or Andheri.
  // This selects both East and West wherever available.
  const broadLocalityNames = [
    "malad",
    "andheri",
    "goregaon",
    "kandivali",
    "borivali",
    "dahisar",
    "bandra",
    "khar",
    "santacruz",
    "vile parle",
    "jogeshwari",
    "dadar",
    "matunga",
    "ghatkopar",
    "kurla",
    "vikhroli",
    "bhandup",
    "mulund",
  ];

  broadLocalityNames.forEach((baseName) => {
    if (text.includes(baseName)) {

      // Check whether the user mentioned a specific East/West locality.
      const hasSpecificLocality = allLocalities.some((locality) => {
        const normalized = locality.toLowerCase();

        return (
          normalized.startsWith(`${baseName} `) &&
          text.includes(normalized)
        );
      });

      // Only expand into multiple localities when no specific locality was mentioned.
      if (!hasSpecificLocality) {
        allLocalities.forEach((locality) => {
          const normalized = locality.toLowerCase();

          if (
            normalized === baseName ||
            normalized.startsWith(`${baseName} `)
          ) {
            if (!detectedLocalities.includes(locality)) {
              detectedLocalities.push(locality);
            }
          }
        });
      }
    }
  });

  // Detect zones
  if (
    text.includes("western suburb") ||
    text.includes("western suburbs")
  ) {
    location = "Western Suburbs";
  } else if (
    text.includes("south mumbai") ||
    text.includes("southern mumbai")
  ) {
    location = "South Mumbai";
  } else if (
    text.includes("central mumbai")
  ) {
    location = "Central Mumbai";
  } else if (
    text.includes("harbour") ||
    text.includes("harbor")
  ) {
    location = "Harbour & Eastern Suburbs";
  }

  // Detect maximum budget
  const budgetMatch = text.match(
    /(?:under|below|less than|up to|upto)\s*₹?\s*(\d+(?:\.\d+)?)\s*(cr|crore|crores|l|lac|lakh|lakhs)\b/
  );

  if (budgetMatch) {
    const amount = Number(budgetMatch[1]);
    const unit = budgetMatch[2];

    const amountInLakhs = unit.startsWith("c")
      ? amount * 100
      : amount;

    if (amountInLakhs <= 50) {
      budget = "under50";
    } else if (amountInLakhs <= 100) {
      budget = "under100";
    } else if (amountInLakhs <= 200) {
      budget = "under200";
    } else if (amountInLakhs <= 500) {
      budget = "under500";
    }
  }

  // Detect developer names from typed or spoken searches.
  const matchedDeveloper = properties.find((property) =>
    text.includes(property.developer.toLowerCase())
  );

  developer = matchedDeveloper?.developer || "";

  return {
    location,
    localities: detectedLocalities,
    bedroom,
    budget,
    developer,
  };
}

function SearchPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedDeveloper, setSelectedDeveloper] = useState(
    searchParams.get("developer") || ""
  );
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [selectedLocalities, setSelectedLocalities] = useState<string[]>([]);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [locationSearch, setLocationSearch] = useState("");
  const [bedroom, setBedroom] = useState("");
  const [budget, setBudget] = useState("");
  const [carpetArea, setCarpetArea] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [message, setMessage] = useState("");

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const spokenQueryRef = useRef("");

  // Apply a search sentence to the search box and filters.
  const applySearch = (searchText: string) => {
    const searchQuery = searchText.trim();

    if (!searchQuery) {
      setMessage("Please enter or speak a property search.");
      return;
    }

    setQuery(searchQuery);
    setMessage("");

    const interpreted = interpretSearchQuery(searchQuery);

    setLocation(interpreted.location);
    setSelectedLocalities(interpreted.localities);
    setBedroom(interpreted.bedroom);
    setBudget(interpreted.budget);
    setCarpetArea("");
    setSelectedDeveloper(interpreted.developer);

    const params = new URLSearchParams();

    params.set("q", searchQuery);

    if (interpreted.developer) {
      params.set("developer", interpreted.developer);
    }

    router.push(`/search?${params.toString()}`);
  };

  // Load the search query when arriving from the homepage.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const searchText = params.get("q") || "";

    if (searchText) {
      setQuery(searchText);

      const interpreted = interpretSearchQuery(searchText);

      setLocation(interpreted.location);
      setSelectedLocalities(interpreted.localities);
      setBedroom(interpreted.bedroom);
      setBudget(interpreted.budget);
      setSelectedDeveloper(interpreted.developer);
    }
  }, []);

  // Typed searches are submitted by pressing Enter.
  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    applySearch(query);
  };

  // Voice search on the search page.
  const startListening = () => {
    setMessage("");

    const browserWindow = window as Window & {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };

    const SpeechRecognition =
      browserWindow.SpeechRecognition ||
      browserWindow.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessage(
        "Voice search is not supported in this browser. Please try Google Chrome or Microsoft Edge."
      );
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }

    spokenQueryRef.current = "";

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      let transcript = "";

      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript + " ";
      }

      const spokenText = transcript.trim();

      spokenQueryRef.current = spokenText;
      setQuery(spokenText);
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      spokenQueryRef.current = "";

      if (event.error === "not-allowed") {
        setMessage(
          "Microphone access was blocked. Please allow microphone access in your browser."
        );
      } else if (event.error === "no-speech") {
        setMessage("We couldn't hear anything. Please try again.");
      } else {
        setMessage("Something went wrong with voice search. Please try again.");
      }
    };

    recognition.onend = () => {
      setIsListening(false);

      const finalQuery = spokenQueryRef.current.trim();

      if (finalQuery) {
        applySearch(finalQuery);
      }
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
      setMessage("Unable to start the microphone. Please try again.");
    }
  };

  // Filter the sample property listings.
  const filteredProperties = properties.filter((property) => {
    const matchesDeveloper =
      !selectedDeveloper || property.developer === selectedDeveloper;
    const matchesLocation =
      !location || property.area === location;

    const matchesLocality =
      selectedLocalities.length === 0 ||
      selectedLocalities.includes(property.locality);

    const matchesBedroom =
      !bedroom || property.bedrooms === Number(bedroom);

    let matchesBudget = true;

    if (budget === "under50") {
      matchesBudget = property.priceInLakhs < 50;
    } else if (budget === "under100") {
      matchesBudget = property.priceInLakhs <= 100;
    } else if (budget === "under200") {
      matchesBudget = property.priceInLakhs <= 200;
    } else if (budget === "under500") {
      matchesBudget = property.priceInLakhs <= 500;
    }

    let matchesCarpetArea = true;

    if (carpetArea === "under500") {
      matchesCarpetArea = property.carpetArea < 500;
    } else if (carpetArea === "500to1000") {
      matchesCarpetArea =
        property.carpetArea >= 500 &&
        property.carpetArea <= 1000;
    } else if (carpetArea === "1000to1500") {
      matchesCarpetArea =
        property.carpetArea > 1000 &&
        property.carpetArea <= 1500;
    } else if (carpetArea === "above1500") {
      matchesCarpetArea = property.carpetArea > 1500;
    }

    return (
      matchesDeveloper &&
      matchesLocation &&
      matchesLocality &&
      matchesBedroom &&
      matchesBudget &&
      matchesCarpetArea
    );
  });

  const clearFilters = () => {
    setLocation("");
    setSelectedLocalities([]);
    setBedroom("");
    setBudget("");
    setCarpetArea("");
    setQuery("");
    setMessage("");
    router.push("/search");
  };

  return (
    <main className="search-page">
      {/* HEADER - SAME AS HOMEPAGE */}
      <SiteHeader />

      <section className="search-content">
        {/* SEARCH BAR */}
        <form className="results-search-form" onSubmit={handleSearch}>
          <a href="/" className="search-back">
            ←
          </a>

          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Describe the property you are looking for..."
            aria-label="Describe the property you are looking for"
          />

          <button
            type="button"
            className={`search-voice-button ${isListening ? "listening" : ""}`}
            onClick={startListening}
          >
            {isListening ? "Listening... Tap to Stop" : "Tap & Speak"}
          </button>
        </form>

        {message && (
          <p className="search-voice-message" role="status">
            {message}
          </p>
        )}

        {/* FILTERS */}
        <div className="search-filters">
          <select
            value={location}
            onChange={(event) => setLocation(event.target.value)}
          >
            <option value="">All Zones</option>
            <option value="South Mumbai">South Mumbai</option>
            <option value="Western Suburbs">Western Suburbs</option>
            <option value="Central Mumbai">Central Mumbai</option>
          </select>

          {/* DEVELOPER FILTER */}
          <select
            value={selectedDeveloper}
            onChange={(event) => {
              const developer = event.target.value;

              router.push(
                developer
                  ? `/search?developer=${encodeURIComponent(developer)}`
                  : "/search"
              );
            }}
          >
            <option value="">All Developers</option>

            {Array.from(
              new Set(properties.map((property) => property.developer))
            )
              .sort()
              .map((developer) => (
                <option key={developer} value={developer}>
                  {developer}
                </option>
              ))}
          </select>

          {/* LOCATION MULTI-SELECT FILTER */}
          <div className="location-filter-wrapper">
            <button
              type="button"
              className="location-filter-button"
              onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
            >
              Locations
              {selectedLocalities.length > 0 && (
                <span className="location-count">
                  {selectedLocalities.length}
                </span>
              )}
              <span className="location-arrow">
                {locationDropdownOpen ? "▲" : "▼"}
              </span>
            </button>

            {locationDropdownOpen && (
              <div className="location-dropdown">
                <input
                  type="text"
                  className="location-search-input"
                  placeholder="Search Mumbai locations..."
                  value={locationSearch}
                  onChange={(event) => setLocationSearch(event.target.value)}
                />

                <div className="location-options">
                  {mumbaiLocalities.map((zone) => {
                    const filteredLocations = zone.locations.filter((locality) =>
                      locality.toLowerCase().includes(locationSearch.toLowerCase())
                    );

                    if (filteredLocations.length === 0) return null;

                    return (
                      <div className="location-zone-group" key={zone.zone}>
                        <h4>{zone.zone}</h4>

                        {filteredLocations.map((locality) => (
                          <label
                            className="location-option"
                            key={locality}
                          >
                            <input
                              type="checkbox"
                              checked={selectedLocalities.includes(locality)}
                              onChange={(event) => {
                                if (event.target.checked) {
                                  setSelectedLocalities((previous) =>
                                    [...previous, locality]
                                  );
                                } else {
                                  setSelectedLocalities((previous) =>
                                    previous.filter((item) => item !== locality)
                                  );
                                }
                              }}
                            />
                            <span>{locality}</span>
                          </label>
                        ))}
                      </div>
                    );
                  })}

                  {mumbaiLocalities.every((zone) =>
                    zone.locations.every(
                      (locality) =>
                        !locality.toLowerCase().includes(locationSearch.toLowerCase())
                    )
                  ) && (
                      <p className="no-location-found">
                        No locations found.
                      </p>
                    )}
                </div>

                <div className="location-dropdown-footer">
                  <button
                    type="button"
                    onClick={() => setSelectedLocalities([])}
                  >
                    Clear locations
                  </button>

                  <button
                    type="button"
                    onClick={() => setLocationDropdownOpen(false)}
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>

          <select
            value={bedroom}
            onChange={(event) => setBedroom(event.target.value)}
          >
            <option value="">Bedroom</option>
            <option value="1">1 BHK</option>
            <option value="2">2 BHK</option>
            <option value="3">3 BHK</option>
            <option value="4">4 BHK</option>
            <option value="5">5+ BHK</option>
          </select>

          <select
            value={budget}
            onChange={(event) => setBudget(event.target.value)}
          >
            <option value="">Budget</option>
            <option value="under50">Under ₹50 L</option>
            <option value="under100">Under ₹1 Cr</option>
            <option value="under200">Under ₹2 Cr</option>
            <option value="under500">Under ₹5 Cr</option>
          </select>

          <select
            value={carpetArea}
            onChange={(event) => setCarpetArea(event.target.value)}
          >
            <option value="">Carpet Area</option>
            <option value="under500">Under 500 sq.ft.</option>
            <option value="500to1000">500–1000 sq.ft.</option>
            <option value="1000to1500">1000–1500 sq.ft.</option>
            <option value="above1500">1500+ sq.ft.</option>
          </select>

          <button
            className="clear-filters"
            onClick={clearFilters}
            type="button"
          >
            Clear all
          </button>
        </div>

        {/* RESULTS COUNT */}
        <div className="search-results-heading">
          <div>
            <p>Showing {filteredProperties.length} properties</p>

            {selectedDeveloper && (
              <p className="selected-developer-label">
                Developer: <strong>{selectedDeveloper}</strong>
              </p>
            )}
          </div>
        </div>

        {/* PROPERTY LISTINGS */}
        {filteredProperties.length > 0 ? (
          <div className="search-results-grid">
            {filteredProperties.map((property) => (
              <a
                href={`/property/${property.slug}`}
                className="search-property-card"
                key={property.id}
              >
                <div className="search-property-image">
                  <img src={property.image} alt={property.name} />
                </div>

                <div className="search-property-info">
                  <div>
                    <h3>{property.name}</h3>
                    <p>
                      <span>⌖</span> {property.location}
                    </p>
                  </div>

                  <div className="search-property-price">
                    <span>Start From</span>
                    <strong>{property.price}</strong>
                  </div>
                </div>

                <div className="search-property-details">
                  <span>{property.bedrooms} BHK</span>
                  <span>{property.carpetArea} sq.ft.</span>
                </div>

                <div className="search-property-link">
                  View details <span>↗</span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <div className="no-search-results">
            <h3>No properties found</h3>
            <p>
              Try changing or clearing your filters to see more properties.
            </p>
            <button type="button" onClick={clearFilters}>
              Clear all filters
            </button>
          </div>
        )}
      </section>
      <NewsletterFooter />
    </main>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <main className="search-page">
          <SiteHeader />
          <section className="search-content">
            <p>Loading search...</p>
          </section>
          <NewsletterFooter />
        </main>
      }
    >
      <SearchPageContent />
    </Suspense>
  );
}