// Fact-check search using Google Fact Check Tools API.
// Only real results from the API are ever returned. Nothing is invented.

const ENDPOINT = "https://factchecktools.googleapis.com/v1alpha1/claims:search";

export function isFactCheckConfigured() {
  return Boolean(process.env.GOOGLE_FACT_CHECK_API_KEY);
}

/**
 * Returns { searched: boolean, results: [], error?: string }
 * searched = true only if the API was actually called successfully.
 */
export async function searchFactChecks(query) {
  if (!isFactCheckConfigured()) {
    return { searched: false, results: [], error: "Fact Check API key not configured." };
  }

  const url = new URL(ENDPOINT);
  url.searchParams.set("query", query.slice(0, 250));
  url.searchParams.set("pageSize", "8");
  url.searchParams.set("key", process.env.GOOGLE_FACT_CHECK_API_KEY);

  try {
    const response = await fetch(url);
    if (!response.ok) {
      return { searched: false, results: [], error: `Fact Check API returned status ${response.status}.` };
    }
    const data = await response.json();
    const results = [];

    for (const item of data.claims || []) {
      for (const review of item.claimReview || []) {
        results.push({
          claimText: item.text || "",
          claimant: item.claimant || "",
          publisher: review.publisher?.name || "Unknown publisher",
          title: review.title || "",
          rating: review.textualRating || "No rating given",
          reviewDate: review.reviewDate || "",
          url: review.url || "",
        });
      }
    }
    return { searched: true, results };
  } catch (err) {
    return { searched: false, results: [], error: "Could not reach the Fact Check API." };
  }
}
