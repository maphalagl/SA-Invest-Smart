import { TrendingUp } from "lucide-react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer site-footer-slim">
      <div className="container footer-slim">
        <div className="footer-slim-top">
          <a href="/" className="footer-brand-row">
            <span className="footer-logo">
              <TrendingUp size={20} />
            </span>
            <span>SA Invest Smart</span>
          </a>

          <nav className="footer-slim-links" aria-label="Footer navigation">
            <a href="#explore-market">Explore Market</a>
            <a href="/pages/compare">Compare Stocks</a>
            <a href="/pages/privacy">Privacy Policy</a>
            <a href="/pages/terms">Terms</a>
          </nav>
        </div>

        <div className="footer-slim-bottom">
          <p className="footer-slim-disclaimer">
            For information only — not financial advice. SA Invest Smart is not
            a broker.
          </p>

          <p className="footer-copyright">
            © {new Date().getFullYear()} SA Invest Smart. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
