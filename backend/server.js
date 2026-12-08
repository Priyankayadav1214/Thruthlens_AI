// TruthLens AI - backend entry point
import "dotenv/config";
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import analyzeRoutes from "./routes/analyzeRoutes.js";
import { isGeminiConfigured } from "./services/geminiService.js";
import { isFactCheckConfigured } from "./services/factCheckService.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Allow the React dev server to call this API
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "20kb" }));

// Request limit: 20 requests per minute per IP on the API
app.use(
  "/api",
  rateLimit({
    windowMs: 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests. Please wait a minute and try again." },
  })
);

// Tells the frontend whether live mode or demo mode should be used
app.get("/api/status", (req, res) => {
  const gemini = isGeminiConfigured();
  const factCheck = isFactCheckConfigured();
  res.json({ gemini, factCheck, demoMode: !gemini });
});

app.use("/api", analyzeRoutes);

// Unknown routes
app.use((req, res) => res.status(404).json({ error: "Route not found." }));

// Central error handler
app.use((err, req, res, next) => {
  console.error("Server error:", err.message);
  res.status(500).json({ error: "Something went wrong on the server." });
});

app.listen(PORT, () => {
  console.log(`TruthLens AI backend running on http://localhost:${PORT}`);
  console.log(`Gemini configured: ${isGeminiConfigured()}`);
  console.log(`Fact Check configured: ${isFactCheckConfigured()}`);
});
