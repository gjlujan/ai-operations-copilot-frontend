import { apiGet } from "./api";
import type { ResourceItem } from "../types/resources";

export function getResources(): Promise<ResourceItem[]> {
  return apiGet<ResourceItem[]>("/resources");
}
