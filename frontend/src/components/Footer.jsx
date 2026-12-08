import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand">
            <Logo size={32} />
            <span>
              TruthLens <b>AI</b>
            </span>
          </div>
          <p className="muted small" style={{ marginTop: 12 }}>
            An AI-powered platform that helps people analyze news headlines and online claims.
            <br />
            <em>Verify Before You Trust.</em>
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/analyze">Analyze News</Link></li>
            <li><Link to="/how-it-works">How It Works</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/history">Analysis History</Link></li>
            <li><Link to="/contact">Contact / Feedback</Link></li>
          </ul>
        </div>
        <div>
          <h4>Disclaimer</h4>
          <p className="muted small">
            TruthLens AI is an educational project. Its AI analysis can be wrong and is not a final
            judgement of truth. Always check important information with official and reliable sources.
          </p>
        </div>
      </div>
      <div className="container footer-bottom muted small">
        © {new Date().getFullYear()} TruthLens AI. College Prompt Engineering project.
      </div>
    </footer>
  );
}
