import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const alt = "Shahnawaz Shaikh Software Engineer, Full Stack & AI";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const bgBuffer = await readFile(
    path.join(process.cwd(), "public", "images", "bg-dark.jpg")
  );
  const bgSrc = `data:image/jpeg;base64,${bgBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "28px 48px 38px",
          backgroundColor: "#0b0f17",
          color: "#f9fafb",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Actual Mountain Background Image */}
        <img
          src={bgSrc}
          alt=""
          width={1200}
          height={630}
          style={{
            position: "absolute",
            inset: 0,
            width: "1200px",
            height: "630px",
            objectFit: "cover",
          }}
        />

        {/* Subtle Dark Readability Scrim */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "rgba(11, 15, 23, 0.32)",
            display: "flex",
          }}
        />

        {/* Floating Navbar (Matches Navbar.tsx) */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            padding: "12px 24px",
            borderRadius: "999px",
            backgroundColor: "rgba(17, 24, 39, 0.78)",
            border: "1px solid rgba(31, 41, 55, 0.95)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "20px", fontWeight: 700, color: "#f9fafb" }}>
              Shahnawaz Shaikh
            </span>
            <span style={{ fontSize: "12px", fontWeight: 500, color: "#d1d5db" }}>
              Software Engineer | Full Stack & AI
            </span>
            <span style={{ fontSize: "12px", fontWeight: 500, color: "#d1d5db" }}>
              Software Engineer, Full-Stack & AI
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "18px",
              padding: "6px 18px",
              borderRadius: "999px",
              backgroundColor: "rgba(11, 15, 23, 0.8)",
              border: "1px solid #1f2937",
              fontSize: "13px",
              color: "#e5e7eb",
            }}
          >
            <span>About</span>
            <span>Skills</span>
            <span>Projects</span>
            <span>Experience</span>
            <span>Contact</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "8px 18px",
              borderRadius: "999px",
              backgroundColor: "#356df3",
              color: "#ffffff",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            Download Resume
          </div>
        </div>

        {/* 3-Column Hero Stage (Left Headline, Center 3D Bot, Right CTAs & Metrics) */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            width: "100%",
            marginTop: "auto",
          }}
        >
          {/* Left Column: Stacked Bold Headline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "360px",
              fontSize: "52px",
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            <span style={{ color: "#f9fafb" }}>Building</span>
            <span style={{ color: "#356df3" }}>Digital</span>
            <span style={{ color: "#f9fafb" }}>Products</span>
            <span style={{ color: "#f9fafb" }}>Solving Real</span>
            <span style={{ color: "#60a5fa" }}>Problems</span>
          </div>

          {/* Center Column: 3D-Shaded Blue Chatbot Mascot + Orbital Ring */}
          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "340px",
              height: "390px",
            }}
          >
            {/* Ambient Blue Glow */}
            <div
              style={{
                position: "absolute",
                width: "260px",
                height: "260px",
                borderRadius: "999px",
                background:
                  "radial-gradient(circle, rgba(53, 109, 243, 0.35) 0%, rgba(53, 109, 243, 0) 70%)",
                display: "flex",
              }}
            />

            <svg
              width="290"
              height="350"
              viewBox="0 0 240 285"
              fill="none"
            >
              <defs>
                <linearGradient id="ogBotBody" x1="65" y1="75" x2="175" y2="230" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#93c5fd" />
                  <stop offset="48%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#1d4ed8" />
                </linearGradient>
                <linearGradient id="ogBubbleL" x1="20" y1="20" x2="82" y2="70" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#1e3a8a" />
                </linearGradient>
                <linearGradient id="ogBubbleR" x1="145" y1="12" x2="215" y2="68" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#2563eb" />
                </linearGradient>
              </defs>

              {/* Left Chat Bubble */}
              <rect x="24" y="24" width="56" height="36" rx="14" fill="url(#ogBubbleL)" />
              <path d="M 48 58 L 58 68 L 62 56 Z" fill="#1e3a8a" />
              <circle cx="42" cy="42" r="2.4" fill="#dbeafe" />
              <circle cx="52" cy="42" r="2.4" fill="#dbeafe" />
              <circle cx="62" cy="42" r="2.4" fill="#dbeafe" />

              {/* Right Chat Bubble */}
              <rect x="148" y="14" width="68" height="44" rx="16" fill="url(#ogBubbleR)" />
              <path d="M 162 56 L 154 68 L 172 56 Z" fill="#2563eb" />
              <circle cx="170" cy="36" r="2.8" fill="#eff6ff" />
              <circle cx="182" cy="36" r="2.8" fill="#eff6ff" />
              <circle cx="194" cy="36" r="2.8" fill="#eff6ff" />

              {/* Ear Pods */}
              <rect x="63" y="106" width="14" height="26" rx="7" fill="#2563eb" />
              <rect x="163" y="106" width="14" height="26" rx="7" fill="#2563eb" />

              {/* Robot Head */}
              <rect x="74" y="82" width="92" height="72" rx="34" fill="url(#ogBotBody)" />
              {/* Visor */}
              <rect x="88" y="96" width="64" height="44" rx="18" fill="#050b1a" />
              {/* Glowing Eyes & Smile */}
              <circle cx="107" cy="116" r="4.8" fill="#7dd3fc" />
              <circle cx="133" cy="116" r="4.8" fill="#7dd3fc" />
              <path
                d="M 113 127 Q 120 133 127 127"
                stroke="#7dd3fc"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Tapered Floating Torso */}
              <path
                d="M 88 164 C 88 158, 152 158, 152 164 C 152 198, 134 226, 120 228 C 106 226, 88 198, 88 164 Z"
                fill="url(#ogBotBody)"
              />

              {/* Orbital Ring */}
              <ellipse
                cx="120"
                cy="258"
                rx="98"
                ry="18"
                stroke="#60a5fa"
                strokeOpacity="0.48"
                strokeWidth="1.5"
              />
              <circle cx="120" cy="276" r="5" fill="#93c5fd" fillOpacity="0.35" />
              <path
                d="M 120 271 L 121.2 274.8 L 125 276 L 121.2 277.2 L 120 281 L 118.8 277.2 L 115 276 L 118.8 274.8 Z"
                fill="#f8fafc"
              />
            </svg>
          </div>

          {/* Right Column: CTAs + Metrics */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              width: "360px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 16px",
                  borderRadius: "8px",
                  backgroundColor: "#356df3",
                  color: "#ffffff",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                Explore My Work →
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  backgroundColor: "rgba(17, 24, 39, 0.85)",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  color: "#f4f6f8",
                  fontSize: "14px",
                  fontWeight: 500,
                }}
              >
                Resume
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 14px",
                  borderRadius: "8px",
                  backgroundColor: "rgba(17, 24, 39, 0.6)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "#f4f6f8",
                  fontSize: "14px",
                  fontWeight: 500,
                }}
              >
                Connect
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "32px",
                width: "100%",
                marginTop: "20px",
                paddingTop: "16px",
                borderTop: "1px solid rgba(255, 255, 255, 0.16)",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                <span style={{ fontSize: "26px", fontWeight: 800, color: "#356df3" }}>
                  1+ Year
                </span>
                <span style={{ fontSize: "13px", color: "#f4f6f8" }}>Experience</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                <span style={{ fontSize: "26px", fontWeight: 800, color: "#f9fafb" }}>
                  10+ Full-Stack
                </span>
                <span style={{ fontSize: "13px", color: "#f4f6f8" }}>Projects Deployed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
