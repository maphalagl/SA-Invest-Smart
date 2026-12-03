import {
  ArrowRight,
  Bell,
  Bot,
  ChartNoAxesCombined,
  Info,
  Search,
  TrendingUp,
} from "lucide-react";

import "./About.css";

export default function About() {
  return (
    <section
      id="about"
      className="section about-landing-section"
      aria-labelledby="about-heading"
    >
      <div className="container about-layout">
        {/* Section introduction */}
        <div className="section-header">
          <span className="section-label">About SA Invest Smart</span>

          <h2 id="about-heading" className="section-heading">
            Built for South African JSE Investors
          </h2>

          <p className="section-desc">
            Making company fundamentals, price alerts, and structured AI
            research accessible in one focused workspace.
          </p>
        </div>

        {/* About information cards */}
        <div className="about-pillars-grid">
          <article className="card about-pillar-card">
            <h3 className="about-pillar-title">
              <TrendingUp size={20} />
              What SA Invest Smart Is
            </h3>

            <p className="about-pillar-text">
              SA Invest Smart is a South African Johannesburg Stock Exchange
              (JSE) stock analysis and AI-powered investment research platform
              designed to help everyday investors understand listed companies
              clearly before making investment decisions.
            </p>
          </article>

          <article className="card about-pillar-card">
            <h3 className="about-pillar-title">
              <Info size={20} />
              Our Mission & Purpose
            </h3>

            <p className="about-pillar-text">
              Financial research on South African equities is often fragmented
              across PDF annual reports, SENS announcements, and complex
              valuation tables. Our mission is to bring JSE company
              fundamentals, alerts, and AI research together in one clean
              platform.
            </p>
          </article>
        </div>

        {/* Platform capabilities */}
        <div className="about-capabilities-grid">
          <article className="card about-cap-card">
            <div className="feature-icon">
              <Search size={20} />
            </div>

            <h3 className="about-cap-title">Market Discovery</h3>

            <p className="about-cap-desc">
              Search, filter, and sort JSE-listed companies by sector, share
              price, daily movement, and market capitalisation.
            </p>

            <a href="#explore-market" className="feature-link">
              Explore Market <ArrowRight size={15} />
            </a>
          </article>

          <article className="card about-cap-card">
            <div className="feature-icon">
              <Bell size={20} />
            </div>

            <h3 className="about-cap-title">Price Alerts & Watchlists</h3>

            <p className="about-cap-desc">
              Set target price alerts, organise custom watchlists, and receive
              notifications when stocks cross your thresholds.
            </p>

            <a href="/pages/login" className="feature-link">
              Sign in to Set Alerts <ArrowRight size={15} />
            </a>
          </article>

          <article className="card about-cap-card">
            <div className="feature-icon">
              <Bot size={20} />
            </div>

            <h3 className="about-cap-title">AI Stock Research</h3>

            <p className="about-cap-desc">
              Ask company-specific questions and evaluate earnings drivers,
              valuation metrics, and risk factors with source context.
            </p>

            <a href="/pages/login" className="feature-link">
              Sign in for AI Research <ArrowRight size={15} />
            </a>
          </article>

          <article className="card about-cap-card">
            <div className="feature-icon">
              <ChartNoAxesCombined size={20} />
            </div>

            <h3 className="about-cap-title">Comparisons & Disclosures</h3>

            <p className="about-cap-desc">
              Compare JSE stocks side by side and review SENS announcements and
              financial reports in one place.
            </p>

            <a href="/pages/compare" className="feature-link">
              Compare Stocks <ArrowRight size={15} />
            </a>
          </article>
        </div>

        {/* Platform positioning banner */}
        <div className="about-focus-banner">
          <div className="about-focus-copy">
            <h3 className="about-focus-title">
              Independent JSE Research Platform
            </h3>

            <p className="about-focus-desc">
              SA Invest Smart is a dedicated financial research and analysis
              tool — not a stock exchange, brokerage, or advisory service. Start
              researching JSE companies or create your free account today.
            </p>
          </div>

          <div className="about-focus-actions">
            <a href="#explore-market" className="btn btn-primary">
              Explore Market
            </a>

            <a href="/pages/register" className="btn btn-secondary">
              Get Started
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
