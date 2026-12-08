import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Copy, Share2, RotateCcw, Home, Check, FileText, ListChecks, AlertTriangle, Lightbulb,
  ShieldCheck, Search, ExternalLink, FlaskConical, Info,
} from "lucide-react";
import StatusBadge, { getStatus } from "./StatusBadge.jsx";

// Wrap suspicious phrases found in the claim with <mark>
function Highlighted({ text, phrases }) {
  const list = phrases.map((p) => p.phrase).filter((p) => p && text.toLowerCase().includes(p.toLowerCase()));
  if (list.length === 0) return <>{text}</>;
  const escaped = list.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "gi"));
  return (
    <>
      {parts.map((part, i) =>
        list.some((p) => p.toLowerCase() === part.toLowerCase()) ? (
          <mark key={i}>{part}</mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

function buildPlainText(r) {
  const a = r.analysis;
  const lines = [
    `TruthLens AI - Analysis${r.mode === "demo" ? " (DEMO - illustrative example)" : ""}`,
    `Claim: ${r.claim}`,
    `Status: ${getStatus(a.status).label}`,
    "",
    `Explanation: ${a.explanation}`,
  ];
  if (a.mainClaims.length) lines.push("", "Main claims:", ...a.mainClaims.map((c) => `- ${c}`));
  if (a.suspiciousPhrases.length)
    lines.push("", "Suspicious wording:", ...a.suspiciousPhrases.map((p) => `- "${p.phrase}": ${p.reason}`));
  if (r.factChecks.results.length)
    lines.push(
      "",
      "Published fact-checks (third party):",
      ...r.factChecks.results.map((f) => `- ${f.publisher}: ${f.rating} - ${f.url}`)
    );
  if (a.verificationSuggestions.length)
    lines.push("", "How to verify:", ...a.verificationSuggestions.map((s) => `- ${s}`));
  lines.push("", "AI analysis can be wrong. Verify with reliable sources.");
  return lines.join("\n");
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return isNaN(d) ? iso : d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
}

export default function ResultDashboard({ result, onReset }) {
  const [copied, setCopied] = useState(false);
  const [shareMsg, setShareMsg] = useState("");
  const a = result.analysis;
  const fc = result.factChecks;
  const status = getStatus(a.status);
  const isDemo = result.mode === "demo";

  async function copy() {
    try {
      await navigator.clipboard.writeText(buildPlainText(result));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setShareMsg("Copy is blocked by your browser. Please select the text and copy it manually.");
    }
  }

  async function share() {
    const text = buildPlainText(result);
    if (navigator.share) {
      try {
        await navigator.share({ title: "TruthLens AI Analysis", text });
      } catch {
        /* user cancelled */
      }
    } else {
      setShareMsg("Sharing is not supported in this browser. Use the Copy button instead.");
    }
  }

  return (
    <div className="results">
      {isDemo && (
        <div className="notice notice-demo">
          <FlaskConical size={20} />
          <div>
            <strong>DEMO MODE - illustrative example.</strong> This result was written by hand. No AI
            model analyzed it and no fact-check search was done.
          </div>
        </div>
      )}

      <div className="card">
        <h3 className="card-title"><FileText size={18} /> Original Claim</h3>
        <p className="claim-text"><Highlighted text={result.claim} phrases={a.suspiciousPhrases} /></p>
        <p className="muted small">Analyzed on {formatDate(result.analyzedAt)}</p>
      </div>

      <div className={`card status-card ${status.cls}`}>
        <h3 className="card-title"><ShieldCheck size={18} /> Verification Status</h3>
        <StatusBadge status={a.status} />
        <p style={{ marginTop: 12 }}>{status.meaning}</p>
        {a.statusReason && <p className="muted">{a.statusReason}</p>}
        {a.aiNote && (
          <p className="ai-note"><Info size={16} /> <span><strong>AI opinion (not verification):</strong> {a.aiNote}</span></p>
        )}
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title"><Search size={18} /> Main Factual Claims</h3>
          {a.mainClaims.length ? (
            <ul className="list">{a.mainClaims.map((c, i) => <li key={i}>{c}</li>)}</ul>
          ) : (
            <p className="muted">No checkable factual claims were identified.</p>
          )}
          {a.opinions.length > 0 && (
            <>
              <h4>Opinions or predictions</h4>
              <ul className="list">{a.opinions.map((c, i) => <li key={i}>{c}</li>)}</ul>
            </>
          )}
        </div>

        <div className="card">
          <h3 className="card-title"><AlertTriangle size={18} /> Suspicious Wording Detector</h3>
          {a.suspiciousPhrases.length ? (
            <ul className="list">
              {a.suspiciousPhrases.map((p, i) => (
                <li key={i}><mark>{p.phrase}</mark><br /><span className="muted small">{p.reason}</span></li>
              ))}
            </ul>
          ) : (
            <p className="muted">No suspicious wording was found.</p>
          )}
          <p className="muted small">These phrases are warning signs, not proof that a claim is false.</p>
        </div>
      </div>

      <div className="card">
        <h3 className="card-title"><Lightbulb size={18} /> AI Explanation</h3>
        <p>{a.explanation}</p>
        {a.uncertainty && <p className="muted"><strong>Uncertainty:</strong> {a.uncertainty}</p>}
      </div>

      <div className="card">
        <h3 className="card-title"><ListChecks size={18} /> Available Evidence</h3>
        <ul className="ran-list">
          <li className={isDemo ? "no" : "yes"}>
            AI analysis: {isDemo ? "not performed (demo example)" : "completed with Gemini"}
          </li>
          <li className={fc.searched ? "yes" : "no"}>
            Published fact-check search: {fc.searched ? "completed" : "not performed"}
            {!fc.searched && fc.note ? ` (${fc.note})` : ""}
          </li>
        </ul>
        {a.evidenceNeeded.length > 0 && (
          <>
            <h4>Evidence that would be needed to verify this claim</h4>
            <ul className="list">{a.evidenceNeeded.map((e, i) => <li key={i}>{e}</li>)}</ul>
          </>
        )}
      </div>

      <div className="card">
        <h3 className="card-title"><ExternalLink size={18} /> Fact-Checking Sources</h3>
        <p className="muted small">
          These are reviews published by third-party fact-checkers. Their ratings are theirs, not
          TruthLens AI's own assessment.
        </p>
        {fc.results.length ? (
          <div className="fc-list">
            {fc.results.map((f, i) => (
              <div key={i} className="fc-item">
                <p className="fc-claim">"{f.claimText}"</p>
                <p className="small">
                  <strong>{f.publisher}</strong> rated it: <span className="rating">{f.rating}</span>
                  {f.reviewDate && <> · {formatDate(f.reviewDate)}</>}
                </p>
                {f.title && <p className="muted small">{f.title}</p>}
                {f.url && (
                  <a href={f.url} target="_blank" rel="noopener noreferrer" className="small">
                    Read the full fact-check <ExternalLink size={12} />
                  </a>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="empty">
            {fc.searched
              ? "No matching published fact-checks were found."
              : "No fact-check search was performed, so no sources are shown."}
          </p>
        )}
      </div>

      <div className="card">
        <h3 className="card-title"><Check size={18} /> Verification Suggestions</h3>
        <ul className="list">{a.verificationSuggestions.map((s, i) => <li key={i}>{s}</li>)}</ul>
      </div>

      <div className="action-bar">
        <button className="btn btn-secondary" onClick={copy}>
          {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copied!" : "Copy Analysis"}
        </button>
        <button className="btn btn-secondary" onClick={share}><Share2 size={16} /> Share Analysis</button>
        <button className="btn btn-primary" onClick={onReset}><RotateCcw size={16} /> Analyze Another Claim</button>
        <Link to="/" className="btn btn-ghost"><Home size={16} /> Back to Home</Link>
      </div>
      {shareMsg && <p className="muted small" role="status">{shareMsg}</p>}
    </div>
  );
}
