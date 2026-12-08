import { Router } from "express";
import { analyzeClaim } from "../controllers/analyzeController.js";

const router = Router();

// POST /api/analyze  { claim: "..." }
router.post("/analyze", analyzeClaim);

export default router;
