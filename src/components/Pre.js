import React, { useEffect, useState } from "react";

function Pre(props) {
  const [visible, setVisible] = useState(true);
  const [opacity, setOpacity] = useState(1);

  useEffect(() => {
    if (!props.load) {
      setOpacity(0);
      const timer = setTimeout(() => setVisible(false), 1500);
      return () => clearTimeout(timer);
    }
  }, [props.load]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "linear-gradient(to bottom, #000000, #000000)",
        opacity: opacity,
        transition: "opacity 1.5s ease-in-out",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999999,
      }}
    >
      <div style={{ position: "relative", width: "120px", height: "120px" }}>
        <div style={{
          position: "absolute",
          top: 0, left: 0,
          width: "120px", height: "120px",
          border: "4px solid transparent",
          borderTop: "4px solid #00aaff",
          borderRight: "4px solid #00aaff",
          borderRadius: "50%",
          animation: "spin 1.2s linear infinite",
        }} />
        <div style={{
          position: "absolute",
          top: "15px", left: "15px",
          width: "90px", height: "90px",
          border: "4px solid transparent",
          borderTop: "4px solid #0077b6",
          borderLeft: "4px solid #0077b6",
          borderRadius: "50%",
          animation: "spinReverse 1s linear infinite",
        }} />
        <div style={{
          position: "absolute",
          top: "30px", left: "30px",
          width: "60px", height: "60px",
          border: "4px solid transparent",
          borderTop: "4px solid #00d4ff",
          borderRight: "4px solid #00d4ff",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }} />
        <div style={{
          position: "absolute",
          top: "50px", left: "50px",
          width: "20px", height: "20px",
          backgroundColor: "#00aaff",
          borderRadius: "50%",
          boxShadow: "0 0 15px #00aaff, 0 0 30px #00aaff",
          animation: "pulse 1s ease-in-out infinite",
        }} />
      </div>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes spinReverse {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(-360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}

export default Pre;

