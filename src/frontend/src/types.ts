export interface QuoteRequest {
  id: bigint;
  customerName: string;
  email: string;
  phone: string;
  occasion: string;
  preferredDate: string;
  flavorPreferences: string;
  budgetRange: string;
  specialRequests: string;
  submittedAt: bigint;
}

export interface QuoteRequestInput {
  customerName: string;
  email: string;
  phone: string;
  occasion: string;
  preferredDate: string;
  flavorPreferences: string;
  budgetRange: string;
  specialRequests: string;
}

export const OCCASIONS = [
  "Wedding",
  "Birthday",
  "Anniversary",
  "Baby Shower",
  "Bridal Shower",
  "Corporate Event",
  "Graduation",
  "Other",
] as const;

export const BUDGET_RANGES = [
  "Rs 300 – Rs 500",
  "Rs 500 – Rs 700",
  "Rs 700 – Rs 1000",
] as const;
