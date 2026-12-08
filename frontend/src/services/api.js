// Talks to our own backend only. No API keys exist in the frontend.

export async function getStatus() {
  try {
    const res = await fetch("/api/status");
    if (!res.ok) throw new Error("bad status");
    return await res.json(); // { gemini, factCheck, demoMode }
  } catch {
    // Backend not running -> behave as demo mode
    return { gemini: false, factCheck: false, demoMode: true, offline: true };
  }
}

export async function analyzeClaim(claim) {
  let res;
  try {
    res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ claim }),
    });
  } catch {
    throw new Error("Cannot reach the server. Make sure the backend is running.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Analysis failed. Please try again.");
  return data;
}
