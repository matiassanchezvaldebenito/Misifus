import { useQuery } from "@tanstack/react-query";
import { getHealth } from "../api/get-health";

export function useHealthQuery() {
  return useQuery({
    queryKey: ["health"],
    queryFn: getHealth,
    retry: false,
    enabled: import.meta.env.VITE_ENABLE_HEALTHCHECK === "true",
  });
}
