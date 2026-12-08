import { Link } from "react-router-dom";
import {
  ScanSearch, AlertTriangle, ShieldCheck, BookOpenCheck, Link2, History as HistoryIcon,
  ArrowRight, PenLine, Cpu, FileSearch, ListChecks, Radar,
} from "lucide-react";

const FEATURES = [
  { Icon: ScanSearch, title: "AI News Analysis", text: "Paste a headline or post and get a clear breakdown of what it claims." },
  { Icon: AlertTriangle, title: "Suspicious Wording Detection", text: "Spots exaggerated or emotional phrases that deserve a closer look." },
  { Icon: ShieldCheck, title: "Claim Verification", text: "Status depends on real evidence. No evidence means Unverified, never a guess." },
  { Icon: BookOpenCheck, title: "Evidence-Based Explanation", text: "Simple English explanations that say clearly what is and is not known." },
  { Icon: Link2, title: "Reliable Source Discovery", text: "Shows previously published fact-checks from independent organizations." },
  { Icon: HistoryIcon, title: "Analysis History", text: "Your past analyses are saved privately in your own browser." },
];

const STEPS = [
  { Icon: PenLine, title: "Enter a News Claim", text: "Paste the text you want to check." },
  { Icon: Cpu, title: "AI Analyzes the Claim", text: "Gemini AI finds claims and warning signs." },
  { Icon: FileSearch, title: "Evidence Is Reviewed", text: "Published fact-checks are searched when available." },
  { Icon: ListChecks, title: "View Analysis and Sources", text: "Read the result and follow the source links." },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="pill">AI-Powered Fake News &amp; Claim Analyzer</span>
            <h1 className="hero-title">Don't Believe Everything You Read. <span className="grad">Verify It!</span></h1>
            <p className="lead">
              Your AI-powered companion for analyzing news, identifying misleading claims and
              discovering reliable information.
            </p>
            <div className="btn-row">
              <Link to="/analyze" className="btn btn-primary btn-lg"><ScanSearch size={20} /> Analyze News</Link>
              <Link to="/how-it-works" className="btn btn-secondary btn-lg">Learn How It Works <ArrowRight size={18} /></Link>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="radar big">
              <div className="radar-ring r1" />
              <div className="radar-ring r2" />
              <div className="radar-ring r3" />
              <div className="radar-sweep" />
              <ShieldCheck size={64} className="radar-icon" />
            </div>
            <div className="float-chip c1"><AlertTriangle size={14} /> "Shocking Truth"</div>
            <div className="float-chip c2"><Radar size={14} /> Scanning claim...</div>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">Why TruthLens AI?</h2>
        <div className="card why">
          <p>
            False and misleading posts travel fast on WhatsApp, Instagram and Facebook. Many people
            share them in seconds, before anyone checks whether they are true. A few minutes of
            checking can stop a rumour, protect your family from bad health advice and keep you
            from falling for scams.
          </p>
          <p>
            TruthLens AI makes that checking easier. It shows you what a claim really says, which
            words are warning signs, and where to look for reliable evidence.
          </p>
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">Key Features</h2>
        <div className="grid-3">
          {FEATURES.map(({ Icon, title, text }) => (
            <div className="card feature" key={title}>
              <div className="icon-box"><Icon size={24} /></div>
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">How It Works</h2>
        <div className="grid-4">
          {STEPS.map(({ Icon, title, text }, i) => (
            <div className="card step" key={title}>
              <span className="step-num">{i + 1}</span>
              <Icon size={26} className="accent" />
              <h3>{title}</h3>
              <p className="muted">{text}</p>
            </div>
          ))}
        </div>
        <div className="center" style={{ marginTop: 32 }}>
          <Link to="/analyze" className="btn btn-primary btn-lg">Start Analyzing</Link>
        </div>
      </section>
    </>
  );
}
