import React from "react";
import { interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  mouth: number;
  scene: "hook" | "screen" | "process" | "end";
  width?: number;
  style?: React.CSSProperties;
};

/** Blink helper: closes eyes briefly every ~3.5 seconds */
const blinkAt = (frame: number) => {
  const p = (frame + 30) % 105;
  return p < 5 ? 1 - Math.abs(p - 2.5) / 2.5 : 0;
};

export const ProgrammerCharacter: React.FC<Props> = ({ mouth, scene, width = 320, style }) => {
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
  const blink = blinkAt(frame);

  // Pose selection based on current scene
  let poseSrc = staticFile("avatars/programmer/pose1.png");
  let isFlipped = false;
  if (scene === "screen") {
    poseSrc = staticFile("avatars/programmer/pose2.png");
    isFlipped = true;
  } else if (scene === "process") {
    poseSrc = staticFile("avatars/programmer/pose3.png");
  } else if (scene === "end") {
    poseSrc = staticFile("avatars/programmer/pose4.png");
  }

  // Smooth entrance transition from right
  const entranceX = interpolate(enterSpring, [0, 1], [50, 0]);
  const entranceOpacity = interpolate(enterSpring, [0, 0.4, 1], [0, 0.8, 1]);

  // Mouth openness (0 to 1)
  const open = Math.max(0, Math.min(1, mouth));
  const mouthWidth = 18 + open * 12;
  const mouthHeight = open * 14;

  // Mouth center relative to character (x: 50.5%, y: 42.2%)
  const mouthCenterX = isFlipped ? width * 0.495 : width * 0.505;
  const mouthCenterY = height * 0.422;

  // Eye centers relative to character for blinking
  const eyeLeftX = isFlipped ? width * 0.61 : width * 0.39;
  const eyeRightX = isFlipped ? width * 0.39 : width * 0.61;
  const eyeCenterY = height * 0.375;
  const eyeRadius = 24;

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

      {/* Character Image */}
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

      {/* Dynamic Animated Mouth (opens & closes in sync with voice) */}
      {open > 0.12 ? (
        <div
          style={{
            position: "absolute",
            left: mouthCenterX - mouthWidth / 2,
            top: mouthCenterY - mouthHeight / 2,
            width: mouthWidth,
            height: mouthHeight,
            borderRadius: "50%",
            background: "#2C1710",
            border: "1.5px solid #2C1710",
            zIndex: 3,
            overflow: "hidden",
          }}
        >
          {/* Tongue highlight */}
          {open > 0.4 ? (
            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: "50%",
                transform: "translateX(-50%)",
                width: mouthWidth * 0.75,
                height: mouthHeight * 0.45,
                borderRadius: "50% 50% 0 0",
                background: "#FF7B88",
              }}
            />
          ) : null}
        </div>
      ) : null}

      {/* Dynamic Blinking Eyelids */}
      {blink > 0.3 ? (
        <>
          {/* Left Eye Blink Line */}
          <div
            style={{
              position: "absolute",
              left: eyeLeftX - eyeRadius / 2,
              top: eyeCenterY,
              width: eyeRadius,
              height: 4,
              borderRadius: 3,
              background: "#2C1710",
              zIndex: 3,
            }}
          />
          {/* Right Eye Blink Line */}
          <div
            style={{
              position: "absolute",
              left: eyeRightX - eyeRadius / 2,
              top: eyeCenterY,
              width: eyeRadius,
              height: 4,
              borderRadius: 3,
              background: "#2C1710",
              zIndex: 3,
            }}
          />
        </>
      ) : null}

      {/* Scene 4: Thumbs Up Floating Badge */}
      {scene === "end" ? (
        <div
          style={{
            position: "absolute",
            bottom: height * 0.28,
            right: width * 0.02,
            background: "#00E676",
            color: "#FFFFFF",
            fontSize: 26,
            width: 48,
            height: 48,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 6px 16px rgba(0, 230, 118, 0.4)",
            border: "3px solid #FFFFFF",
            zIndex: 4,
            transform: `scale(${1 + Math.sin(frame / 6) * 0.08})`,
          }}
        >
          👍
        </div>
      ) : null}
    </div>
  );
};
