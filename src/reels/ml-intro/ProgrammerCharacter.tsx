import React from "react";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  mouth: number;
  scene: "hook" | "screen" | "process" | "end";
  width?: number;
  style?: React.CSSProperties;
};

export const ProgrammerCharacter: React.FC<Props> = ({ mouth, scene, width = 300, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Natural aspect ratio from char_base.png (536 x 982)
  const height = Math.round(width * (982 / 536));

  // Entrance spring on scene 1
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.9 },
  });

  // Breathing / floating idle motion
  const bob = Math.sin(frame / 12) * 4;
  const audioBounce = 1 + Math.min(0.02, mouth * 0.015);

  // Clean anime mouth switching: opens when speech audio is active
  const isSpeaking = mouth > 0.16;

  // Pose selection based on current scene and speaking state
  const poseSuffix = isSpeaking ? "_open.png" : ".png";
  let poseNum = "1";
  if (scene === "screen") poseNum = "2";
  else if (scene === "process") poseNum = "3";
  else if (scene === "end") poseNum = "4";

  const poseSrc = staticFile(`avatars/programmer/pose${poseNum}${poseSuffix}`);

  // Smooth entrance transition from right
  const entranceX = interpolate(enterSpring, [0, 1], [50, 0]);
  const entranceOpacity = interpolate(enterSpring, [0, 0.4, 1], [0, 0.8, 1]);

  return (
    <div
      data-el="avatar"
      data-kind="avatar"
      style={{
        width,
        height,
        position: "relative",
        opacity: entranceOpacity,
        transform: `translate(${entranceX}px, ${bob}px) scale(${audioBounce})`,
        transformOrigin: "bottom center",
        pointerEvents: "none",
        ...style,
      }}
    >
      {/* Soft ground shadow */}
      <div
        style={{
          position: "absolute",
          bottom: 2,
          left: "50%",
          transform: "translateX(-50%)",
          width: width * 0.72,
          height: 16,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(15, 23, 42, 0.22) 0%, transparent 75%)",
          filter: "blur(6px)",
          zIndex: 1,
        }}
      />

      {/* Character Image (Seamlessly swaps between closed-mouth and open-mouth sprites) */}
      <img
        src={poseSrc}
        alt="Programmer Character"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          position: "relative",
          zIndex: 2,
          filter: "drop-shadow(0 14px 28px rgba(15, 23, 42, 0.12))",
        }}
      />
    </div>
  );
};
