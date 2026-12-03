import { ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";
import "./Hero.css";

const featuredStocks = ["NPN", "FSR", "SHP", "SOL"];

export default function Hero() {
  const [selectedStock, setSelectedStock] = useState("NPN");

  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        {/* Hero introduction */}
        <div>
          <span className="hero-eyebrow">JSE STOCK ANALYSIS & AI RESEARCH</span>

          <h1 id="hero-heading" className="hero-title">
            Understand the Market.
            <span className="hero-title-accent">Invest with Knowledge.</span>
          </h1>

          <p className="hero-description">
            Discover Johannesburg Stock Exchange companies, monitor target price
            alerts, and evaluate company fundamentals with AI-powered investment
            research.
          </p>

          <div className="hero-actions">
            <a href="#explore-market" className="btn btn-primary btn-lg">
              Explore Market
              <ArrowRight size={18} />
            </a>

            <a href="/pages/register" className="btn btn-secondary btn-lg">
              Get Started
            </a>
          </div>
        </div>

        {/* Interactive JSE stock preview */}
        <aside
          className="card-elevated preview-card"
          aria-label="JSE company snapshot"
        >
          <div className="preview-tabs">
            <div
              className="preview-tab-group"
              role="group"
              aria-label="Featured JSE companies"
            >
              {featuredStocks.map((ticker) => (
                <button
                  key={ticker}
                  type="button"
                  className="preview-tab"
                  aria-pressed={selectedStock === ticker}
                  onClick={() => setSelectedStock(ticker)}
                >
                  {ticker}
                </button>
              ))}
            </div>

            <span className="badge badge-purple">JSE Snapshot</span>
          </div>

          <div className="preview-company-header">
            <div className="preview-company-id">
              <div className="ticker-badge">{selectedStock}</div>

              <div>
                <div className="preview-company-name-row">
                  <span className="preview-company-name">
                    {selectedStock === "NPN"
                      ? "Naspers Ltd"
                      : "Company data pending"}
                  </span>

                  <span className="badge badge-neutral">
                    JSE: {selectedStock}
                  </span>
                </div>

                <div className="preview-company-meta">
                  {selectedStock === "NPN"
                    ? "Technology"
                    : "Company information unavailable"}
                </div>
              </div>
            </div>

            <div className="preview-price-col">
              <div className="preview-price">
                {selectedStock === "NPN" ? "R3 845,00" : "—"}
              </div>

              {selectedStock === "NPN" && (
                <span className="badge badge-positive">+2.84%</span>
              )}
            </div>
          </div>

          <div className="preview-mini-stats">
            <span>
              Mkt Cap{" "}
              <strong>{selectedStock === "NPN" ? "R1.62T" : "—"}</strong>
            </span>

            <span className="preview-mini-dot">•</span>

            <span>
              P/E <strong>{selectedStock === "NPN" ? "18.4x" : "—"}</strong>
            </span>

            <span className="preview-mini-dot">•</span>

            <span>Yield {selectedStock === "NPN" ? "1.1%" : "—"}</span>
          </div>

          <div className="preview-ai-box">
            <div className="preview-ai-icon">
              <Sparkles size={13} />
            </div>

            <div className="preview-ai-text">
              <span className="preview-ai-title">AI Insight:</span>

              {selectedStock === "NPN"
                ? "NAV discount narrowed alongside improving ecommerce cash-flow metrics."
                : "Company research data has not yet been configured."}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
