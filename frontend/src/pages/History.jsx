import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, Eye, Inbox, FlaskConical } from "lucide-react";
import StatusBadge from "../components/StatusBadge.jsx";
import { loadHistory, deleteFromHistory, clearHistory } from "../services/history.js";

export default function History() {
  const [items, setItems] = useState(loadHistory());
  const [confirmAll, setConfirmAll] = useState(false);
  const navigate = useNavigate();

  const open = (entry) => navigate("/analyze", { state: { result: entry.result } });

  return (
    <div className="container page">
      <div className="page-head">
        <div>
          <h1>Analysis History</h1>
          <p className="muted lead">Saved only in this browser. Nothing is uploaded.</p>
        </div>
        {items.length > 0 &&
          (confirmAll ? (
            <div className="btn-row">
              <button className="btn btn-danger" onClick={() => { setItems(clearHistory()); setConfirmAll(false); }}>
                Yes, delete all
              </button>
              <button className="btn btn-ghost" onClick={() => setConfirmAll(false)}>Cancel</button>
            </div>
          ) : (
            <button className="btn btn-secondary" onClick={() => setConfirmAll(true)}>
              <Trash2 size={16} /> Clear All History
            </button>
          ))}
      </div>

      {items.length === 0 ? (
        <div className="card empty-state">
          <Inbox size={40} className="muted" />
          <h3>No analyses yet</h3>
          <p className="muted">When you analyze a claim, it will appear here.</p>
          <Link to="/analyze" className="btn btn-primary">Analyze a Claim</Link>
        </div>
      ) : (
        <div className="history-list">
          {items.map((e) => (
            <div className="card history-item" key={e.id}>
              <div className="history-main">
                <p className="history-claim">{e.result.claim}</p>
                <div className="history-meta">
                  <StatusBadge status={e.result.analysis.status} small />
                  {e.result.mode === "demo" && (
                    <span className="badge badge-demo badge-sm"><FlaskConical size={12} /> Demo example</span>
                  )}
                  <span className="muted small">
                    {new Date(e.savedAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
                  </span>
                </div>
              </div>
              <div className="btn-row">
                <button className="btn btn-secondary" onClick={() => open(e)}><Eye size={16} /> Open</button>
                <button
                  className="btn btn-ghost"
                  onClick={() => setItems(deleteFromHistory(e.id))}
                  aria-label="Delete this entry"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
