// Shared design tokens for vertical marketing videos (1080x1920).
//
// Platform safe zones (1080x1920 canvas):
// - Instagram Stories: keep meaningful content out of the top and bottom 250px
//   "no-go" zones, and ~64px in from each side (avoids the profile row, caption,
//   and edge clipping).
// - TikTok (organic): keep meaningful content out of the top 240px (status bar
//   and Following/For You header), bottom 420px (username, caption, audio
//   ticker, and bottom nav), left 60px (edge buffer), and right 165px (avatar,
//   like, comment, share, and audio buttons). TikTok only publishes safe zones
//   for ads, and only the top matches its in-feed ad template. The template
//   reserves more elsewhere: 660px at the bottom (which also allows for an ad
//   button and a four-line caption), 120px on each side, and 300px on the right
//   below y=840. Our right value covers just the button icons as drawn, with no
//   buffer for phones that crop the sides, so check text on a real device.

export const CANVAS_WIDTH = 1080;
export const CANVAS_HEIGHT = 1920;

export type Platform = "instagram" | "tiktok";

export type SafeZone = {
  label: string;
  top: number;
  bottom: number;
  left: number;
  right: number;
  width: number;
  height: number;
  // Symmetric horizontal inset used to keep centered layouts optically centered
  // on the canvas while clearing the wider of the left/right no-go zones.
  centeredSide: number;
  centeredWidth: number;
  // Keep fine print above the bottom no-go zone (shrinking the recording to make
  // room) instead of letting it hang into the zone.
  finePrintInside: boolean;
};

const createSafeZone = (
  label: string,
  margins: { top: number; bottom: number; left: number; right: number },
  { finePrintInside }: { finePrintInside: boolean },
): SafeZone => {
  const centeredSide = Math.max(margins.left, margins.right);
  return {
    label,
    ...margins,
    width: CANVAS_WIDTH - margins.left - margins.right,
    height: CANVAS_HEIGHT - margins.top - margins.bottom,
    centeredSide,
    centeredWidth: CANVAS_WIDTH - centeredSide * 2,
    finePrintInside,
  };
};

export const DEFAULT_PLATFORM: Platform = "instagram";

export const SAFE_ZONES: Record<Platform, SafeZone> = {
  instagram: createSafeZone(
    "Instagram Story",
    { top: 250, bottom: 250, left: 64, right: 64 },
    { finePrintInside: false },
  ),
  tiktok: createSafeZone(
    "TikTok",
    { top: 240, bottom: 420, left: 60, right: 165 },
    { finePrintInside: true },
  ),
};

// Brand gradient (same as trakt-rewind).
export const BACKGROUND_GRADIENT =
  "linear-gradient(to bottom, #4338CA 0%, #3B0764 75%)";

// iPhone 16 Pro screen-recording aspect ratio (1320 x 2868).
export const IPHONE_ASPECT = 1320 / 2868;

// Recording corner radius per DESIGN.md `rounded.lg` (18px) — the card-image
// treatment. 18px is the system's max non-pill radius.
export const RECORDING_RADIUS = 18;

// The single product-shadow from DESIGN.md — the only shadow in the system,
// reserved for product imagery resting on a surface (the recording qualifies).
export const RECORDING_SHADOW = "rgba(0, 0, 0, 0.22) 3px 5px 30px 0px";

// Fine print per DESIGN.md `fine-print` (SF Pro Text, weight 400, tight
// tracking). Scaled up for the 1080px canvas; muted light since it sits on the
// dark gradient (DESIGN.md `body-muted`).
export const FINE_PRINT_STYLE = {
  fontFamily: "SF Pro Text, system-ui, -apple-system, sans-serif",
  fontSize: 24,
  fontWeight: 400,
  lineHeight: 1,
  letterSpacing: "-0.24px",
  color: "#cccccc",
} as const;

// Headline typography per DESIGN.md `hero-display` (SF Pro Display, weight 600,
// tight leading, "Apple tight" negative tracking). Scaled up for the 1080px
// story canvas; letter-spacing kept proportional (~-0.005em). Text is white
// (`body-on-dark`) since it sits on the gradient. No text-shadow — DESIGN.md
// never shadows text.
export const HEADLINE_STYLE = {
  fontFamily: "SF Pro Display, system-ui, -apple-system, sans-serif",
  fontSize: 72,
  fontWeight: 600,
  lineHeight: 1.07,
  letterSpacing: "-0.36px",
  color: "#ffffff",
} as const;
