
"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import BudgetDiscovery from "@/components/BudgetDiscovery";
import LoanExplainer from "@/components/LoanExplainer";
import BrowseByBuilder from "@/components/BrowseByBuilder";
import AboutNynex from "@/components/AboutNynex";
import WhyNynex from "@/components/WhyNynex";
import FAQSection from "@/components/FAQSection";
import Testimonials from "@/components/Testimonials";
import NewsletterFooter from "@/components/NewsletterFooter";
import SiteHeader from "@/components/SiteHeader";

type SpeechResultEvent = {
  results: ArrayLike<
    ArrayLike<{ transcript: string }>
  >;
  resultIndex: number;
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

export default function Home() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const spokenQueryRef = useRef("");
  const [isListening, setIsListening] = useState(false);
  const [message, setMessage] = useState("");
  const [budget, setBudget] = useState(25);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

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
      setIsListening(false);
      return;
    }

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
        setMessage("We couldn't hear anything. Please try speaking again.");
      } else {
        setMessage("Something went wrong with voice search. Please try again.");
      }
    };

    recognition.onend = () => {
      setIsListening(false);

      const finalQuery = spokenQueryRef.current.trim();

      if (finalQuery) {
        setQuery(finalQuery);

        router.push(`/search?q=${encodeURIComponent(finalQuery)}`);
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

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const searchQuery = query.trim();

    if (!searchQuery) {
      setMessage("Please enter or speak a property search.");
      return;
    }

    router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <main className="nynex-home">
      {/* HEADER */}
      <SiteHeader />

      {/* HERO SECTION */}
      <section className="voice-hero">
        <div className="hero-glow hero-glow-left" />
        <div className="hero-glow hero-glow-right" />

        <div className="hero-content">
          <div className="eyebrow">
            <span />
            <p>VOICE POWERED SEARCH</p>
            <span />
          </div>

          <h1 className="hero-heading">
            Just Ask...
            <br />
            We’ll Find Your <em>Perfect Home</em>
          </h1>

          <div className="hero-tags">
            <span>AI Powered Property Search</span>
            <span>Next Gen Real Estate</span>
            <span>Technology Driven</span>
          </div>

          {/* VOICE VISUALIZATION */}
          <div className="voice-visual">
            <svg
              className="sound-wave sound-wave-left"
              viewBox="0 0 500 180"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 90 C45 90 55 150 110 135 S175 35 235 90 S300 145 350 90 S420 55 500 90"
                className="wave-line wave-line-main"
              />
              <path
                d="M0 90 C45 90 55 150 110 135 S175 35 235 90 S300 145 350 90 S420 55 500 90"
                className="wave-line wave-line-soft"
              />
              {Array.from({ length: 27 }).map((_, index) => {
                const x = 210 + index * 8;
                const height = 12 + Math.abs(Math.sin(index * 0.55)) * 55;


                const y1 = Math.round((90 - height / 2) * 100) / 100;
                const y2 = Math.round((90 + height / 2) * 100) / 100;

                return (
                  <line
                    key={index}
                    x1={x}
                    y1={y1}
                    x2={x}
                    y2={y2}
                    className="wave-bar"
                  />
                );

              })}
            </svg>

            <svg
              className="sound-wave sound-wave-right"
              viewBox="0 0 500 180"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0 90 C45 90 80 55 130 90 S200 145 250 90 S320 35 380 90 S455 150 500 90"
                className="wave-line wave-line-main"
              />
              <path
                d="M0 90 C45 90 80 55 130 90 S200 145 250 90 S320 35 380 90 S455 150 500 90"
                className="wave-line wave-line-soft"
              />
              {Array.from({ length: 27 }).map((_, index) => {
                const x = 20 + index * 8;
                const height = 12 + Math.abs(Math.sin(index * 0.55)) * 55;

                return (
                  <line
                    key={index}
                    x1={x}
                    y1={Math.round((90 - height / 2) * 100) / 100}
                    x2={x}
                    y2={Math.round((90 + height / 2) * 100) / 100}
                    className="wave-bar"
                  />
                );
              })}
            </svg>

            <div className={`mic-orbit ${isListening ? "is-listening" : ""}`}>
              <div className="mic-ring mic-ring-one" />
              <div className="mic-ring mic-ring-two" />
              <div className="mic-ring mic-ring-three" />

              <button
                type="button"
                className="mic-button"
                onClick={startListening}
                aria-label={isListening ? "Stop voice search" : "Start voice search"}
              >
                <svg
                  viewBox="0 0 48 64"
                  className="microphone-icon"
                  aria-hidden="true"
                >
                  <rect x="16" y="2" width="16" height="36" rx="8" />
                  <path d="M8 29v3a16 16 0 0 0 32 0v-3" />
                  <path d="M24 48v12M16 60h16" />
                </svg>
              </button>

              <div className="mic-hint">
                Start with <strong>“Hey Nynex”</strong>
              </div>
            </div>
          </div>

          <button
            type="button"
            className={`tap-speak-button ${isListening ? "listening" : ""}`}
            onClick={startListening}
          >
            <svg viewBox="0 0 32 32" aria-hidden="true">
              <path d="M2 13h3v6H2zM8 8h3v16H8zM14 3h3v26h-3zM20 10h3v12h-3zM26 13h3v6h-3z" />
            </svg>
            {isListening ? "Listening... Tap to Stop" : "Tap & Speak"}
          </button>

          <form className="voice-search-form" onSubmit={handleSearch}>
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder='Try: “Show me 2 BHK in Western Suburbs under 2 Cr”'
              aria-label="Describe the property you are looking for"
            />

            <button type="submit">Ask Nynex</button>
          </form>

          {message && (
            <p className="voice-message" role="status">
              {message}
            </p>
          )}
        </div>

        <div className="hero-floor-glow" />
      </section>
      <WhyNynex />
      <BudgetDiscovery
        budget={budget}
        onBudgetChange={setBudget}
      />
      <LoanExplainer budget={budget} />
      <BrowseByBuilder />
      <AboutNynex />
      <FAQSection />
      <Testimonials />
      <NewsletterFooter />
    </main>
  );
}
