import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Radar, Eraser, FlaskConical, Wifi, AlertCircle, Sparkles } from "lucide-react";
import ScanningAnimation from "../components/ScanningAnimation.jsx";
import ResultDashboard from "../components/ResultDashboard.jsx";
import { getStatus, analyzeClaim } from "../services/api.js";
import { SAMPLE_CLAIMS, buildDemoResult } from "../services/demoData.js";
import { addToHistory } from "../services/history.js";

const MIN = 10;
const MAX = 3000;

export default function Analyze() {
  const location = useLocation();
  const navigate = useNavigate();
  const [text, setText] = useState("");
  const [server, setServer] = useState(null); // null = still checking
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // A result may be passed in from the History page
  const [result, setResult] = useState(location.state?.result || null);

  useEffect(() => {
    getStatus().then(setServer);
  }, []);

  // When the user clicks "Analyze" in the navbar while viewing a result, reset the page
  useEffect(() => {
    setResult(location.state?.result || null);
  }, [location.key]);

  const demoMode = server ? server.demoMode : false;

  function validate() {
    const t = text.trim();
    if (!t) return "Please paste a headline, article or claim first.";
    if (t.length < MIN) return `Please enter at least ${MIN} characters.`;
    if (t.length > MAX) return `Please keep the text under ${MAX} characters.`;
    return "";
  }

  async function handleAnalyze() {
    const problem = validate();
    if (problem) return setError(problem);
    setError("");
    const claim = text.trim();

    // DEMO MODE: only the three sample claims are available
    if (demoMode) {
      const sample = SAMPLE_CLAIMS.find((s) => s.text === claim);
      if (!sample) {
        return setError(
          "Demo Mode can only show the three sample claims. Add your API keys to analyze your own text (see the setup steps below)."
        );
      }
      const demo = buildDemoResult(sample);
      addToHistory(demo);
      return setResult(demo);
    }

    // LIVE MODE
    setLoading(true);
    try {
      const data = await analyzeClaim(claim);
      addToHistory(data);
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setResult(null);
    setText("");
    setError("");
    navigate("/analyze", { replace: true, state: null });
  }

  const count = text.length;

  return (
    <div className="container page">
      <h1>Analyze News</h1>
      <p className="muted lead">Paste a headline, article or viral claim. TruthLens AI will break it down for you.</p>

      {server && (
        <div className={`notice ${demoMode ? "notice-demo" : "notice-live"}`}>
          {demoMode ? <FlaskConical size={20} /> : <Wifi size={20} />}
          <div>
            {demoMode ? (
              <>
                <strong>DEMO MODE.</strong>{" "}
                {server.offline
                  ? "The backend server is not running."
                  : "No Gemini API key is configured on the server."}{" "}
                Only the three sample claims below can be shown, and their results are illustrative
                examples, not live AI analysis. To turn on live analysis, add your keys to{" "}
                <code>backend/.env</code> and restart the backend (see the README).
              </>
            ) : (
              <>
                <strong>LIVE MODE.</strong> Gemini analysis is on.{" "}
                {server.factCheck
                  ? "Published fact-check search is on."
                  : "Fact-check search is OFF (no Google Fact Check key), so the status will usually be Unverified."}
              </>
            )}
          </div>
        </div>
      )}

      {loading ? (
        <ScanningAnimation />
      ) : result ? (
        <ResultDashboard result={result} onReset={reset} />
      ) : (
        <div className="card">
          <label htmlFor="claim" className="sr-only">News claim</label>
          <textarea
            id="claim"
            className="textarea"
            rows={8}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              if (error) setError("");
            }}
            placeholder="Paste a news headline, article or social media claim here..."
            aria-invalid={Boolean(error)}
          />
          <div className="input-meta">
            <span className={count > MAX ? "danger small" : "muted small"}>
              {count} / {MAX} characters
            </span>
          </div>

          {error && (
            <p className="error" role="alert"><AlertCircle size={16} /> {error}</p>
          )}

          <div className="btn-row">
            <button className="btn btn-primary" onClick={handleAnalyze} disabled={!server}>
              <Radar size={18} /> Analyze News
            </button>
            <button
              className="btn btn-ghost"
              onClick={() => { setText(""); setError(""); }}
              disabled={!text}
            >
              <Eraser size={18} /> Clear
            </button>
          </div>

          <div className="samples">
            <p className="small"><Sparkles size={14} /> <strong>Sample claims</strong> <span className="muted">(for demonstration only, not real news)</span></p>
            <div className="sample-list">
              {SAMPLE_CLAIMS.map((s, i) => (
                <button key={s.id} className="chip" onClick={() => { setText(s.text); setError(""); }}>
                  Sample {i + 1}: {s.text.length > 48 ? s.text.slice(0, 48) + "…" : s.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
