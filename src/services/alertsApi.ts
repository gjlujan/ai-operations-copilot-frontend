import { apiGet } from "./api";
import type { AlertItem } from "../types/alerts";

export function getOpenAlerts(): Promise<AlertItem[]> {
  return apiGet<AlertItem[]>("/alerts/open");
}
