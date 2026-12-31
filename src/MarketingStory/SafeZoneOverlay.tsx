import React from "react";
import { AbsoluteFill } from "remotion";
import { DEFAULT_PLATFORM, SAFE_ZONES, type SafeZone } from "./theme";

const NO_GO_FILL = "rgba(255, 40, 90, 0.28)";
const SAFE_BORDER = "rgba(80, 220, 120, 0.9)";
const LABEL_COLOR = "rgba(255, 255, 255, 0.9)";

const Label: React.FC<{ text: string; style?: React.CSSProperties }> = ({
  text,
  style,
}) => (
  <span
    style={{
      position: "absolute",
      color: LABEL_COLOR,
      fontSize: 26,
      fontWeight: 700,
      letterSpacing: 1,
      textTransform: "uppercase",
      textShadow: "0 2px 8px rgba(0,0,0,0.6)",
      ...style,
    }}
  >
    {text}
  </span>
);

// Visual guide for platform safe zones. Rendered in its own Sequence so it
// appears as a dedicated timeline track that can be toggled off in Studio.
// MarketingStory leaves it out of renders.
export const SafeZoneOverlay: React.FC<{ safeZone?: SafeZone }> = ({
  safeZone = SAFE_ZONES[DEFAULT_PLATFORM],
}) => {
  const showRightLabel = safeZone.right !== safeZone.left;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Top no-go zone */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: safeZone.top,
          background: NO_GO_FILL,
        }}
      />
      {/* Bottom no-go zone */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: safeZone.bottom,
          background: NO_GO_FILL,
        }}
      />
      {/* Left side margin */}
      <div
        style={{
          position: "absolute",
          top: safeZone.top,
          bottom: safeZone.bottom,
          left: 0,
          width: safeZone.left,
          background: NO_GO_FILL,
        }}
      />
      {/* Right side margin */}
      <div
        style={{
          position: "absolute",
          top: safeZone.top,
          bottom: safeZone.bottom,
          right: 0,
          width: safeZone.right,
          background: NO_GO_FILL,
        }}
      />

      {/* Safe box outline */}
      <div
        style={{
          position: "absolute",
          top: safeZone.top,
          left: safeZone.left,
          width: safeZone.width,
          height: safeZone.height,
          border: `3px dashed ${SAFE_BORDER}`,
          boxSizing: "border-box",
        }}
      />

      {/* Labels */}
      <Label
        text={`Top no-go · ${safeZone.top}px`}
        style={{ top: safeZone.top - 40, left: safeZone.left + 8 }}
      />
      <Label
        text={`Bottom no-go · ${safeZone.bottom}px`}
        style={{ bottom: safeZone.bottom + 12, left: safeZone.left + 8 }}
      />
      <Label
        text={`${safeZone.label} · Safe ${safeZone.width}×${safeZone.height}`}
        style={{ top: safeZone.top + 12, left: safeZone.left + 8 }}
      />
      {showRightLabel ? (
        <Label
          text={`Right no-go · ${safeZone.right}px`}
          style={{
            top: safeZone.top + safeZone.height / 2,
            right: safeZone.right / 2 - 16,
            writingMode: "vertical-rl",
            transform: "translateY(-50%)",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
