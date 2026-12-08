import { Loader2 } from "lucide-react";

// Honest loading screen.
// The server does all the steps in ONE request, so the browser cannot know which step
// is finished. We therefore do NOT tick steps off one by one. We show the steps being
// worked on, and the result page later reports what really ran.
const STEPS = [
  "Extracting Main Claims",
  "Detecting Suspicious Wording",
  "Checking Available Evidence",
  "Preparing Analysis",
];

export default function ScanningAnimation() {
  return (
    <div className="card scan-card" role="status" aria-live="polite">
      <div className="radar" aria-hidden="true">
        <div className="radar-ring r1" />
        <div className="radar-ring r2" />
        <div className="radar-ring r3" />
        <div className="radar-sweep" />
        <div className="radar-dot" />
      </div>
      <h2>Analyzing Your Claim...</h2>
      <p className="muted">This usually takes a few seconds.</p>
      <ul className="scan-steps">
        {STEPS.map((s, i) => (
          <li key={s}>
            <Loader2 size={16} className="spin" /> {i + 1}. {s}
          </li>
        ))}
      </ul>
      <p className="muted small">
        These steps run on the server. When the result arrives, it will show exactly which steps
        were really completed.
      </p>
    </div>
  );
}
