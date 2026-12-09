import {
  VINTAGE_PRESETS,
  isVintageFilter,
  type VintageFilterId,
} from "./vintageFilters";

export type Filter =
  | "normal"
  | "classic"
  | "cherry"
  | "vintage"
  | "dream"
  | "sunbeam"
  | "hibiscus"
  | "dusk"
  | "sunset"
  | "midnight"
  | VintageFilterId;

export function getFilterStyle(filter: Filter): string {
  if (isVintageFilter(filter)) {
    return VINTAGE_PRESETS[filter].cssFilter;
  }

  switch (filter) {
    case "normal":
      return "none";

    case "classic":
      return "grayscale(1) contrast(1.18) brightness(1.03)";

    case "cherry":
      return "sepia(0.12) saturate(1.65) hue-rotate(-14deg) contrast(1.08) brightness(1.03)";

    case "vintage":
      return "sepia(0.42) saturate(0.72) contrast(0.9) brightness(1.06)";

    case "dream":
      return "saturate(1.35) hue-rotate(12deg) brightness(1.1) contrast(0.92)";

    case "sunbeam":
      return "brightness(1.08) contrast(0.92) saturate(1.18) sepia(0.24) hue-rotate(-6deg)";

    case "hibiscus":
      return "contrast(1.12) brightness(0.96) saturate(1.38) sepia(0.18) hue-rotate(-28deg)";

    case "dusk":
      return "contrast(0.92) brightness(1.04) saturate(1.22) sepia(0.32) hue-rotate(-10deg)";

    case "sunset":
      return "contrast(1.26) brightness(0.92) saturate(1.55) sepia(0.38) hue-rotate(-18deg)";

    case "midnight":
      return "contrast(1.08) brightness(0.94) saturate(0.85) sepia(0.22) hue-rotate(195deg)";

    default:
      return "none";
  }
}
