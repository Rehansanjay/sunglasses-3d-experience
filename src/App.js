import Experience from "./Experience";

export default function App() {
  return (
    <>
      {/* BACKGROUND EFFECT SHAPES */}
      <div className="bg-shape one"></div>
      <div className="bg-shape two"></div>

      {/* 3D PRODUCT */}
      <Experience />

      {/* HEADLINE */}
      <div
        style={{
          position: "fixed",
          top: "80px",
          width: "100%",
          textAlign: "center",
          fontSize: "54px",
          fontWeight: 600,
          letterSpacing: "-0.04em",
          color: "#1d1d1f",
          pointerEvents: "none",
          zIndex: 3,
        }}
      >
        Timeless Vision
      </div>

      {/* SUB HEADLINE */}
      <div
        style={{
          position: "fixed",
          top: "145px",
          width: "100%",
          textAlign: "center",
          fontSize: "17px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#6e6e73",
          pointerEvents: "none",
          zIndex: 3,
        }}
      >
        Crafted with precision
      </div>

      {/* SUPPORTING COPY */}
      <div
        style={{
          position: "fixed",
          top: "190px",
          width: "100%",
          textAlign: "center",
          fontSize: "15px",
          color: "rgba(0,0,0,0.55)",
          pointerEvents: "none",
          zIndex: 3,
        }}
      >
        A modern classic designed to last
      </div>

      {/* SCROLL CUE */}
      <div
        style={{
          position: "fixed",
          bottom: "40px",
          width: "100%",
          textAlign: "center",
          fontSize: "13px",
          letterSpacing: "0.25em",
          color: "rgba(0,0,0,0.35)",
          pointerEvents: "none",
          zIndex: 3,
        }}
      >
        Rehansanjay
      </div>
    </>
  );
}
