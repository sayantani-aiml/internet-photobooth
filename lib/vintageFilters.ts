import { getFilterStyle, type Filter } from "./filters";

export type VintageFilterId =
  | "konica"
  | "4s"
  | "kodak-ccd"
  | "fujifilm"
  | "leica"
  | "digicam";

export type LightStreakPosition =
  | "off"
  | "auto"
  | "top-right"
  | "top-left"
  | "bottom-left"
  | "bottom-right"
  | "top"
  | "bottom";

export type ResolvedLightStreakPosition = Exclude<
  LightStreakPosition,
  "off" | "auto"
>;

export const AUTO_STREAK_CYCLE: ResolvedLightStreakPosition[] = [
  "top-right",
  "bottom-left",
  "top-left",
  "bottom-right",
  "bottom",
  "top",
];

export const LIGHT_STREAK_OPTIONS: {
  id: LightStreakPosition;
  label: string;
}[] = [
  { id: "off", label: "Off" },
  { id: "auto", label: "Auto" },
  { id: "top-right", label: "Top Right" },
  { id: "top-left", label: "Top Left" },
  { id: "bottom-left", label: "Bottom Left" },
  { id: "bottom-right", label: "Bottom Right" },
  { id: "top", label: "Top" },
  { id: "bottom", label: "Bottom" },
];

export type ColorWashLayer = {
  color: string;
  blendMode: GlobalCompositeOperation;
};

export type VignetteConfig = {
  innerStop: number;
  innerColor: string;
  outerColor: string;
  blendMode: GlobalCompositeOperation;
};

export type OpticalBloomConfig = {
  cssFilter: string;
  opacity: number;
};

export type VintagePreset = {
  id: VintageFilterId;
  label: string;
  vibe: string;
  cssFilter: string;
  /** Optical bloom / halation layer (4s, konica) blended with 'screen' */
  highlightBloom?: OpticalBloomConfig;
  /** Shadow-lift passes blended with 'lighten' */
  shadowLifts: string[];
  /** Midtone/highlight color washes (soft-light, overlay, multiply, screen) */
  washes: ColorWashLayer[];
  /** Direct center flash hotspot (digicam) blended with 'screen' */
  flashHotspotCss?: string;
  /** Lens edge vignette blended with 'multiply' */
  vignette?: VignetteConfig;
  liveVignetteCss?: string;
  grainOpacity: number;
  grainBlendMode: GlobalCompositeOperation;
  /** Vintage film dust specks (konica) */
  dustOpacity?: number;
};

export const VINTAGE_PRESETS: Record<VintageFilterId, VintagePreset> = {
  "4s": {
    id: "4s",
    label: "4S",
    vibe: "Soft, milky, hazy early-2010s phone nostalgia with lifted shadows and glowing highlights.",
    cssFilter: "contrast(0.88) brightness(1.05) saturate(0.86) sepia(0.14)",
    highlightBloom: {
      cssFilter: "blur(14px) brightness(1.22) saturate(1.1)",
      opacity: 0.36,
    },
    shadowLifts: ["rgba(48, 44, 42, 0.42)"],
    washes: [{ color: "rgba(245, 232, 215, 0.14)", blendMode: "screen" }],
    grainOpacity: 0.11,
    grainBlendMode: "soft-light",
  },
  konica: {
    id: "konica",
    label: "Konica",
    vibe: "Moody 35mm film with rosy-crimson midtones, highlight halation, bold 35mm light leaks, and dust.",
    cssFilter:
      "contrast(1.15) brightness(0.96) saturate(1.14) sepia(0.24) hue-rotate(-16deg)",
    highlightBloom: {
      cssFilter: "blur(11px) brightness(1.16)",
      opacity: 0.22,
    },
    shadowLifts: ["rgba(32, 16, 20, 0.28)"],
    washes: [
      { color: "rgba(235, 65, 95, 0.22)", blendMode: "soft-light" },
      { color: "rgba(215, 70, 90, 0.08)", blendMode: "screen" },
    ],
    grainOpacity: 0.12,
    grainBlendMode: "overlay",
    dustOpacity: 0.2,
  },
  "kodak-ccd": {
    id: "kodak-ccd",
    label: "Kodak CCD",
    vibe: "Punchy golden Y2K point-and-shoot with vibrant colors and compact-lens edge falloff.",
    cssFilter:
      "contrast(1.22) saturate(1.36) brightness(1.04) sepia(0.14) hue-rotate(-4deg)",
    shadowLifts: ["rgba(32, 22, 12, 0.24)"],
    washes: [{ color: "rgba(255, 195, 85, 0.16)", blendMode: "overlay" }],
    vignette: {
      innerStop: 0.6,
      innerColor: "rgba(25, 15, 5, 0)",
      outerColor: "rgba(25, 15, 5, 0.24)",
      blendMode: "multiply",
    },
    liveVignetteCss:
      "radial-gradient(circle at center, rgba(25,15,5,0) 60%, rgba(25,15,5,0.24) 100%)",
    grainOpacity: 0.12,
    grainBlendMode: "soft-light",
  },
  fujifilm: {
    id: "fujifilm",
    label: "Fujifilm",
    vibe: "Airy Japanese film aesthetic with rich emerald-teal shadows and creamy warm highlights.",
    cssFilter: "contrast(1.08) saturate(1.12) brightness(1.03) hue-rotate(4deg)",
    shadowLifts: ["rgba(14, 88, 82, 0.34)"],
    washes: [{ color: "rgba(255, 236, 208, 0.14)", blendMode: "soft-light" }],
    grainOpacity: 0.11,
    grainBlendMode: "soft-light",
  },
  leica: {
    id: "leica",
    label: "Leica",
    vibe: "High-contrast editorial street film with velvety blacks, muted palette, and strong vignette.",
    cssFilter: "contrast(1.34) saturate(0.76) brightness(0.92)",
    shadowLifts: [],
    washes: [
      { color: "rgba(22, 26, 32, 0.16)", blendMode: "multiply" },
      { color: "rgba(235, 220, 200, 0.08)", blendMode: "screen" },
    ],
    vignette: {
      innerStop: 0.46,
      innerColor: "rgba(0, 0, 0, 0)",
      outerColor: "rgba(0, 0, 0, 0.52)",
      blendMode: "multiply",
    },
    liveVignetteCss:
      "radial-gradient(circle at center, rgba(0,0,0,0) 46%, rgba(0,0,0,0.52) 100%)",
    grainOpacity: 0.08,
    grainBlendMode: "overlay",
  },
  digicam: {
    id: "digicam",
    label: "Digicam",
    vibe: "Cool 2000s direct-flash snapshot with icy blue white balance and center flash hotspot.",
    cssFilter: "contrast(1.24) saturate(1.08) brightness(1.05) hue-rotate(10deg)",
    shadowLifts: [],
    washes: [{ color: "rgba(105, 175, 255, 0.18)", blendMode: "soft-light" }],
    flashHotspotCss:
      "radial-gradient(circle at 50% 48%, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.05) 38%, rgba(255, 255, 255, 0) 68%)",
    vignette: {
      innerStop: 0.52,
      innerColor: "rgba(8, 16, 34, 0)",
      outerColor: "rgba(8, 16, 34, 0.38)",
      blendMode: "multiply",
    },
    liveVignetteCss:
      "radial-gradient(circle at center, rgba(8,16,34,0) 52%, rgba(8,16,34,0.38) 100%)",
    grainOpacity: 0.13,
    grainBlendMode: "soft-light",
  },
};

export const VINTAGE_FILTER_LIST: {
  id: VintageFilterId;
  label: string;
  className: string;
}[] = [
  { id: "konica", label: "Konica", className: "filter-konica" },
  { id: "4s", label: "4S", className: "filter-4s" },
  { id: "kodak-ccd", label: "Kodak CCD", className: "filter-kodak-ccd" },
  { id: "fujifilm", label: "Fujifilm", className: "filter-fujifilm" },
  { id: "leica", label: "Leica", className: "filter-leica" },
  { id: "digicam", label: "Digicam", className: "filter-digicam" },
];

export function isVintageFilter(id: string): id is VintageFilterId {
  return id in VINTAGE_PRESETS;
}

/**
 * Formats the local date in classic 90s/Y2K digicam style: `'YY MM DD` (e.g. `'26 12 09`).
 */
export function formatRetroDateStamp(date: Date = new Date()): string {
  const yy = String(date.getFullYear()).slice(-2);
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `'${yy} ${mm} ${dd}`;
}

export function resolveLightStreakPosition(
  position: LightStreakPosition,
  autoIndex: number
): ResolvedLightStreakPosition | null {
  if (position === "off") return null;
  if (position === "auto") {
    return AUTO_STREAK_CYCLE[
      ((autoIndex % AUTO_STREAK_CYCLE.length) + AUTO_STREAK_CYCLE.length) %
        AUTO_STREAK_CYCLE.length
    ];
  }
  return position;
}

const BURN_STOPS_CSS =
  "rgba(255, 252, 230, 0.95) 0%, rgba(255, 252, 230, 0.95) 12%, rgba(255, 118, 22, 0.84) 28%, rgba(218, 32, 42, 0.50) 48%, rgba(185, 25, 50, 0.16) 72%, transparent 100%";

const STREAK_STOPS_CSS =
  "rgba(255, 240, 200, 0.85) 0%, rgba(255, 118, 22, 0.72) 18%, rgba(218, 32, 42, 0.42) 42%, transparent 68%";

type StreakGeometry = {
  cx: number;
  cy: number;
  radiusScale: number;
  angleDeg: number;
};

const STREAK_GEOMETRY: Record<ResolvedLightStreakPosition, StreakGeometry> = {
  "top-right": { cx: 0.96, cy: 0.08, radiusScale: 0.68, angleDeg: 225 },
  "top-left": { cx: 0.04, cy: 0.08, radiusScale: 0.68, angleDeg: 135 },
  "bottom-left": { cx: 0.04, cy: 0.92, radiusScale: 0.68, angleDeg: 45 },
  "bottom-right": { cx: 0.96, cy: 0.92, radiusScale: 0.68, angleDeg: 315 },
  top: { cx: 0.5, cy: 0.0, radiusScale: 0.72, angleDeg: 180 },
  bottom: { cx: 0.5, cy: 1.0, radiusScale: 0.72, angleDeg: 0 },
};

export function getLightStreakLayersCss(
  pos: ResolvedLightStreakPosition
): { radialCss: string; streakCss: string } {
  const g = STREAK_GEOMETRY[pos];
  const xPct = Math.round(g.cx * 100);
  const yPct = Math.round(g.cy * 100);
  return {
    radialCss: `radial-gradient(circle at ${xPct}% ${yPct}%, ${BURN_STOPS_CSS})`,
    streakCss: `linear-gradient(${g.angleDeg}deg, ${STREAK_STOPS_CSS})`,
  };
}

export function drawLightStreak(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  pos: ResolvedLightStreakPosition,
  intensity: number = 70
) {
  const g = STREAK_GEOMETRY[pos];
  const alpha = Math.max(0.1, Math.min(1, intensity / 100));

  // 1. High-contrast radial corner/edge 35mm film burn
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = alpha;
  const cx = width * g.cx;
  const cy = height * g.cy;
  const radius = Math.max(width, height) * g.radiusScale;
  const radialGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
  radialGrad.addColorStop(0, "rgba(255, 252, 230, 0.95)");
  radialGrad.addColorStop(0.12, "rgba(255, 252, 230, 0.95)");
  radialGrad.addColorStop(0.28, "rgba(255, 118, 22, 0.84)");
  radialGrad.addColorStop(0.48, "rgba(218, 32, 42, 0.50)");
  radialGrad.addColorStop(0.72, "rgba(185, 25, 50, 0.16)");
  radialGrad.addColorStop(1, "rgba(185, 25, 50, 0)");
  ctx.fillStyle = radialGrad;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();

  // 2. Secondary elongated diagonal/edge streak at 0.38 * alpha via screen
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = 0.38 * alpha;
  const angleRad = ((g.angleDeg - 90) * Math.PI) / 180;
  const dx = Math.cos(angleRad);
  const dy = Math.sin(angleRad);
  const len = Math.abs(width * dx) + Math.abs(height * dy);
  const midX = width / 2;
  const midY = height / 2;
  const linearGrad = ctx.createLinearGradient(
    midX - (dx * len) / 2,
    midY - (dy * len) / 2,
    midX + (dx * len) / 2,
    midY + (dy * len) / 2
  );
  linearGrad.addColorStop(0, "rgba(255, 240, 200, 0.85)");
  linearGrad.addColorStop(0.18, "rgba(255, 118, 22, 0.72)");
  linearGrad.addColorStop(0.42, "rgba(218, 32, 42, 0.42)");
  linearGrad.addColorStop(0.68, "rgba(218, 32, 42, 0)");
  ctx.fillStyle = linearGrad;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}

function drawDigicamFlashHotspot(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
) {
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const cx = width * 0.5;
  const cy = height * 0.48;
  const radius = Math.hypot(cx, cy) * 0.72;
  const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
  grad.addColorStop(0, "rgba(255, 255, 255, 0.16)");
  grad.addColorStop(0.52, "rgba(255, 255, 255, 0.05)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}

/**
 * Generates a cached 256x256 tileable film grain canvas once so capture stays instantaneous.
 */
export function createNoiseTileCanvas(): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const tile = document.createElement("canvas");
  tile.width = size;
  tile.height = size;
  const tCtx = tile.getContext("2d");
  if (!tCtx) return null;

  const imgData = tCtx.createImageData(size, size);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const v = Math.max(0, Math.min(255, Math.round(128 + (Math.random() - 0.5) * 145)));
    data[i] = v;
    data[i + 1] = v;
    data[i + 2] = v;
    data[i + 3] = 255;
  }
  tCtx.putImageData(imgData, 0, 0);
  return tile;
}

/**
 * Generates a cached 256x256 sparse off-white vintage film dust speck canvas for Konica.
 */
export function createDustTileCanvas(): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const size = 256;
  const tile = document.createElement("canvas");
  tile.width = size;
  tile.height = size;
  const dCtx = tile.getContext("2d");
  if (!dCtx) return null;

  dCtx.clearRect(0, 0, size, size);
  const speckCount = 26;
  for (let i = 0; i < speckCount; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const speckSize = Math.random() < 0.7 ? 1 : 2;
    const alpha = 0.55 + Math.random() * 0.45;
    dCtx.fillStyle = `rgba(246, 240, 230, ${alpha.toFixed(2)})`;
    dCtx.fillRect(x, y, speckSize, speckSize);
  }
  return tile;
}

export function drawRetroDateStamp(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  dateText: string = formatRetroDateStamp()
) {
  ctx.save();
  const padX = Math.round(width * 0.045);
  const padY = Math.round(height * 0.045);
  const fontSize = Math.max(18, Math.round(Math.min(width, height) * 0.042));

  ctx.font = `700 ${fontSize}px "DM Mono", "Courier New", monospace`;
  ctx.textAlign = "right";
  ctx.textBaseline = "bottom";
  ctx.fillStyle = "#ff6a1a";
  ctx.shadowColor = "rgba(255, 90, 20, 0.85)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;

  ctx.fillText(dateText, width - padX, height - padY);
  ctx.restore();
}

/**
 * Applies post-restore layers for a Vintage Cam preset in exact order:
 * 2. Optical bloom layer (4s or konica) using 'screen'
 * 3. 'lighten' shadow-lift layer (4s, konica, kodak-ccd, fujifilm)
 * 4. soft-light / overlay / multiply / screen color washes
 * 5. Global 35mm light streak ('screen') or digicam flash hotspot ('screen')
 * 6. Lens vignette (kodak-ccd, leica, digicam) using 'multiply'
 * 7. Pre-cached tileable grain pattern + konica dust speck tile
 * 8. 'YY MM DD orange LED date stamp if enabled
 */
export function applyVintageCanvasPostEffects(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  preset: VintagePreset,
  options: {
    resolvedStreak: ResolvedLightStreakPosition | null;
    streakIntensity: number;
    noiseTile: HTMLCanvasElement | null;
    dustTile: HTMLCanvasElement | null;
    dateStampEnabled: boolean;
  }
) {
  const { width, height } = canvas;

  // 2. Optical bloom layer (4s or konica) using 'screen'
  if (preset.highlightBloom) {
    const bloomCanvas = document.createElement("canvas");
    bloomCanvas.width = width;
    bloomCanvas.height = height;
    const bCtx = bloomCanvas.getContext("2d");
    if (bCtx) {
      bCtx.filter = preset.highlightBloom.cssFilter;
      bCtx.drawImage(canvas, 0, 0, width, height);

      ctx.save();
      ctx.globalAlpha = preset.highlightBloom.opacity;
      ctx.globalCompositeOperation = "screen";
      // Bypass any monkey-patched drawImage (used for back-camera mirroring)
      const origDraw = (
        ctx as unknown as {
          __origDrawImage?: (
            image: CanvasImageSource,
            dx: number,
            dy: number,
            dw: number,
            dh: number
          ) => void;
        }
      ).__origDrawImage;
      if (origDraw) {
        origDraw.call(ctx, bloomCanvas, 0, 0, width, height);
      } else {
        ctx.drawImage(bloomCanvas, 0, 0, width, height);
      }
      ctx.restore();
    }
  }

  // 3. 'lighten' shadow-lift layer (4s, konica, kodak-ccd, fujifilm)
  for (const liftColor of preset.shadowLifts) {
    ctx.save();
    ctx.globalCompositeOperation = "lighten";
    ctx.fillStyle = liftColor;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  // 4. soft-light / overlay / multiply / screen color washes
  for (const wash of preset.washes) {
    ctx.save();
    ctx.globalCompositeOperation = wash.blendMode;
    ctx.fillStyle = wash.color;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  // 5. Global 35mm light streak ('screen') and/or digicam flash hotspot ('screen')
  if (options.resolvedStreak) {
    drawLightStreak(
      ctx,
      width,
      height,
      options.resolvedStreak,
      options.streakIntensity
    );
  }
  if (preset.flashHotspotCss) {
    drawDigicamFlashHotspot(ctx, width, height);
  }

  // 6. Lens vignette (kodak-ccd, leica, digicam) using 'multiply'
  if (preset.vignette) {
    ctx.save();
    ctx.globalCompositeOperation = preset.vignette.blendMode;
    const cx = width / 2;
    const cy = height / 2;
    const outerRadius = Math.hypot(cx, cy);
    const innerRadius = outerRadius * preset.vignette.innerStop;
    const grad = ctx.createRadialGradient(cx, cy, innerRadius, cx, cy, outerRadius);
    grad.addColorStop(0, preset.vignette.innerColor);
    grad.addColorStop(1, preset.vignette.outerColor);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  // 7. Pre-cached tileable grain pattern + konica dust speck tile
  if (options.noiseTile && preset.grainOpacity > 0) {
    const pattern = ctx.createPattern(options.noiseTile, "repeat");
    if (pattern) {
      ctx.save();
      ctx.globalAlpha = preset.grainOpacity;
      ctx.globalCompositeOperation = preset.grainBlendMode;
      ctx.fillStyle = pattern;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }
  }

  if (options.dustTile && preset.dustOpacity && preset.dustOpacity > 0) {
    const dustPattern = ctx.createPattern(options.dustTile, "repeat");
    if (dustPattern) {
      ctx.save();
      ctx.globalAlpha = preset.dustOpacity;
      ctx.globalCompositeOperation = "screen";
      ctx.fillStyle = dustPattern;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }
  }

  // 8. 'YY MM DD orange LED date stamp if enabled
  if (options.dateStampEnabled) {
    drawRetroDateStamp(ctx, width, height);
  }
}

let cachedNoiseTile: HTMLCanvasElement | null = null;
let cachedDustTile: HTMLCanvasElement | null = null;

export function getCachedNoiseTile(): HTMLCanvasElement | null {
  if (!cachedNoiseTile) {
    cachedNoiseTile = createNoiseTileCanvas();
  }
  return cachedNoiseTile;
}

export function getCachedDustTile(): HTMLCanvasElement | null {
  if (!cachedDustTile) {
    cachedDustTile = createDustTileCanvas();
  }
  return cachedDustTile;
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Shared <canvas> compositing helper that renders a clean rawPhotoUrl with the
 * exact same optical grade, bloom, shadow lift, washes, light streak, vignette,
 * grain, and dust specks as the live camera viewfinder.
 */
export async function renderFilteredPhoto(
  rawPhotoUrl: string,
  options: {
    filter: Filter;
    streakPosition: LightStreakPosition;
    streakIntensity: number;
    frameIndex: number;
    noiseTile?: HTMLCanvasElement | null;
    dustTile?: HTMLCanvasElement | null;
  }
): Promise<string> {
  const img = await loadImageElement(rawPhotoUrl);
  const width = img.naturalWidth || img.width || 1280;
  const height = img.naturalHeight || img.height || 960;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return rawPhotoUrl;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // 1. Draw base image with preset CSS filter
  ctx.save();
  ctx.filter = getFilterStyle(options.filter);
  ctx.drawImage(img, 0, 0, width, height);
  ctx.restore();

  const resolvedStreak = resolveLightStreakPosition(
    options.streakPosition,
    options.frameIndex
  );

  // 2-7. Apply Vintage Cam optical recipe and/or global 35mm light streak
  if (isVintageFilter(options.filter)) {
    applyVintageCanvasPostEffects(ctx, canvas, VINTAGE_PRESETS[options.filter], {
      resolvedStreak,
      streakIntensity: options.streakIntensity,
      noiseTile: options.noiseTile ?? getCachedNoiseTile(),
      dustTile: options.dustTile ?? getCachedDustTile(),
      dateStampEnabled: false,
    });
  } else if (resolvedStreak) {
    drawLightStreak(ctx, width, height, resolvedStreak, options.streakIntensity);
  }

  return canvas.toDataURL("image/jpeg", 0.96);
}
