import "./index.css";
import { Composition } from "remotion";
import {
  MarketingStory,
  type MarketingStoryProps,
} from "./MarketingStory/MarketingStory";
import {
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  IPHONE_ASPECT,
  type Platform,
} from "./MarketingStory/theme";

const FPS = 30;

const createDefaultProps = (platform: Platform): MarketingStoryProps => ({
  platform,
  iconSrc: "icon.png",
  recordingSrc: "recording.mp4",
  recordingAspect: IPHONE_ASPECT,
  scenes: [
    {
      type: "icon",
      caption: "My app, LookForward,\nis about to get\nits biggest update yet.",
      dimIntro: true,
      durationInFrames: 150,
    },
    {
      type: "recording",
      headline: "Less digging.\nMore discovering.",
      trimBefore: 262,
      // Ends at the 14s mark, cutting the last 3s (14-17s) off the tail —
      // the scene originally ran 5s-17.03s, so 17s was already its end.
      durationInFrames: 271,
    },
    {
      type: "copy",
      // Break earlier on TikTok to keep the line clear of its right-hand buttons.
      headline:
        platform === "tiktok"
          ? "Organize your\nfavorites with lists."
          : "Organize your favorites\nwith lists.",
      durationInFrames: 120,
    },
    {
      // Scene 4, part A: plays up to the 32s mark (timeline frame 960), where
      // the next 2s (32-34s) are cut out.
      type: "recording",
      headline: "Everything\nin its place.",
      recordingSrc: "recording3.mp4",
      recordingAspect: 1206 / 2622,
      trimBefore: 30,
      finePrint: "Available with Pro",
      durationInFrames: 299,
    },
    {
      // Scene 5, part B of the "one list" recording: resumes where part A
      // would have been at the 34s mark (source frame 30 + 359), continuing to
      // the original 38s end point. No entrance fade — hard cut from scene 4.
      type: "recording",
      headline: "Everything\nin its place.",
      recordingSrc: "recording3.mp4",
      recordingAspect: 1206 / 2622,
      trimBefore: 389,
      // Play 120 frames (source 389→509) then hold that last frame for the
      // extra 15 frames (0.5s) of the scene.
      trimAfter: 509,
      finePrint: "Available with Pro",
      noEntrance: true,
      durationInFrames: 135,
    },
    {
      type: "copy",
      headline: "Stop searching for the same movie over and over as you watch.",
      durationInFrames: 150,
    },
    {
      type: "recording",
      headline: "Pick up\nwhere you left off.",
      recordingSrc: "recording2.mp4",
      trimBefore: 114,
      // Play 210 frames (source 114→324) then hold that last frame for the
      // extra 15 frames (0.5s) of the scene.
      trimAfter: 324,
      finePrint: "Available with Pro",
      durationInFrames: 225,
    },
    {
      type: "icon",
      caption: "LookForward",
      cta: "Get it today!",
      durationInFrames: 120,
    },
  ],
});

const defaultProps = createDefaultProps("instagram");
const tiktokDefaultProps = createDefaultProps("tiktok");

const sumSceneFrames = (props: MarketingStoryProps) =>
  props.scenes.reduce((total, scene) => total + scene.durationInFrames, 0);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MarketingStory"
        component={MarketingStory}
        durationInFrames={sumSceneFrames(defaultProps)}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        defaultProps={defaultProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(1, sumSceneFrames(props)),
        })}
      />
      <Composition
        id="MarketingStoryTikTok"
        component={MarketingStory}
        durationInFrames={sumSceneFrames(tiktokDefaultProps)}
        fps={FPS}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        defaultProps={tiktokDefaultProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(1, sumSceneFrames(props)),
        })}
      />
    </>
  );
};
