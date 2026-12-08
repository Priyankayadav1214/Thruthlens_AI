import { Link } from "react-router-dom";
import { User, Monitor, Server, Sparkles, Search, ClipboardCheck, Flag, ChevronDown } from "lucide-react";

const FLOW = [
  { Icon: User, title: "User Input", text: "You paste a headline, article or claim." },
  { Icon: Monitor, title: "Frontend (React)", text: "Checks the text is not empty and sends it to the backend." },
  { Icon: Server, title: "Backend (Express)", text: "Validates input, limits requests and keeps API keys secret." },
  { Icon: Search, title: "Fact-Check Source Search", text: "Google Fact Check Tools API looks for published fact-checks (when a key is set)." },
  { Icon: Sparkles, title: "Gemini AI Analysis", text: "A structured prompt makes Gemini find claims, warning words and explain simply. It may only use the supplied fact-checks." },
  { Icon: ClipboardCheck, title: "Evidence Review", text: "Status is Supported or Contradicted only if real evidence says so. Otherwise it is Unverified." },
  { Icon: Flag, title: "Final Result", text: "You see the dashboard with status, explanation and source links." },
];

export default function HowItWorks() {
  return (
    <div className="container page">
      <h1>How It Works</h1>
      <p className="muted lead">From your text to a clear result, step by step.</p>

      <div className="flow">
        {FLOW.map(({ Icon, title, text }, i) => (
          <div key={title} className="flow-item">
            <div className="card flow-card">
              <div className="icon-box"><Icon size={24} /></div>
              <div>
                <h3>{title}</h3>
                <p className="muted">{text}</p>
              </div>
            </div>
            {i < FLOW.length - 1 && <ChevronDown className="flow-arrow" size={28} aria-hidden="true" />}
          </div>
        ))}
      </div>

      <div className="card" style={{ marginTop: 32 }}>
        <h3>A note on order</h3>
        <p className="muted">
          In the code, the fact-check search runs first so that Gemini can be given the real search
          results. Gemini is told never to invent facts or links, and to answer "Unverified" when
          evidence is missing.
        </p>
      </div>

      <div className="center" style={{ marginTop: 32 }}>
        <Link to="/analyze" className="btn btn-primary btn-lg">Try It Now</Link>
      </div>
    </div>
  );
}
