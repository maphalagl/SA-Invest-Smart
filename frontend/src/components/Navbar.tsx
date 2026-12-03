import { Menu, Moon, Sun, TrendingUp, X } from "lucide-react";
import { useEffect, useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container navbar">
        <a href="/" className="navbar-brand">
          <span className="navbar-logo">
            <TrendingUp size={23} />
          </span>
          <span>SA Invest Smart</span>
        </a>

        <nav
          id="navbar-menu"
          className={`navbar-menu ${menuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          <a href="/" className="active" onClick={closeMenu}>
            Home
          </a>

          <a href="/pages/market" onClick={closeMenu}>
            Explore Market
          </a>

          <a href="#about" onClick={closeMenu}>
            About
          </a>

          <div className="navbar-mobile-actions">
            <a href="/pages/login" className="navbar-login">
              Login
            </a>

            <a href="/pages/register" className="navbar-get-started">
              Get Started
            </a>
          </div>
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="navbar-theme-button"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
            title="Toggle theme"
          >
            {darkMode ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <a href="/pages/login" className="navbar-login">
            Login
          </a>

          <a href="/pages/register" className="navbar-get-started">
            Get Started
          </a>
        </div>

        <button
          type="button"
          className="navbar-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
