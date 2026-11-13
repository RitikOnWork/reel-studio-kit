import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  startFrame: number;
};

export const ProcessDiagram: React.FC<Props> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Start step1 slightly before startFrame so it's fully opaque on frame 0 of the scene
  const step1 = Math.min(1, spring({ frame: Math.max(0, frame - (startFrame - 6)), fps, config: { damping: 18, stiffness: 140 } }));
  const step2 = Math.min(1, spring({ frame: Math.max(0, frame - (startFrame + 10)), fps, config: { damping: 18, stiffness: 140 } }));
  const step3 = Math.min(1, spring({ frame: Math.max(0, frame - (startFrame + 22)), fps, config: { damping: 18, stiffness: 140 } }));

  return (
    <div
      data-el="card"
      data-kind="content"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 14,
        width: 860,
        boxSizing: "border-box",
      }}
    >
      {/* Step 1: DATA */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          background: "#FFFFFF",
          borderRadius: 24,
          padding: "16px 24px",
          border: "2px solid #E2E8F0",
          boxShadow: "0 10px 24px rgba(15, 23, 42, 0.05)",
          opacity: step1,
        }}
      >
        <div
          style={{
            width: 60,
            height: 60,
            borderRadius: 16,
            background: "rgba(0, 102, 255, 0.1)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 30,
          }}
        >
          📦
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#0066FF", letterSpacing: 0.8 }}>STEP 01</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#0F172A", lineHeight: 1.1 }}>DATA</div>
          <div style={{ fontSize: 16, color: "#64748B" }}>Examples, texts, images & past history</div>
        </div>
        <div style={{ fontSize: 26, color: "#0066FF", fontWeight: 900 }}>↓</div>
      </div>

      {/* Step 2: LEARNING */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          background: "#EFF6FF",
          borderRadius: 24,
          padding: "16px 24px",
          border: "2px solid #0066FF",
          boxShadow: "0 12px 28px rgba(0, 102, 255, 0.1)",
          opacity: step2,
        }}
      >
        <div
          style={{
            width: 60,
            height: 60,
            borderRadius: 16,
            background: "#0066FF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 30,
            boxShadow: "0 6px 18px rgba(0, 102, 255, 0.3)",
          }}
        >
          🧠
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#0066FF", letterSpacing: 0.8 }}>STEP 02</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#0066FF", lineHeight: 1.1 }}>LEARNING</div>
          <div style={{ fontSize: 16, color: "#334155" }}>Algorithms detect hidden patterns</div>
        </div>
        <div style={{ fontSize: 26, color: "#0066FF", fontWeight: 900 }}>↓</div>
      </div>

      {/* Step 3: PREDICTION */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          background: "#ECFDF5",
          borderRadius: 24,
          padding: "16px 24px",
          border: "2px solid #00E676",
          boxShadow: "0 14px 32px rgba(0, 230, 118, 0.15)",
          opacity: step3,
        }}
      >
        <div
          style={{
            width: 60,
            height: 60,
            borderRadius: 16,
            background: "#00E676",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 30,
            boxShadow: "0 6px 18px rgba(0, 230, 118, 0.3)",
          }}
        >
          🎯
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#059669", letterSpacing: 0.8 }}>STEP 03</div>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#065F46", lineHeight: 1.1 }}>PREDICTION</div>
          <div style={{ fontSize: 16, color: "#047857" }}>Accurate decisions on brand-new data</div>
        </div>
        <div style={{ fontSize: 18, background: "#059669", color: "#FFFFFF", padding: "6px 12px", borderRadius: 10, fontWeight: 800 }}>
          OUTPUT
        </div>
      </div>
    </div>
  );
};
