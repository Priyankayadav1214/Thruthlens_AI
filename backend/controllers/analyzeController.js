import { searchFactChecks, isFactCheckConfigured } from "../services/factCheckService.js";
import { analyzeWithGemini, isGeminiConfigured } from "../services/geminiService.js";

const MIN_LENGTH = 10;
const MAX_LENGTH = 3000;

export async function analyzeClaim(req, res) {
  // 1. Validate input
  const claim = typeof req.body?.claim === "string" ? req.body.claim.trim() : "";
  if (!claim) return res.status(400).json({ error: "Please enter a claim to analyze." });
  if (claim.length < MIN_LENGTH)
    return res.status(400).json({ error: `Please enter at least ${MIN_LENGTH} characters.` });
  if (claim.length > MAX_LENGTH)
    return res.status(400).json({ error: `Please keep the text under ${MAX_LENGTH} characters.` });

  // 2. Without a Gemini key the server cannot do live analysis
  if (!isGeminiConfigured()) {
    return res.status(503).json({
      error: "Live analysis is not configured. Add GEMINI_API_KEY to backend/.env or use Demo Mode.",
      demoMode: true,
    });
  }

  try {
    // 3. Search published fact-checks first (if configured), so Gemini can use them
    const fc = await searchFactChecks(claim);

    // 4. Ask Gemini, giving it the real fact-checks as grounding
    const analysis = await analyzeWithGemini(claim, fc.results);

    // 5. Return an honest report of what really happened
    res.json({
      mode: "live",
      claim,
      analyzedAt: new Date().toISOString(),
      analysis,
      factChecks: {
        searched: fc.searched,
        configured: isFactCheckConfigured(),
        results: fc.results,
        note: fc.searched ? "" : fc.error || "",
      },
    });
  } catch (err) {
    console.error("Analyze error:", err.message);
    res.status(502).json({ error: "The AI service could not complete the analysis. Please try again." });
  }
}
