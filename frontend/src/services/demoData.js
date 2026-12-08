// DEMO MODE data. These are ILLUSTRATIVE examples written by hand.
// They were NOT produced by Gemini and involve NO fact-check search.
// All of them use the UNVERIFIED status because no real evidence was retrieved.

export const SAMPLE_CLAIMS = [
  {
    id: "sample-1",
    text: "Drinking hot water every morning prevents all diseases.",
    analysis: {
      mainClaims: ["Drinking hot water every morning prevents all diseases."],
      facts: [],
      opinions: [],
      suspiciousPhrases: [
        { phrase: "prevents all diseases", reason: "Absolute claims like 'all' are rarely true for health topics. No single habit is known to stop every disease." },
        { phrase: "every morning", reason: "Presents one simple habit as a complete solution." },
      ],
      explanation:
        "This sentence makes a very broad health claim. Words like 'all' make the claim much bigger than most real health advice. Drinking enough water is generally part of staying healthy, but a claim that one habit prevents every disease would need strong medical evidence. This is an illustrative example, so no evidence was searched.",
      status: "UNVERIFIED",
      statusReason: "Demo example: no real evidence was retrieved, so the status stays UNVERIFIED.",
      evidenceNeeded: ["Peer-reviewed medical studies", "Statements from health organizations such as WHO or national health ministries"],
      verificationSuggestions: [
        "Search the claim on a fact-checking site such as Alt News, BOOM or Google Fact Check Explorer.",
        "Check what health organizations say about hydration.",
        "Ask a qualified doctor before relying on health tips from social media.",
      ],
      aiNote: "Demo example only. This note was written by hand, not by an AI model.",
      uncertainty: "No evidence was checked in demo mode.",
    },
  },
  {
    id: "sample-2",
    text: "A viral social media post claims that a new government rule has been introduced.",
    analysis: {
      mainClaims: ["A new government rule has been introduced (according to a viral post)."],
      facts: [],
      opinions: [],
      suspiciousPhrases: [
        { phrase: "viral social media post", reason: "Viral posts spread fast, often without any source being named." },
      ],
      explanation:
        "The claim depends on a social media post and does not name the rule, the department or the date. Official rules are normally published by the government itself, for example in a gazette or on an official website. Without those details, this claim cannot be checked. This is an illustrative example, so no evidence was searched.",
      status: "UNVERIFIED",
      statusReason: "Demo example: the claim is vague and no real evidence was retrieved.",
      evidenceNeeded: ["The official notification or press release", "Coverage from reliable news organizations"],
      verificationSuggestions: [
        "Look for the rule on the official government website or the Press Information Bureau.",
        "Check whether trusted news outlets report the same rule.",
        "Do not forward the post until you find an official source.",
      ],
      aiNote: "Demo example only. This note was written by hand, not by an AI model.",
      uncertainty: "The rule is not named, so nothing specific can be checked.",
    },
  },
  {
    id: "sample-3",
    text: "A news headline claims that a scientific discovery will solve every environmental problem.",
    analysis: {
      mainClaims: ["A scientific discovery will solve every environmental problem (according to a headline)."],
      facts: [],
      opinions: ["'Will solve' is a prediction, not a proven result."],
      suspiciousPhrases: [
        { phrase: "solve every environmental problem", reason: "Environmental problems are many and different. A claim that one discovery fixes all of them is extremely broad." },
        { phrase: "will solve", reason: "A future promise stated as if it were certain." },
      ],
      explanation:
        "Headlines often turn early research into big promises. Environmental issues such as pollution, climate change and loss of wildlife have different causes, so one discovery is unlikely to solve all of them. The original research paper would show what was actually tested. This is an illustrative example, so no evidence was searched.",
      status: "UNVERIFIED",
      statusReason: "Demo example: no real evidence was retrieved, so the status stays UNVERIFIED.",
      evidenceNeeded: ["The original scientific paper", "Comments from independent scientists"],
      verificationSuggestions: [
        "Find the original study and read its abstract and limitations.",
        "See whether other scientists or science journalists have commented.",
        "Compare how different news outlets report the same discovery.",
      ],
      aiNote: "Demo example only. This note was written by hand, not by an AI model.",
      uncertainty: "The discovery is not named, so it cannot be checked.",
    },
  },
];

export function buildDemoResult(sample) {
  return {
    mode: "demo",
    claim: sample.text,
    analyzedAt: new Date().toISOString(),
    analysis: sample.analysis,
    factChecks: { searched: false, configured: false, results: [], note: "Not performed in demo mode." },
  };
}
