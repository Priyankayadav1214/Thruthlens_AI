import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X, ScanSearch } from "lucide-react";
import Logo from "./Logo.jsx";

const LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/analyze", label: "Analyze" },
  { to: "/how-it-works", label: "How It Works" },
  { to: "/about", label: "About" },
  { to: "/history", label: "History" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={close} aria-label="TruthLens AI home">
          <Logo />
          <span>
            TruthLens <b>AI</b>
          </span>
        </Link>

        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Main navigation">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} onClick={close} className="nav-link">
              {l.label}
            </NavLink>
          ))}
          <Link to="/analyze" onClick={close} className="btn btn-primary nav-cta">
            <ScanSearch size={16} /> Start Analyzing
          </Link>
        </nav>

        <button
          className="nav-toggle"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
