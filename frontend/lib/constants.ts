export const API_BASE =
  process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export const SOLANA_NETWORK =
  process.env.NEXT_PUBLIC_SOLANA_NETWORK ?? "devnet";

export const PROGRAM_ID =
  process.env.NEXT_PUBLIC_PROGRAM_ID ??
  "Cred11111111111111111111111111111111111111";

export const PROTOCOLS = {
  credential: {
    id: "credential",
    label: "Credential Verification",
    descriptors: "Issuer authenticity · Formatting integrity · Legitimacy confidence",
    description:
      "Evaluate issuer authenticity, formatting integrity, and legitimacy confidence of submitted credentials.",
  },
  competency: {
    id: "competency",
    label: "Competency Validation",
    descriptors: "Reasoning depth · Domain accuracy · AI independence assessment",
    description:
      "Assess reasoning depth, domain accuracy, and genuine understanding beyond surface-level responses.",
  },
  ai_dependence: {
    id: "ai_dependence",
    label: "AI Dependence Detection",
    descriptors: "Originality signals · Comprehension markers · Overreliance indicators",
    description:
      "Identify overreliance signals, originality markers, and genuine comprehension vs pattern matching.",
  },
  portfolio: {
    id: "portfolio",
    label: "Portfolio Authenticity",
    descriptors: "Contribution evidence · Technical depth · Originality verification",
    description:
      "Verify contribution evidence, technical depth, and originality of submitted work.",
  },
} as const;

export type ProtocolId = keyof typeof PROTOCOLS;

export const YIELD_TIERS = [
  { tier: 1, label: "Restricted", apy: "2.0%" },
  { tier: 2, label: "Standard", apy: "4.0%" },
  { tier: 3, label: "Preferred", apy: "6.5%" },
  { tier: 4, label: "Prime", apy: "9.0%" },
  { tier: 5, label: "Institutional", apy: "12.0%" },
];
