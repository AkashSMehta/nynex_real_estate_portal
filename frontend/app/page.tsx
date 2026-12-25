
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
import DeveloperNetwork from "@/components/DeveloperNetwork";

type SpeechResultEvent = {
  results: ArrayLike<
    ArrayLike<{ transcript: string }> & { isFinal?: boolean }
  >;
  resultIndex: number;
};

type SpeechErrorEvent = {
  error: string;
  message?: string;
};

type SpeechRecognitionInstance = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  processLocally?: boolean;
  onresult: ((event: SpeechResultEvent) => void) | null;
  onerror: ((event: SpeechErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort?: () => void;
};

type SpeechRecognitionConstructor = {
  new(): SpeechRecognitionInstance;
  available?: (options: {
    langs: string[];
    processLocally?: boolean;
  }) => Promise<string>;
  install?: (options: {
    langs: string[];
  }) => Promise<boolean>;
};

type SpeechWindow = Window & {
  SpeechRecognition?: SpeechRecognitionConstructor;
  webkitSpeechRecognition?: SpeechRecognitionConstructor;
};

export default function Home() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const spokenQueryRef = useRef("");
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const hasErrorRef = useRef(false);

  const [isListening, setIsListening] = useState(false);
  const [message, setMessage] = useState("");
  const [budget, setBudget] = useState(25);

  const getSpeechErrorMessage = (error: string) => {
    switch (error) {
      case "not-allowed":
      case "service-not-allowed":
        return "Microphone or speech recognition access is blocked. Please check your browser permissions and microphone settings.";

      case "no-speech":
        return "We couldn't hear anything. Please speak clearly and try again.";

      case "audio-capture":
        return "We couldn't access your microphone. Please check that it is connected and not being used by another application.";

      case "network":
        return "Your browser couldn't connect to its speech recognition service. Check your internet connection, browser speech settings, or try another supported browser.";

      case "language-not-supported":
        return "Your browser does not support the selected recognition language. Please try again with a supported language.";

      case "aborted":
        return "Voice search was stopped. Tap the microphone to try again.";

      default:
        return `Voice search failed (${error || "unknown error"}). Please try again or type your search.`;
    }
  };

  const startListening = async () => {
    setMessage("");

    const browserWindow = window as SpeechWindow;

    const SpeechRecognition =
      browserWindow.SpeechRecognition ||
      browserWindow.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessage(
        "Voice search is not supported in this browser. Please use a compatible version of Chrome or Edge, or type your search."
      );
      return;
    }

    // Stop recognition if it is already running.
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    // Reset previous recognition data.
    spokenQueryRef.current = "";
    hasErrorRef.current = false;

    try {
      const recognition = new SpeechRecognition();

      // Default language for Nynex voice search.
      recognition.lang = "en-IN";
      recognition.continuous = false;
      recognition.interimResults = true;

      /*
       * ON-DEVICE SPEECH RECOGNITION
       *
       * Use local recognition only when the browser
       * explicitly confirms that the English model is available.
       *
       * Otherwise, retain the browser's normal recognition mode.
       */

      if (
        SpeechRecognition.available &&
        "processLocally" in recognition
      ) {
        try {
          const availability = await SpeechRecognition.available({
            langs: ["en-IN"],
            processLocally: true,
          });

          if (availability === "available") {
            recognition.processLocally = true;
          } else if (availability === "downloadable") {
            setMessage(
              "An on-device speech language model is available to download in your browser. Please install it in browser settings and try again."
            );
          } else if (availability === "unavailable") {
            // Continue with the browser's default recognition service.
            recognition.processLocally = false;
          }
        } catch (localError) {
          console.warn(
            "On-device speech recognition check failed:",
            localError
          );
        }
      }

      recognition.onresult = (event) => {
        let finalTranscript = "";
        let interimTranscript = "";

        for (let i = 0; i < event.results.length; i++) {
          const result = event.results[i];
          const transcript = result[0]?.transcript || "";

          if (result.isFinal) {
            finalTranscript += transcript + " ";
          } else {
            interimTranscript += transcript + " ";
          }
        }

        const finalText = finalTranscript.trim();
        const displayedText = (
          finalTranscript + interimTranscript
        ).trim();

        if (finalText) {
          spokenQueryRef.current = finalText;
        }

        if (displayedText) {
          setQuery(displayedText);
        }
      };

      recognition.onerror = (event) => {
        console.error("Voice search error:", {
          error: event.error,
          message: event.message,
          language: recognition.lang,
          userAgent: navigator.userAgent,
        });

        hasErrorRef.current = true;
        setIsListening(false);

        setMessage(getSpeechErrorMessage(event.error));

        if (recognitionRef.current === recognition) {
          recognitionRef.current = null;
        }
      };

      recognition.onend = () => {
        setIsListening(false);

        if (recognitionRef.current === recognition) {
          recognitionRef.current = null;
        }

        // Never navigate after a recognition error.
        if (hasErrorRef.current) {
          return;
        }

        const finalQuery = spokenQueryRef.current.trim();

        if (finalQuery) {
          setQuery(finalQuery);

          router.push(
            `/search?q=${encodeURIComponent(finalQuery)}`
          );
        }
      };

      recognitionRef.current = recognition;

      recognition.start();
      setIsListening(true);

    } catch (error) {
      console.error("Unable to start voice recognition:", error);

      recognitionRef.current = null;
      setIsListening(false);

      setMessage(
        "Unable to start voice search. Please check your microphone permissions and try again."
      );
    }
  };

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const searchQuery = query.trim();

    if (!searchQuery) {
      setMessage("Please enter or speak a property search.");
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }

    setIsListening(false);

    router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <main className="nynex-home">
      {/* HEADER */}
      <SiteHeader />

      {/* HERO SECTION */}

      {/* HERO SECTION */}
      <section className="voice-hero">
        <div className="hero-content">

          {/* MAIN HEADING */}
          <h1 className="hero-heading">
            JUST SAY IT, WE’LL <em>FIND IT.</em>
          </h1>

          <p className="hero-subtitle">
            Tell Nynex what you’re looking for. Discover properties that match your preferences
            <br className="desktop-break" />
            through a smarter, voice-powered property experience.
          </p>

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
                const height =
                  12 + Math.abs(Math.sin(index * 0.55)) * 55;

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
                const height =
                  12 + Math.abs(Math.sin(index * 0.55)) * 55;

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

            {/* MICROPHONE */}
            <div className={`mic-orbit ${isListening ? "is-listening" : ""}`}>
              <div className="mic-ring mic-ring-one" />
              <div className="mic-ring mic-ring-two" />
              <div className="mic-ring mic-ring-three" />

              <button
                type="button"
                className="mic-button"
                onClick={startListening}
                aria-label={
                  isListening ? "Stop voice search" : "Start voice search"
                }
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

          {/* TAP AND SPEAK */}
          <button
            type="button"
            className={`tap-speak-button ${isListening ? "listening" : ""}`}
            onClick={startListening}
          >
            {isListening ? "Listening... Tap to Stop" : "Tap & Speak"}
          </button>

          {/* SEARCH BAR */}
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

          {/* SEARCH SUGGESTIONS */}
          <div className="hero-tags">
            <button
              type="button"
              onClick={() => {
                setQuery("2 BHK in Borivali");
                router.push(`/search?q=${encodeURIComponent("2 BHK in Borivali")}`);
              }}
            >
              2 BHK in Borivali
            </button>

            <button
              type="button"
              onClick={() => {
                setQuery("Bandra Bay");
                router.push(`/search?q=${encodeURIComponent("Bandra Bay")}`);
              }}
            >
              Bandra Bay
            </button>

            <button
              type="button"
              onClick={() => {
                setQuery("1 BHK Under 80 Lakhs");
                router.push(`/search?q=${encodeURIComponent("1 BHK Under 80 Lakhs")}`);
              }}
            >
              1 BHK Under 80 Lakhs
            </button>
          </div>

          {message && (
            <p className="voice-message" role="status">
              {message}
            </p>
          )}


          {/* FEATURE CARDS */}
          <div className="hero-feature-stage">

            <div className="hero-feature-glow" />

            {/* LEFT CARD */}
            <div className="hero-card hero-card-left">
              <img
                src="/images/hero-1.png"
                alt="Emerging locations"
              />
              <div className="hero-card-content">
                <h2>Emerging<br />Locations</h2>
                <p>Discover neighborhoods shaping tomorrow.</p>
              </div>
            </div>

            {/* CENTRE CARD */}
            <div className="hero-card hero-card-center">
              <img
                src="/images/hero-2.png"
                alt="AI enabled marketplace"
              />
              <div className="hero-card-content">
                <h2>AI Enabled<br />Marketplace</h2>
                <p>Search everything with just a voice.</p>
              </div>
            </div>

            {/* RIGHT CARD */}
            <div className="hero-card hero-card-right">
              <img
                src="/images/hero-3.jpg"
                alt="Investment insights"
              />
              <div className="hero-card-content">
                <h2>Investment<br />Insights</h2>
                <p>Spot opportunities. Make informed moves.</p>
              </div>
            </div>

          </div>


        </div>
      </section>


      <WhyNynex />

      <BudgetDiscovery
        budget={budget}
        onBudgetChange={setBudget}
      />

      <LoanExplainer budget={budget} />

      <DeveloperNetwork />

      <BrowseByBuilder />

      <AboutNynex />

      <FAQSection />

      <Testimonials />

      <NewsletterFooter />
      
    </main>
  );
}
