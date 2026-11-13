import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Props = {
  startFrame: number;
};

export const FloatingScreen: React.FC<Props> = ({ startFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - (startFrame - 4)),
    fps,
    config: { damping: 18, stiffness: 140, mass: 0.9 },
  });

  const floatY = Math.sin((frame - startFrame) / 14) * 5;

  const item1Pop = Math.min(1, spring({ frame: Math.max(0, frame - (startFrame + 4)), fps, config: { damping: 18, stiffness: 140 } }));
  const item2Pop = Math.min(1, spring({ frame: Math.max(0, frame - (startFrame + 14)), fps, config: { damping: 18, stiffness: 140 } }));
  const item3Pop = Math.min(1, spring({ frame: Math.max(0, frame - (startFrame + 24)), fps, config: { damping: 18, stiffness: 140 } }));

  return (
    <div
      data-el="card"
      data-kind="content"
      style={{
        width: 860,
        boxSizing: "border-box",
        background: "rgba(255, 255, 255, 0.96)",
        backdropFilter: "blur(20px)",
        borderRadius: 28,
        padding: "24px 32px",
        border: "2px solid rgba(0, 102, 255, 0.16)",
        boxShadow: "0 20px 48px rgba(15, 23, 42, 0.08)",
        transform: `translateY(${floatY}px) scale(${pop})`,
        opacity: interpolate(pop, [0, 0.2, 1], [0, 0.8, 1]),
        position: "relative",
      }}
    >
      {/* Window Title Bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#FF5F56" }} />
          <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#FFBD2E" }} />
          <div style={{ width: 14, height: 14, borderRadius: "50%", background: "#27C93F" }} />
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, color: "#64748B", letterSpacing: 0.5, fontFamily: "monospace" }}>
          dataset_train.py
        </div>
        <div style={{ fontSize: 16, color: "#00E676", fontWeight: 700, background: "rgba(0, 230, 118, 0.12)", padding: "4px 12px", borderRadius: 12 }}>
          ● LIVE DATA
        </div>
      </div>

      {/* Screen Content: Data types */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Item 1: Images */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#F8FAFC",
            borderRadius: 16,
            padding: "12px 20px",
            border: "1px solid #E2E8F0",
            opacity: item1Pop,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 26 }}>🖼️</span>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#0F172A" }}>Images & Pixels</div>
              <div style={{ fontSize: 16, color: "#64748B" }}>Thousands of labeled photos</div>
            </div>
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#0066FF", background: "#EFF6FF", padding: "6px 12px", borderRadius: 10 }}>
            Visual
          </div>
        </div>

        {/* Item 2: Numbers & Metrics */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#F8FAFC",
            borderRadius: 16,
            padding: "12px 20px",
            border: "1px solid #E2E8F0",
            opacity: item2Pop,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 26 }}>🔢</span>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#0F172A" }}>Numbers & Tables</div>
              <div style={{ fontSize: 16, color: "#64748B" }}>Sensors, history & metrics</div>
            </div>
          </div>
          <div style={{ fontSize: 16, fontWeight: 800, color: "#00E676", background: "#ECFDF5", padding: "6px 12px", borderRadius: 10 }}>
            Numeric
          </div>
        </div>

        {/* Item 3: Patterns */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            background: "#EFF6FF",
            borderRadius: 16,
            padding: "12px 20px",
            border: "1.5px solid rgba(0, 102, 255, 0.25)",
            opacity: item3Pop,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontSize: 26 }}>📊</span>
            <div>
              <div style={{ fontSize: 20, fontWeight: 800, color: "#0066FF" }}>Recognized Patterns</div>
              <div style={{ fontSize: 16, color: "#475569" }}>Self-optimizing rules</div>
            </div>
          </div>
          <div style={{ fontSize: 18, fontWeight: 900, color: "#0066FF" }}>
            99.8% Match
          </div>
        </div>
      </div>
    </div>
  );
};
