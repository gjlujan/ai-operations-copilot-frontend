import { apiGet } from "./api";
import type { Indicators, OperationalSummary } from "../types/indicators";

export function getOperationalSummary(): Promise<OperationalSummary> {
  return apiGet<OperationalSummary>("/operational-summary");
}

export function getIndicators(): Promise<Indicators> {
  return apiGet<Indicators>("/indicators");
}
