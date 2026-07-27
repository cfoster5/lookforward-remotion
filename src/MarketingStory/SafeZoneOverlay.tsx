import React from "react";
import { AbsoluteFill } from "remotion";
import {
  SAFE_HEIGHT,
  SAFE_WIDTH,
  SAFE_ZONE_BOTTOM,
  SAFE_ZONE_SIDE,
  SAFE_ZONE_TOP,
} from "./theme";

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

// Visual guide for Instagram Story safe zones. Rendered in its own Sequence so
// it appears as a dedicated timeline track that can be toggled off before the
// final render.
export const SafeZoneOverlay: React.FC = () => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Top no-go zone */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: SAFE_ZONE_TOP,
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
          height: SAFE_ZONE_BOTTOM,
          background: NO_GO_FILL,
        }}
      />
      {/* Left side margin */}
      <div
        style={{
          position: "absolute",
          top: SAFE_ZONE_TOP,
          bottom: SAFE_ZONE_BOTTOM,
          left: 0,
          width: SAFE_ZONE_SIDE,
          background: NO_GO_FILL,
        }}
      />
      {/* Right side margin */}
      <div
        style={{
          position: "absolute",
          top: SAFE_ZONE_TOP,
          bottom: SAFE_ZONE_BOTTOM,
          right: 0,
          width: SAFE_ZONE_SIDE,
          background: NO_GO_FILL,
        }}
      />

      {/* Safe box outline */}
      <div
        style={{
          position: "absolute",
          top: SAFE_ZONE_TOP,
          left: SAFE_ZONE_SIDE,
          width: SAFE_WIDTH,
          height: SAFE_HEIGHT,
          border: `3px dashed ${SAFE_BORDER}`,
          boxSizing: "border-box",
        }}
      />

      {/* Labels */}
      <Label
        text={`Top no-go · ${SAFE_ZONE_TOP}px`}
        style={{ top: SAFE_ZONE_TOP - 40, left: SAFE_ZONE_SIDE + 8 }}
      />
      <Label
        text={`Bottom no-go · ${SAFE_ZONE_BOTTOM}px`}
        style={{ bottom: SAFE_ZONE_BOTTOM + 12, left: SAFE_ZONE_SIDE + 8 }}
      />
      <Label
        text={`Safe ${SAFE_WIDTH}×${SAFE_HEIGHT}`}
        style={{ top: SAFE_ZONE_TOP + 12, left: SAFE_ZONE_SIDE + 8 }}
      />
    </AbsoluteFill>
  );
};
