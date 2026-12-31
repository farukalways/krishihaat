/** Deterministic 24-char hex ids that look like Mongo ObjectIds. */
const KIND = { user: "01", crop: "02", batch: "03", order: "04", payment: "05" } as const;

export const mockId = (kind: keyof typeof KIND, n: number) =>
  "66a1f0c2" + KIND[kind] + n.toString(16).padStart(14, "0");
