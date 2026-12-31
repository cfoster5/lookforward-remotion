import React from "react";
import {
  AbsoluteFill,
  Easing,
  Freeze,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useRemotionEnvironment,
  useVideoConfig,
} from "remotion";
import { SafeZoneOverlay } from "./SafeZoneOverlay";
import {
  BACKGROUND_GRADIENT,
  DEFAULT_PLATFORM,
  FINE_PRINT_STYLE,
  HEADLINE_STYLE,
  RECORDING_RADIUS,
  RECORDING_SHADOW,
  SAFE_ZONES,
  type Platform,
  type SafeZone,
} from "./theme";

// A scene showing the app icon centered, with optional copy above/below.
export type IconSceneConfig = {
  type: "icon";
  // Copy shown above the icon. Empty string hides it.
  caption: string;
  // Optional call-to-action shown below the icon.
  cta?: string;
  // Start 50% darkened and brighten into the next scene (intro transition).
  dimIntro?: boolean;
  // How long the scene runs.
  durationInFrames: number;
};

// A scene: a headline over a segment of the recording.
export type RecordingSceneConfig = {
  type: "recording";
  // Optional headline shown above the recording. Empty string hides it.
  headline: string;
  // Recording to play, relative to public/. Falls back to the shared default.
  recordingSrc?: string;
  // Aspect ratio (width / height) of recordingSrc. Falls back to the shared default.
  recordingAspect?: number;
  // Frames to skip from the start of the recording (comp fps == source fps).
  trimBefore: number;
  // Optional source frame to stop playback at. If the scene runs longer than
  // (trimAfter - trimBefore), the recording holds this last frame.
  trimAfter?: number;
  // Optional fine print shown below the recording.
  finePrint?: string;
  // Skip the fade/rise entrance — hard cut in from the previous scene.
  noEntrance?: boolean;
  // How long the scene runs (clip-driven).
  durationInFrames: number;
};

// A copy-only scene: a headline centered on the gradient.
export type CopySceneConfig = {
  type: "copy";
  // Headline centered on the gradient.
  headline: string;
  // Skip the fade/rise entrance — hard cut in from the previous scene.
  noEntrance?: boolean;
  // How long the scene runs.
  durationInFrames: number;
};

export type SceneConfig =
  | IconSceneConfig
  | RecordingSceneConfig
  | CopySceneConfig;

export type MarketingStoryProps = {
  // Target social platform controlling the safe-zone margins and guide overlay.
  platform?: Platform;
  // Path to the app icon, relative to public/.
  iconSrc: string;
  // Path to the iPhone simulator recording, relative to public/.
  recordingSrc: string;
  // Aspect ratio (width / height) of the recording. Defaults to iPhone Pro.
  recordingAspect: number;
  // Scenes played back-to-back.
  scenes: SceneConfig[];
};

// Vertical gap between the headline block and the recording.
const STACK_GAP = 56;

// Recordings render 7.5% larger than their safe-fit size, scaled from the
// center. The extra height goes into the headline gap (or the top no-go zone when
// there is no headline) and, unless space is reserved for fine print, the bottom
// no-go zone.
const RECORDING_SCALE = 1.075;

// Gap between the recording and its fine print.
const FINE_PRINT_GAP = 24;

// Space to leave under the recording so that, after scaling, its fine print
// still ends inside the safe zone. Covers the most the recording can bleed
// downward plus the scaled gap and one line of fine print; longer fine print
// that wraps needs more room.
const getFinePrintReserve = (safeZone: SafeZone) =>
  Math.ceil(
    (safeZone.height * (RECORDING_SCALE - 1)) / 2 +
      (FINE_PRINT_GAP +
        FINE_PRINT_STYLE.fontSize * FINE_PRINT_STYLE.lineHeight) *
        RECORDING_SCALE,
  );

const Scene: React.FC<{
  headline: string;
  recordingSrc: string;
  recordingAspect: number;
  trimBefore: number;
  trimAfter?: number;
  finePrint?: string;
  noEntrance?: boolean;
  safeZone: SafeZone;
}> = ({
  headline,
  recordingSrc,
  recordingAspect,
  trimBefore,
  trimAfter,
  finePrint,
  noEntrance,
  safeZone,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hasHeadline = headline.trim().length > 0;
  const hasFinePrint = (finePrint ?? "").trim().length > 0;
  const gap = hasHeadline ? STACK_GAP : 0;
  const finePrintReserve =
    hasFinePrint && safeZone.finePrintInside
      ? getFinePrintReserve(safeZone)
      : 0;

  // Entrance: gentle rise + fade over the first ~0.6s of the scene. Kept inline
  // in the style props (with individual `translate`) so the motion stays
  // editable in Remotion Studio.
  const entranceEnd = Math.round(fps * 0.6);
  const enterRange = [0, entranceEnd];
  const enterEasing = {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  } as const;
  const opacity = noEntrance
    ? 1
    : interpolate(frame, enterRange, [0, 1], enterEasing);
  const translateY = noEntrance
    ? 0
    : interpolate(frame, enterRange, [40, 0], enterEasing);

  return (
    <AbsoluteFill style={{ background: BACKGROUND_GRADIENT }}>
      <div
        style={{
          position: "absolute",
          top: safeZone.top,
          bottom: safeZone.bottom,
          left: safeZone.centeredSide,
          right: safeZone.centeredSide,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap,
        }}
      >
        {hasHeadline ? (
          <div
            style={{
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity,
              translate: `0px ${translateY}px`,
            }}
          >
            <h1
              style={{
                margin: 0,
                textAlign: "center",
                textWrap: "balance",
                whiteSpace: "pre-line",
                ...HEADLINE_STYLE,
              }}
            >
              {headline}
            </h1>
          </div>
        ) : null}

        <div
          style={{
            position: "relative",
            flexGrow: 1,
            minHeight: 0,
            marginBottom: finePrintReserve,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            // Recording + fine print scale together from the center, so the
            // fine print stays directly beneath the recording (see
            // RECORDING_SCALE for where the growth goes).
            scale: `${RECORDING_SCALE}`,
            transformOrigin: "center",
            opacity,
            translate: `0px ${translateY}px`,
          }}
        >
          <div
            style={{
              aspectRatio: recordingAspect,
              flexGrow: 1,
              flexShrink: 1,
              minHeight: 0,
              maxWidth: safeZone.centeredWidth,
              borderRadius: RECORDING_RADIUS,
              overflow: "hidden",
              boxShadow: RECORDING_SHADOW,
            }}
          >
            {trimAfter != null && frame >= trimAfter - trimBefore ? (
              // Content ended — hold (freeze) the last played frame.
              <Freeze frame={trimAfter - 1}>
                <OffthreadVideo
                  src={staticFile(recordingSrc)}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </Freeze>
            ) : (
              <OffthreadVideo
                src={staticFile(recordingSrc)}
                trimBefore={trimBefore}
                trimAfter={trimAfter}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            )}
          </div>
          {/* Hung just below the recording (out of flow) so it doesn't shrink
              the recording — keeps its size identical to fine-print-less scenes,
              unless the platform needs it inside (see finePrintReserve). */}
          {hasFinePrint ? (
            <p
              style={{
                position: "absolute",
                top: "100%",
                left: 0,
                right: 0,
                marginTop: FINE_PRINT_GAP,
                textAlign: "center",
                ...FINE_PRINT_STYLE,
              }}
            >
              {finePrint}
            </p>
          ) : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// App-icon size and iOS "squircle" corner radius (~22.37% of the size).
const ICON_SIZE = 400;
const ICON_RADIUS = Math.round(ICON_SIZE * 0.2237);

const IconScene: React.FC<{
  iconSrc: string;
  caption: string;
  cta?: string;
  dimIntro?: boolean;
  safeZone: SafeZone;
}> = ({ iconSrc, caption, cta, dimIntro, safeZone }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const hasCaption = caption.trim().length > 0;
  const hasCta = (cta ?? "").trim().length > 0;

  const entranceEnd = Math.round(fps * 0.6);
  const enterRange = [0, entranceEnd];
  const enterEasing = {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  } as const;
  const opacity = interpolate(frame, enterRange, [0, 1], enterEasing);
  const riseY = interpolate(frame, enterRange, [24, 0], enterEasing);

  // Intro scenes start 50% darkened, then brighten back to the full gradient
  // over the last ~1s so the cut into the next scene isn't jarring.
  const brighten = Math.round(fps * 1);
  const darkness = dimIntro
    ? interpolate(
        frame,
        [durationInFrames - brighten, durationInFrames],
        [0.5, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.ease),
        },
      )
    : 0;

  return (
    <AbsoluteFill
      style={{
        background: BACKGROUND_GRADIENT,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Darkening overlay, animated to transparent before the scene ends. */}
      {dimIntro ? (
        <AbsoluteFill style={{ backgroundColor: `rgba(0,0,0,${darkness})` }} />
      ) : null}
      <div
        style={{
          position: "absolute",
          top: safeZone.top,
          bottom: safeZone.bottom,
          left: safeZone.centeredSide,
          right: safeZone.centeredSide,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 64,
        }}
      >
        {hasCaption ? (
          <h2
            style={{
              margin: 0,
              maxWidth: safeZone.centeredWidth,
              textAlign: "center",
              textWrap: "balance",
              whiteSpace: "pre-line",
              ...HEADLINE_STYLE,
              opacity,
              translate: `0px ${riseY}px`,
            }}
          >
            {caption}
          </h2>
        ) : null}
        <Img
          src={staticFile(iconSrc)}
          style={{
            width: ICON_SIZE,
            height: ICON_SIZE,
            borderRadius: ICON_RADIUS,
            boxShadow: RECORDING_SHADOW,
            opacity,
            scale: `${interpolate(frame, enterRange, [0.85, 1], enterEasing)}`,
          }}
        />
        {hasCta ? (
          <h2
            style={{
              margin: 0,
              maxWidth: safeZone.centeredWidth,
              textAlign: "center",
              textWrap: "balance",
              whiteSpace: "pre-line",
              ...HEADLINE_STYLE,
              opacity,
              translate: `0px ${riseY}px`,
            }}
          >
            {cta}
          </h2>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

const CopyScene: React.FC<{
  headline: string;
  noEntrance?: boolean;
  safeZone: SafeZone;
}> = ({ headline, noEntrance, safeZone }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const entranceEnd = Math.round(fps * 0.6);
  const enterRange = [0, entranceEnd];
  const enterEasing = {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  } as const;

  const opacity = noEntrance
    ? 1
    : interpolate(frame, enterRange, [0, 1], enterEasing);
  const translateY = noEntrance
    ? 0
    : interpolate(frame, enterRange, [40, 0], enterEasing);

  return (
    <AbsoluteFill
      style={{
        background: BACKGROUND_GRADIENT,
        alignItems: "center",
        justifyContent: "center",
        padding: `${safeZone.top}px ${safeZone.centeredSide}px ${safeZone.bottom}px`,
      }}
    >
      <h1
        style={{
          margin: 0,
          maxWidth: safeZone.centeredWidth,
          textAlign: "center",
          textWrap: "balance",
          whiteSpace: "pre-line",
          ...HEADLINE_STYLE,
          opacity,
          translate: `0px ${translateY}px`,
        }}
      >
        {headline}
      </h1>
    </AbsoluteFill>
  );
};

export const MarketingStory: React.FC<MarketingStoryProps> = ({
  platform = DEFAULT_PLATFORM,
  iconSrc,
  recordingSrc,
  recordingAspect,
  scenes,
}) => {
  const { isStudio, isRendering } = useRemotionEnvironment();
  const safeZone = SAFE_ZONES[platform];

  // Lay scenes out back-to-back on the timeline.
  let start = 0;
  const placed = scenes.map((scene) => {
    const from = start;
    start += scene.durationInFrames;
    return { scene, from };
  });

  return (
    <AbsoluteFill>
      {placed.map(({ scene, from }, index) => (
        <Sequence
          key={index}
          from={from}
          durationInFrames={scene.durationInFrames}
          name={`Scene ${index + 1}`}
        >
          {scene.type === "icon" ? (
            <IconScene
              iconSrc={iconSrc}
              caption={scene.caption}
              cta={scene.cta}
              dimIntro={scene.dimIntro}
              safeZone={safeZone}
            />
          ) : scene.type === "copy" ? (
            <CopyScene
              headline={scene.headline}
              noEntrance={scene.noEntrance}
              safeZone={safeZone}
            />
          ) : (
            <Scene
              headline={scene.headline}
              recordingSrc={scene.recordingSrc ?? recordingSrc}
              recordingAspect={scene.recordingAspect ?? recordingAspect}
              trimBefore={scene.trimBefore}
              trimAfter={scene.trimAfter}
              finePrint={scene.finePrint}
              noEntrance={scene.noEntrance}
              safeZone={safeZone}
            />
          )}
        </Sequence>
      ))}
      {/* Safe-zone guide: shown as its own timeline track in Studio (toggle
          its eye to hide), but never included in a render or a Player. */}
      {isStudio && !isRendering ? (
        <Sequence name="Safe zone guide">
          <SafeZoneOverlay safeZone={safeZone} />
        </Sequence>
      ) : null}
    </AbsoluteFill>
  );
};
