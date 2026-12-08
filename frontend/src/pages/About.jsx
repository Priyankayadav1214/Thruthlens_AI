import { Eye, Target, Cpu, MessageSquareCode } from "lucide-react";

const TECH = [
  ["Frontend", "React.js, Vite, HTML, CSS, JavaScript, Lucide icons"],
  ["Backend", "Node.js and Express.js"],
  ["AI", "Google Gemini API"],
  ["Fact Checking", "Google Fact Check Tools API"],
  ["Storage", "Browser Local Storage (history)"],
  ["Code Management", "Git and GitHub"],
];

const OBJECTIVES = [
  "Analyze news headlines and online claims.",
  "Identify important factual statements.",
  "Detect suspicious and exaggerated wording.",
  "Explain potentially misleading information in simple English.",
  "Search for previously published fact-checks.",
  "Display relevant evidence and reliable sources.",
  "Encourage users to verify information before sharing it.",
  "Demonstrate practical implementation of prompt engineering.",
];

export default function About() {
  return (
    <div className="container page">
      <h1>About TruthLens AI</h1>
      <p className="muted lead">
        An AI-powered platform designed to help users understand and analyze potentially misleading
        news and online claims.
      </p>

      <div className="grid-2">
        <div className="card">
          <h3 className="card-title"><Eye size={18} /> Project Vision</h3>
          <p className="muted">
            A world where people pause and verify before they believe or share. TruthLens AI does not
            tell you what to think. It helps you ask better questions and find reliable evidence.
          </p>
        </div>
        <div className="card">
          <h3 className="card-title"><Target size={18} /> Project Objectives</h3>
          <ul className="list">{OBJECTIVES.map((o) => <li key={o}>{o}</li>)}</ul>
        </div>
        <div className="card">
          <h3 className="card-title"><Cpu size={18} /> Role of Artificial Intelligence</h3>
          <p className="muted">
            The AI reads the text, finds the claims that can be checked, separates facts from
            opinions, points out exaggerated wording and writes a simple explanation. It can make
            mistakes, so it is only a helper. It is not a judge of truth. The final status depends on
            real published evidence.
          </p>
        </div>
        <div className="card">
          <h3 className="card-title"><MessageSquareCode size={18} /> Importance of Prompt Engineering</h3>
          <p className="muted">
            The quality and safety of AI answers depend on the instructions. This project uses a
            carefully written system prompt that gives the AI a role, a list of tasks, strict
            "never" rules (no invented facts or links), a fixed JSON output format and a clear
            default to "Unverified" when evidence is missing.
          </p>
        </div>
      </div>

      <div className="card" style={{ marginTop: 24 }}>
        <h3>Technologies Used</h3>
        <div className="tech-grid">
          {TECH.map(([k, v]) => (
            <div key={k} className="tech-item"><strong>{k}</strong><span className="muted small">{v}</span></div>
          ))}
        </div>
      </div>
    </div>
  );
}
