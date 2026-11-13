import React from "react";
import { useCurrentFrame } from "remotion";
import { type Brand } from "../../brand";
import { Karaoke, ReelFrame, SceneBlock, Sticker, Title, type ReelProps } from "../../components";
import { CAPTION_BOTTOM, SAFE, SAFE_BOX } from "../../layout";
import { timing } from "../../timing";
import { useMouth } from "../../avatars/useMouth";
import { ProgrammerCharacter } from "./ProgrammerCharacter";
import { FloatingScreen } from "./FloatingScreen";
import { ProcessDiagram } from "./ProcessDiagram";
import mouth from "../../../public/reels/ml-intro/mouth.json";
import words from "../../../public/reels/ml-intro/captions.words.json";

export const t = timing(words);
export const AUDIO = "reels/ml-intro/vo.wav";

export const mlBrand: Brand = {
  colors: {
    bg: "#F8FAFC",
    surface: "#FFFFFF",
    text: "#0F172A",
    accent: "#0066FF",
    accent2: "#00E676",
  },
  font: "SpaceGrotesk",
  radius: 32,
  shadow: true,
  handle: "@techwithml",
};

// 15 seconds at 30 fps = 450 frames total
export const durationInFrames = 450;

// Scene frame ranges aligned precisely with spoken words:
// 1. Hook: 0 - 118 (0 to 3.8s)
// 2. Screen: 118 - 254 (3.8s to 8.5s)
// 3. Process: 254 - 338 (8.5s to 11.3s)
// 4. End: 338 - 450 (11.3s to 15.0s)
const S = {
  hook: [0, 118],
  screen: [118, 254],
  process: [254, 338],
  end: [338, 450],
} as const;

export const Reel: React.FC<ReelProps> = ({ brand = mlBrand, debugSafeZones, probe }) => {
  const frame = useCurrentFrame();
  const m = useMouth(mouth, words);

  // Active scene state
  let currentScene: "hook" | "screen" | "process" | "end" = "hook";
  if (frame >= S.end[0]) currentScene = "end";
  else if (frame >= S.process[0]) currentScene = "process";
  else if (frame >= S.screen[0]) currentScene = "screen";

  return (
    <ReelFrame brand={brand} audio={AUDIO} debugSafeZones={debugSafeZones} probe={probe}>
      {/* Background Subtle Tech Matrix Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(#CBD5E1 1.2px, transparent 1.2px)",
          backgroundSize: "36px 36px",
          opacity: 0.35,
          pointerEvents: "none",
        }}
      />

      {/* SCENE 1: HOOK (0 - 3.8s) */}
      <SceneBlock name="hook" from={S.hook[0]} to={S.hook[1]}>
        <div style={{ position: "absolute", left: SAFE_BOX.x, top: SAFE.top + 20, width: SAFE_BOX.width }}>
          {/* Category Pill */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              background: "#EFF6FF",
              border: "1.5px solid rgba(0, 102, 255, 0.2)",
              padding: "8px 20px",
              borderRadius: 24,
              fontSize: 22,
              fontWeight: 800,
              color: "#0066FF",
              marginBottom: 20,
            }}
          >
            <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#00E676" }} />
            AI EXPLAINED IN 15 SECONDS
          </div>

          <Title
            text="WHAT IS MACHINE LEARNING?"
            highlight="MACHINE LEARNING"
            at={0}
            size={94}
            showHandle={false}
          />
        </div>

        {/* Sticker */}
        <Sticker
          text="NO CODING DEGREE NEEDED"
          at={15}
          rotate={-3}
          style={{ position: "absolute", left: SAFE_BOX.x, top: 540 }}
        />
      </SceneBlock>

      {/* SCENE 2: FLOATING COMPUTER SCREEN & DATA (3.8 - 8.5s) */}
      <SceneBlock name="screen" from={S.screen[0]} to={S.screen[1]}>
        <div style={{ position: "absolute", left: SAFE_BOX.x, top: SAFE.top + 10, width: SAFE_BOX.width }}>
          <Title
            text="Computers learning from DATA"
            highlight="DATA"
            at={S.screen[0]}
            size={76}
            showHandle={false}
          />
        </div>

        <div style={{ position: "absolute", left: SAFE_BOX.x, top: 420 }}>
          <FloatingScreen startFrame={S.screen[0]} />
        </div>
      </SceneBlock>

      {/* SCENE 3: PROCESS PIPELINE (8.5 - 11.3s) */}
      <SceneBlock name="process" from={S.process[0]} to={S.process[1]}>
        <div style={{ position: "absolute", left: SAFE_BOX.x, top: SAFE.top + 10, width: SAFE_BOX.width }}>
          <Title
            text="How it makes PREDICTIONS"
            highlight="PREDICTIONS"
            at={S.process[0]}
            size={76}
            showHandle={false}
          />
        </div>

        <div style={{ position: "absolute", left: SAFE_BOX.x, top: 420 }}>
          <ProcessDiagram startFrame={S.process[0]} />
        </div>
      </SceneBlock>

      {/* SCENE 4: CTA / LET'S LEARN ML FROM SCRATCH (11.3 - 15.0s) */}
      <SceneBlock name="end" from={S.end[0]} to={S.end[1]}>
        <div
          data-el="card"
          data-kind="content"
          style={{
            position: "absolute",
            left: SAFE_BOX.x,
            top: SAFE.top + 20,
            width: 860,
            background: "linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%)",
            borderRadius: 32,
            padding: "36px 36px",
            border: "2.5px solid #0066FF",
            boxShadow: "0 20px 48px rgba(0, 102, 255, 0.12)",
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: "#0066FF", letterSpacing: 1.2, marginBottom: 10 }}>
            START YOUR JOURNEY
          </div>
          <div style={{ fontSize: 64, fontWeight: 900, color: "#0F172A", lineHeight: 1.08, letterSpacing: -1.2 }}>
            LET'S LEARN ML FROM <span style={{ color: "#0066FF" }}>SCRATCH!</span>
          </div>

          <div style={{ fontSize: 26, fontWeight: 700, color: "#475569", marginTop: 14 }}>
            Follow for more tech! ✨
          </div>

          {/* Follow Button */}
          <div
            style={{
              marginTop: 24,
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              background: "#0066FF",
              color: "#FFFFFF",
              fontSize: 24,
              fontWeight: 800,
              padding: "14px 32px",
              borderRadius: 20,
              boxShadow: "0 8px 20px rgba(0, 102, 255, 0.3)",
            }}
          >
            <span>👉</span> Follow {brand.handle}
          </div>
        </div>

        {/* Feature badges */}
        <div
          style={{
            position: "absolute",
            left: SAFE_BOX.x,
            top: 660,
            display: "flex",
            gap: 16,
          }}
        >
          <div style={{ background: "#FFFFFF", border: "1.5px solid #E2E8F0", borderRadius: 16, padding: "10px 20px", fontSize: 20, fontWeight: 700, color: "#0F172A" }}>
            🐍 Python + AI
          </div>
          <div style={{ background: "#ECFDF5", border: "1.5px solid #00E676", borderRadius: 16, padding: "10px 20px", fontSize: 20, fontWeight: 700, color: "#065F46" }}>
            ⚡ 100% Free
          </div>
        </div>
      </SceneBlock>

      {/* 3D PROGRAMMER CHARACTER (Always on, within safe zone, never overlaps captions) */}
      <div
        style={{
          position: "absolute",
          left: 540,
          top: 960,
          zIndex: 10,
        }}
      >
        <ProgrammerCharacter mouth={m} scene={currentScene} size={380} />
      </div>

      {/* WORD-SYNCED KARAOKE CAPTIONS */}
      <div
        style={{
          position: "absolute",
          left: SAFE_BOX.x,
          width: SAFE_BOX.width,
          bottom: CAPTION_BOTTOM,
          zIndex: 20,
        }}
      >
        <Karaoke
          words={words}
          perChunk={3}
          keywords={["Machine", "Learning!", "computers", "patterns", "data", "predictions.", "ML", "scratch!"]}
          size={54}
        />
      </div>
    </ReelFrame>
  );
};
