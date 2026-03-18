import { apiGet } from "../../../shared/api/http-client";

export type HealthResponse = {
  status: string;
  environment: string;
  version: string;
};

export async function getHealth() {
  return apiGet<HealthResponse>("/health");
}
