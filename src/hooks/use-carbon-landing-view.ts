import { useMemo } from "react";
import { useTemplateData } from "@/hooks/use-template-data";
import { toCarbonTemplateInput } from "@/lib/admin-preview-snapshot";
import { buildCarbonLandingView } from "@/lib/map-template-to-carbon-landing";

export function useCarbonLandingView() {
  const data = useTemplateData();
  const merged = useMemo(() => toCarbonTemplateInput(data), [data]);
  return useMemo(() => buildCarbonLandingView(merged), [merged]);
}
