import React from "react";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  mouth: number;
  scene: "hook" | "screen" | "process" | "end";
  size?: number;
  style?: React.CSSProperties;
};

export const ProgrammerCharacter: React.FC<Props> = ({ mouth, scene, size = 390, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring on scene 1
  const enterSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.9 },
  });

  // Breathing / floating idle motion (gentle, within 4px)
  const bob = Math.sin(frame / 12) * 5;
  const audioBounce = 1 + Math.min(0.03, mouth * 0.02);

  // Pose selection based on current scene
  let poseSrc = staticFile("avatars/programmer/pose1.png");
  if (scene === "screen") {
    poseSrc = staticFile("avatars/programmer/pose2.png");
  } else if (scene === "process") {
    poseSrc = staticFile("avatars/programmer/pose3.png");
  } else if (scene === "end") {
    poseSrc = staticFile("avatars/programmer/pose4.png");
  }

  // Smooth entrance transition from right
  const entranceX = interpolate(enterSpring, [0, 1], [60, 0]);
  const entranceOpacity = interpolate(enterSpring, [0, 0.4, 1], [0, 0.8, 1]);

  return (
    <div
      data-el="avatar"
      data-kind="avatar"
      style={{
        width: size,
        height: size,
        position: "relative",
        opacity: entranceOpacity,
        transform: `translate(${entranceX}px, ${bob}px) scale(${audioBounce})`,
        transformOrigin: "bottom center",
        pointerEvents: "none",
        ...style,
      }}
    >
      {/* Neon green ambient glow behind character */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          width: size * 0.75,
          height: size * 0.75,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 255, 136, 0.18) 0%, rgba(0, 102, 255, 0.06) 55%, transparent 75%)",
          filter: "blur(28px)",
          zIndex: 0,
        }}
      />

      {/* Ground soft shadow */}
      <div
        style={{
          position: "absolute",
          bottom: 6,
          left: "50%",
          transform: "translateX(-50%)",
          width: size * 0.65,
          height: 18,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(15, 23, 42, 0.22) 0%, transparent 75%)",
          filter: "blur(6px)",
          zIndex: 1,
        }}
      />

      {/* 3D Character Image */}
      <img
        src={poseSrc}
        alt="3D Programmer Character"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          position: "relative",
          zIndex: 2,
          filter: "drop-shadow(0 12px 24px rgba(15, 23, 42, 0.12)) drop-shadow(0 2px 4px rgba(0, 255, 136, 0.2))",
        }}
      />

      {/* Headphones neon pulse indicator */}
      <div
        style={{
          position: "absolute",
          top: "14%",
          right: scene === "end" ? "24%" : "18%",
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: "#00FF88",
          boxShadow: `0 0 ${12 + Math.sin(frame / 6) * 6}px #00FF88`,
          opacity: 0.9,
          zIndex: 3,
        }}
      />
    </div>
  );
};
