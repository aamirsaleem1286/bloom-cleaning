import { ImageResponse } from "next/og";

export const alt = "Crystal Touch Cleaning Services - Professional Cleaning Services in Kuala Lumpur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(135deg, #f3fbf7 0%, #e6f5ee 45%, #d4efe3 100%)",
          fontFamily: "Arial, sans-serif",
          padding: "60px 70px",
        }}
      >
        <div style={{ position: "absolute", right: -80, top: -80, width: 420, height: 420, borderRadius: 9999, background: "rgba(15,138,95,0.12)", display: "flex" }} />
        <div style={{ position: "absolute", right: 180, bottom: -60, width: 260, height: 260, borderRadius: 9999, background: "rgba(15,138,95,0.10)", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 28 }}>
            <div style={{ width: 64, height: 64, borderRadius: 18, background: "#0f8a5f", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 800 }}>M</div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 34, fontWeight: 800, color: "#12201a", lineHeight: 1.1 }}>Crystal Touch Cleaning Services</div>
              <div style={{ fontSize: 14, color: "#0f8a5f", letterSpacing: 4, textTransform: "uppercase", marginTop: 4 }}>Cleaning Services</div>
            </div>
          </div>
          <div style={{ fontSize: 64, fontWeight: 800, color: "#12201a", lineHeight: 1.08, maxWidth: 860, display: "flex" }}>
            Sparkling Spaces, Effortlessly Fresh.
          </div>
          <div style={{ fontSize: 26, color: "#4f665c", marginTop: 24, maxWidth: 760, lineHeight: 1.4, display: "flex" }}>
            Professional home & office cleaning across Kuala Lumpur, Shah Alam & Selangor.
          </div>
          <div style={{ display: "flex", gap: 16, marginTop: 36 }}>
            {["SSM Registered", "Eco-Friendly", "No Upfront Payment"].map((t) => (
              <div key={t} style={{ display: "flex", padding: "10px 18px", borderRadius: 999, background: "rgba(255,255,255,0.8)", border: "1px solid rgba(15,138,95,0.15)", color: "#0a5f42", fontSize: 16, fontWeight: 700 }}>
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
