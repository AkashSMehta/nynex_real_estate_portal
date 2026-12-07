"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import "./BudgetDiscovery.css";

type Property = {
    id: number;
    name: string;
    location: string;
    area: string;
    bhk: number;
    price: number; // Price in crores
    image: string;
    tag?: string;
};


const properties: Property[] = [
    {
        id: 1,
        name: "The Address",
        location: "Ghatkopar East",
        area: "Central Suburbs",
        bhk: 2,
        price: 11.5,
        image:
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
        tag: "Popular choice",
    },
    {
        id: 2,
        name: "Lodha Bel Air",
        location: "Jogeshwari West",
        area: "Western Suburbs",
        bhk: 2,
        price: 18.5,
        image:
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
    },
    {
        id: 3,
        name: "Arihant Aspire",
        location: "Panvel",
        area: "Harbour & Navi Mumbai",
        bhk: 1,
        price: 8.5,
        image:
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
    },
    {
        id: 4,
        name: "Sea View Residences",
        location: "Prabhadevi",
        area: "South Mumbai",
        bhk: 3,
        price: 75,
        image:
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
        tag: "Premium",
    },
    {
        id: 5,
        name: "Runwal Gardens",
        location: "Dombivli",
        area: "Central Suburbs",
        bhk: 2,
        price: 9.8,
        image:
            "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=900",
    },
    {
        id: 6,
        name: "Oberoi Sky City",
        location: "Borivali East",
        area: "Western Suburbs",
        bhk: 3,
        price: 32,
        image:
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
    },
    {
        id: 7,
        name: "Harbour Heights",
        location: "Seawoods",
        area: "Harbour & Navi Mumbai",
        bhk: 2,
        price: 13.2,
        image:
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900",
    },
    {
        id: 8,
        name: "Worli Sea Face",
        location: "Worli",
        area: "South Mumbai",
        bhk: 4,
        price: 95,
        image:
            "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=900",
    },
];



const chartGroups = [
    {
        name: "South Mumbai",
        bars: [35, 55, 75, 95],
    },
    {
        name: "Western Suburbs",
        bars: [12, 20, 30, 45],
    },
    {
        name: "Central Suburbs",
        bars: [8, 14, 22, 32],
    },
    {
        name: "Harbour & Navi Mumbai",
        bars: [6, 11, 18, 28],
    },
];


const budgetRanges = [
    { id: "0-1", label: "₹0–1 Cr", min: 0, max: 1 },
    { id: "1-2", label: "₹1–2 Cr", min: 1, max: 2 },
    { id: "2-5", label: "₹2–5 Cr", min: 2, max: 5 },
    { id: "5-10", label: "₹5–10 Cr", min: 5, max: 10 },
    { id: "10-15", label: "₹10–15 Cr", min: 10, max: 15 },
    { id: "15-20", label: "₹15–20 Cr", min: 15, max: 20 },
    { id: "20-30", label: "₹20–30 Cr", min: 20, max: 30 },
    { id: "30-40", label: "₹30–40 Cr", min: 30, max: 40 },
    { id: "40-50", label: "₹40–50 Cr", min: 40, max: 50 },
    { id: "50-75", label: "₹50–75 Cr", min: 50, max: 75 },
    { id: "75-100", label: "₹75–100 Cr", min: 75, max: 100 },
    { id: "100-plus", label: "₹100 Cr & Above", min: 100, max: null },
];

function getBudgetScalePosition(price: number) {
    const safePrice = Math.max(0, price);

    const rangeIndex = budgetRanges.findIndex(
        (range) => range.max === null || safePrice < range.max
    );

    const index = rangeIndex === -1
        ? budgetRanges.length - 1
        : rangeIndex;

    const range = budgetRanges[index];

    if (range.max === null) {
        return index;
    }

    const fraction = Math.max(
        0,
        Math.min(1, (safePrice - range.min) / (range.max - range.min))
    );

    return index + fraction;
}

function formatPrice(price: number) {
    if (price >= 1) {
        return `₹${price.toFixed(2).replace(/\.00$/, "")} Cr`;
    }

    return `₹${(price * 100).toFixed(0)} L`;
}

function formatEMI(amount: number) {
    if (!Number.isFinite(amount)) return "₹0";
    return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}
function getPropertySlug(name: string) {
    return name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

type BudgetDiscoveryProps = {
    budget: number;
    onBudgetChange: (value: number) => void;
};

export default function BudgetDiscovery({
    budget,
    onBudgetChange,
}: BudgetDiscoveryProps) {
    const router = useRouter();
    const [bedroom, setBedroom] = useState("Any");

    const [downPayment, setDownPayment] = useState(20);
    const [interestRate, setInterestRate] = useState(8.5);
    const [tenure, setTenure] = useState(20);

    const filteredProperties = useMemo(() => {
        return properties.filter((property) => {
            const matchesBudget = property.price <= budget;
            const matchesBedroom =
                bedroom === "Any" || property.bhk === Number(bedroom);

            return matchesBudget && matchesBedroom;
        });
    }, [budget, bedroom]);

    const monthlyEMI = useMemo(() => {
        const propertyValue = budget * 10000000;
        const loanAmount = propertyValue * (1 - downPayment / 100);
        const monthlyRate = interestRate / 12 / 100;
        const totalMonths = tenure * 12;

        if (monthlyRate === 0) {
            return loanAmount / totalMonths;
        }

        const factor = Math.pow(1 + monthlyRate, totalMonths);

        return (
            (loanAmount * monthlyRate * factor) /
            (factor - 1)
        );
    }, [budget, downPayment, interestRate, tenure]);

    const budgetLinePosition =
        100 - (getBudgetScalePosition(budget) / budgetRanges.length) * 100;

    return (
        <section className="budget-section">
            <div className="budget-container">
                {/* SECTION HEADING */}
                <div className="budget-heading">
                    <span className="section-eyebrow">
                        <span className="eyebrow-line" />
                        PROPERTY DISCOVERY
                    </span>

                    <h2>
                        Discover Homes That
                        <br />
                        <span> Fit Your Budget</span>
                    </h2>

                    <p>
                        Explore properties across locations, configurations and
                        price ranges.
                    </p>
                </div>

                {/* PRICE CHART */}
                <div className="price-chart">
                    <div className="chart-topline">
                        <div>
                            <span className="chart-label">PROPERTY PRICE INDEX</span>
                            <h3>Explore by location</h3>
                        </div>

                        <div className="chart-legend">
                            <span className="legend-dot" />
                            Average property price range
                        </div>
                    </div>

                    <div className="chart-area">
                        <div className="chart-y-labels">
                            {[...budgetRanges].reverse().map((range) => (
                                <span key={range.id}>{range.label}</span>
                            ))}
                        </div>

                        <div className="chart-plot">
                            <div className="chart-data-area">
                                <div className="chart-grid-lines">
                                    {Array.from({ length: 13 }, (_, index) => index).map((line) => (
                                        <div
                                            className="chart-grid-line"
                                            key={line}
                                        />
                                    ))}
                                </div>

                                <div
                                    className="budget-indicator"
                                    style={{ top: `${budgetLinePosition}%` }}
                                >
                                    <span className="budget-indicator-label">
                                        YOUR BUDGET: {formatPrice(budget)}
                                    </span>
                                </div>
                            </div>

                            <div className="chart-columns">
                                {chartGroups.map((group) => (
                                    <div className="chart-group" key={group.name}>
                                        <div className="chart-bars">
                                            {group.bars.map((price, index) => (
                                                <div
                                                    className={`chart-bar ${price <= budget
                                                        ? "chart-bar-active"
                                                        : "chart-bar-muted"
                                                        }`}
                                                    key={`${group.name}-${index}`}
                                                    style={{
                                                        height: `${(getBudgetScalePosition(price) / budgetRanges.length) * 100}%`,
                                                    }}
                                                    title={formatPrice(price)}
                                                />
                                            ))}
                                        </div>

                                        <span className="chart-area-name">
                                            {group.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <p className="chart-footnote">
                        Indicative price ranges for property discovery. Actual
                        prices vary by project and configuration.
                    </p>
                </div>

                {/* FILTER CONTROLS */}
                <div className="budget-controls">
                    <div className="filter-block bedroom-filter">
                        <div className="control-heading">
                            <span className="control-label">CONFIGURATION</span>
                            <span className="control-description">
                                Select bedrooms
                            </span>
                        </div>

                        <div className="bedroom-options">
                            {["Any", "1", "2", "3", "4"].map((option) => (
                                <button
                                    className={`bedroom-button ${bedroom === option ? "active" : ""
                                        }`}
                                    key={option}
                                    onClick={() => setBedroom(option)}
                                    type="button"
                                >
                                    {option === "Any" ? "Any" : `${option} BHK`}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="filter-block budget-filter">
                        <div className="budget-slider-heading">
                            <div className="control-heading">
                                <span className="control-label">MAXIMUM BUDGET</span>
                                <span className="control-description">
                                    Show properties up to your budget
                                </span>
                            </div>

                            <strong className="budget-value">
                                {formatPrice(budget)}
                            </strong>
                        </div>

                        <input
                            aria-label="Maximum property budget in crores"
                            className="budget-range"
                            type="range"
                            min="0.25"
                            max="100"
                            step="0.05"
                            value={budget}
                            onChange={(event) =>
                                onBudgetChange(Number(event.target.value))
                            }
                            style={{
                                background: `linear-gradient(to right, #2459d3 0%, #2459d3 ${((budget - 0.25) / (100 - 0.25)) * 100
                                    }%, #e5e9f0 ${((budget - 0.25) / (100 - 0.25)) * 100
                                    }%, #e5e9f0 100%)`,
                            }}
                        />

                        <div className="budget-range-labels">
                            {budgetRanges.map((range) => (
                                <span key={range.id}>{range.label}</span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* EMI CALCULATOR */}
                <div className="finance-panel">
                    <div className="finance-intro">
                        <div>
                            <span className="control-label">PLAN YOUR PURCHASE</span>
                            <h3>Estimate your monthly EMI</h3>
                            <p>
                                Adjust the details to get an indicative monthly
                                payment.
                            </p>
                        </div>

                        <div className="emi-result">
                            <span>ESTIMATED MONTHLY EMI</span>
                            <strong>{formatEMI(monthlyEMI)}</strong>
                            <small>Indicative calculation</small>
                        </div>
                    </div>

                    <div className="finance-grid">
                        <div className="finance-item">
                            <div className="finance-label">
                                <label htmlFor="down-payment">
                                    Down payment
                                </label>
                                <strong>{downPayment}%</strong>
                            </div>

                            <input
                                id="down-payment"
                                type="range"
                                min="10"
                                max="80"
                                step="5"
                                value={downPayment}
                                onChange={(event) =>
                                    setDownPayment(Number(event.target.value))
                                }
                            />

                            <div className="finance-range-labels">
                                <span>10%</span>
                                <span>80%</span>
                            </div>
                        </div>

                        <div className="finance-item">
                            <div className="finance-label">
                                <label htmlFor="interest-rate">
                                    Interest rate
                                </label>
                                <strong>{interestRate.toFixed(1)}%</strong>
                            </div>

                            <input
                                id="interest-rate"
                                type="range"
                                min="6"
                                max="14"
                                step="0.1"
                                value={interestRate}
                                onChange={(event) =>
                                    setInterestRate(Number(event.target.value))
                                }
                            />

                            <div className="finance-range-labels">
                                <span>6%</span>
                                <span>14%</span>
                            </div>
                        </div>

                        <div className="finance-item">
                            <div className="finance-label">
                                <label htmlFor="loan-tenure">
                                    Loan tenure
                                </label>
                                <strong>{tenure} years</strong>
                            </div>

                            <input
                                id="loan-tenure"
                                type="range"
                                min="5"
                                max="30"
                                step="1"
                                value={tenure}
                                onChange={(event) =>
                                    setTenure(Number(event.target.value))
                                }
                            />

                            <div className="finance-range-labels">
                                <span>5 years</span>
                                <span>30 years</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* PROPERTY RESULTS */}
                <div className="property-results">
                    <div className="results-heading">
                        <div>
                            <span className="control-label">YOUR MATCHES</span>
                            <h3>Properties within your budget</h3>
                            <p>
                                Showing homes that match your selected budget and
                                configuration.
                            </p>
                        </div>

                        <span className="results-count">
                            {filteredProperties.length}{" "}
                            {filteredProperties.length === 1 ? "PROPERTY" : "PROPERTIES"}
                        </span>
                    </div>

                    {filteredProperties.length > 0 ? (
                        <div className="property-grid">
                            {filteredProperties.map((property) => (
                                <article
                                    className="property-card"
                                    key={property.id}
                                    role="link"
                                    tabIndex={0}
                                    aria-label={`View ${property.name} property details`}
                                    onClick={() =>
                                        router.push(`/property/${getPropertySlug(property.name)}`)
                                    }
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter" || event.key === " ") {
                                            event.preventDefault();
                                            router.push(`/property/${getPropertySlug(property.name)}`);
                                        }
                                    }}
                                >
                                    <div className="property-image-wrap">
                                        <img
                                            src={property.image}
                                            alt={property.name}
                                            className="property-image"
                                        />

                                        {property.tag && (
                                            <span className="property-tag">
                                                {property.tag}
                                            </span>
                                        )}
                                    </div>

                                    <div className="property-card-content">
                                        <span className="property-location">
                                            {property.location}
                                        </span>

                                        <h4>{property.name}</h4>

                                        <div className="property-meta">
                                            <span>{property.bhk} BHK</span>
                                            <span className="meta-separator" />
                                            <span>{property.area}</span>
                                        </div>

                                        <div className="property-card-bottom">
                                            <div>
                                                <small>Starting from</small>
                                                <strong>{formatPrice(property.price)}</strong>
                                            </div>

                                            <button
                                                type="button"
                                                className="property-enquiry"
                                                onClick={(event) => {
                                                    event.stopPropagation();

                                                    window.alert(
                                                        `Enquiry for ${property.name} will be connected to the backend later.`
                                                    );
                                                }}
                                            >
                                                Enquire <span>↗</span>
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="no-properties">
                            <div className="no-properties-icon">⌕</div>
                            <h4>No properties found</h4>
                            <p>
                                Try increasing your budget or selecting a different
                                bedroom configuration.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    onBudgetChange(25);
                                    setBedroom("Any");
                                }}
                            >
                                Reset filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}