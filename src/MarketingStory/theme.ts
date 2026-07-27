// Shared design tokens for Instagram Story marketing videos.
//
// Instagram Stories canvas: 1080x1920.
// 2025 safe zones: keep meaningful content out of the top and bottom 250px
// "no-go" zones, and ~64px in from each side (avoids the profile row, caption,
// and the right-hand action buttons). Everything visible must live inside the
// resulting safe box.

export const CANVAS_WIDTH = 1080;
export const CANVAS_HEIGHT = 1920;

// Vertical no-go zones (top and bottom).
export const SAFE_ZONE_TOP = 250;
export const SAFE_ZONE_BOTTOM = 250;

// Horizontal margins.
export const SAFE_ZONE_SIDE = 64;

// Usable safe area.
export const SAFE_HEIGHT = CANVAS_HEIGHT - SAFE_ZONE_TOP - SAFE_ZONE_BOTTOM; // 1420
export const SAFE_WIDTH = CANVAS_WIDTH - SAFE_ZONE_SIDE * 2; // 952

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
