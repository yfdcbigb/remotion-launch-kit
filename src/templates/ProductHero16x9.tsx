import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ensureContrast, pickTextColor, darkenHex } from "../utils/contrast";

export type ProductHeroProps = {
  brand: string;
  tagline: string;
  headline: string;
  bullets: string[];
  cta: string;
  accentColor?: string;
  bgColor?: string;
  url: string;
}

const FONT = 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Arial, sans-serif';

export const ProductHero16x9: React.FC<ProductHeroProps> = ({
  brand,
  tagline,
  headline,
  bullets,
  cta,
  accentColor = "#6366F1",
  bgColor = "#090D16",
  url,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const safeAccent = ensureContrast(accentColor, bgColor, 4.5);
  const ctaText = pickTextColor(accentColor);
  const surfaceBg = darkenHex(bgColor, -0.06) === bgColor ? "#111827" : "#111827";

  // Scene timings (10s @ 30fps = 300 frames)
  const scene1Opacity = interpolate(frame, [0, 12, 84, 98], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scene2Opacity = interpolate(frame, [90, 105, 198, 212], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scene3Opacity = interpolate(frame, [206, 222, 290, 300], [0, 1, 1, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const heroRise = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const ctaPop = spring({ frame: Math.max(0, frame - 210), fps, config: { damping: 14, stiffness: 130 } });
  const progress = interpolate(frame, [0, durationInFrames - 1], [0, 100], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bgColor,
        fontFamily: FONT,
        color: "#F8FAFC",
        overflow: "hidden",
      }}
    >
      {/* Ambient radial glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 78% 22%, ${accentColor}38 0%, transparent 52%), radial-gradient(circle at 18% 82%, ${accentColor}22 0%, transparent 48%)`,
        }}
      />

      {/* Subtle architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Top header bar */}
      <div
        style={{
          position: "absolute",
          top: 36,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: accentColor,
              boxShadow: `0 0 18px ${accentColor}`,
            }}
          />
          <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.02em" }}>
            {brand}
          </span>
        </div>
        <div
          style={{
            padding: "8px 16px",
            borderRadius: 999,
            border: "1px solid rgba(255,255,255,0.14)",
            backgroundColor: "rgba(15,23,42,0.72)",
            fontSize: 16,
            fontWeight: 600,
            color: "#CBD5E1",
          }}
        >
          {url}
        </div>
      </div>

      {/* Scene 1: Brand + Headline */}
      <AbsoluteFill
        style={{
          opacity: scene1Opacity,
          justifyContent: "center",
          padding: "0 80px",
          transform: `translateY(${(1 - heroRise) * 28}px)`,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignSelf: "flex-start",
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: `${accentColor}22`,
            border: `1px solid ${safeAccent}66`,
            color: safeAccent,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.02em",
            marginBottom: 24,
          }}
        >
          {tagline}
        </div>
        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            maxWidth: 1020,
            color: "#F8FAFC",
          }}
        >
          {headline}
        </div>
      </AbsoluteFill>

      {/* Scene 2: Feature Bullets */}
      <AbsoluteFill
        style={{
          opacity: scene2Opacity,
          justifyContent: "center",
          padding: "0 80px",
        }}
      >
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            color: safeAccent,
            marginBottom: 26,
          }}
        >
          Built for fast teams
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {bullets.slice(0, 3).map((item, idx) => {
            const delay = 96 + idx * 14;
            const enter = spring({
              frame: Math.max(0, frame - delay),
              fps,
              config: { damping: 16, stiffness: 140 },
            });
            return (
              <div
                key={idx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  padding: "22px 28px",
                  borderRadius: 18,
                  backgroundColor: surfaceBg,
                  border: "1px solid rgba(255,255,255,0.12)",
                  transform: `translateX(${(1 - enter) * 40}px)`,
                  opacity: enter,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: accentColor,
                    color: ctaText,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    fontWeight: 800,
                    flexShrink: 0,
                  }}
                >
                  0{idx + 1}
                </div>
                <span style={{ fontSize: 30, fontWeight: 700, color: "#F1F5F9" }}>
                  {item}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>

      {/* Scene 3: CTA */}
      <AbsoluteFill
        style={{
          opacity: scene3Opacity,
          justifyContent: "center",
          alignItems: "center",
          padding: "0 80px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            transform: `scale(${0.92 + ctaPop * 0.08})`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: "-0.03em" }}>
            Ready to try {brand}?
          </div>
          <div style={{ fontSize: 24, color: "#CBD5E1", maxWidth: 760 }}>
            {tagline}
          </div>
          <div
            style={{
              marginTop: 8,
              padding: "20px 44px",
              borderRadius: 999,
              backgroundColor: accentColor,
              color: ctaText,
              fontSize: 28,
              fontWeight: 800,
              boxShadow: `0 18px 48px ${accentColor}55`,
            }}
          >
            {cta} →
          </div>
          <div style={{ fontSize: 20, fontWeight: 600, color: safeAccent }}>
            https://{url}
          </div>
        </div>
      </AbsoluteFill>

      {/* Bottom progress bar */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 6,
          backgroundColor: "rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            backgroundColor: accentColor,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
