import { ImageResponse } from "next/og";

export const alt = "Shahnawaz Shaikh — Software Engineer, Full-Stack & AI";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#070a10",
          backgroundImage:
            "radial-gradient(circle at 82% 24%, rgba(53, 109, 243, 0.28) 0%, rgba(11, 15, 23, 0) 52%), radial-gradient(circle at 14% 85%, rgba(96, 165, 250, 0.14) 0%, rgba(7, 10, 16, 0) 45%)",
          color: "#f9fafb",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        {/* Top Bar: Brand Mark + Domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                backgroundColor: "#111a2e",
                border: "1.5px solid rgba(53, 109, 243, 0.65)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "26px",
                fontWeight: 800,
                color: "#60a5fa",
              }}
            >
              S
            </div>
            <span
              style={{
                fontSize: "22px",
                fontWeight: 600,
                color: "#93c5fd",
                letterSpacing: "-0.01em",
              }}
            >
              shahnawazshaikh-sde.runs-on.dev
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              backgroundColor: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.35)",
              fontSize: "18px",
              fontWeight: 600,
              color: "#6ee7b7",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                backgroundColor: "#34d399",
              }}
            />
            <span>Available for Roles</span>
          </div>
        </div>

        {/* Center Hero Copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            maxWidth: "960px",
          }}
        >
          <span
            style={{
              fontSize: "24px",
              fontWeight: 700,
              color: "#356df3",
              letterSpacing: "0.02em",
            }}
          >
            Software Engineer, Full-Stack & AI
          </span>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#f9fafb",
              display: "flex",
            }}
          >
            Shahnawaz Shaikh
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              color: "#d1d5db",
              fontWeight: 400,
              display: "flex",
            }}
          >
            Building digital products, scalable backend architectures, and practical AI applications.
          </div>
        </div>

        {/* Bottom Bar: Stack Pills + Metrics */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingTop: "28px",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {["Next.js", "TypeScript", "Node.js", "MongoDB", "AI Systems"].map((tech) => (
              <div
                key={tech}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  backgroundColor: "#111827",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  fontSize: "18px",
                  fontWeight: 500,
                  color: "#f4f6f8",
                  display: "flex",
                }}
              >
                {tech}
              </div>
            ))}
          </div>

          <div
            style={{
              fontSize: "20px",
              fontWeight: 600,
              color: "#93c5fd",
              display: "flex",
            }}
          >
            10+ Projects Deployed
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
