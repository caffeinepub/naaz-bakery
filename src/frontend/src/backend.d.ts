import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type QuoteId = bigint;
export interface QuoteRequestInput {
    customerName: string;
    flavorPreferences: string;
    specialRequests: string;
    email: string;
    preferredDate: string;
    occasion: string;
    phone: string;
    budgetRange: string;
}
export interface QuoteRequest {
    id: QuoteId;
    customerName: string;
    flavorPreferences: string;
    specialRequests: string;
    submittedAt: bigint;
    email: string;
    preferredDate: string;
    occasion: string;
    phone: string;
    budgetRange: string;
}
export interface backendInterface {
    getQuoteRequest(id: QuoteId): Promise<QuoteRequest | null>;
    getQuoteRequests(): Promise<Array<QuoteRequest>>;
    submitQuoteRequest(input: QuoteRequestInput): Promise<QuoteRequest>;
}
