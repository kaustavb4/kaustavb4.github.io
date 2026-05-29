import React from "react";
import { Link, useLocation } from "react-router-dom";

function NavBar() {
  const location = useLocation();

  const linkStyle = (path) => ({
    color: location.pathname === path ? "#00aaff" : "white",
    textDecoration: "none",
    fontSize: "1rem",
    letterSpacing: "0.05em",
    padding: "4px 0",
    borderBottom: location.pathname === path ? "1px solid #00aaff" : "1px solid transparent",
    transition: "all 0.3s ease",
  });

  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      backgroundColor: "rgba(0, 0, 0, 0.85)",
      backdropFilter: "blur(10px)",
      zIndex: 999999,
      padding: "1rem 2rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      boxSizing: "border-box",
      borderBottom: "1px solid #111111",
    }}>
      <Link to="/" style={{ color: "#ffffff", fontWeight: "700", fontSize: "1.4em", textDecoration: "none" }}>
        KB
      </Link>
      <div style={{ display: "flex", gap: "2.5rem" }}>
        <Link to="/" style={linkStyle("/")}
          onMouseEnter={e => { e.currentTarget.style.color = "#00aaff"; }}
          onMouseLeave={e => { e.currentTarget.style.color = location.pathname === "/" ? "#00aaff" : "white"; }}
        >
          Home
        </Link>
        <Link to="/experience" style={linkStyle("/experience")}
          onMouseEnter={e => { e.currentTarget.style.color = "#00aaff"; }}
          onMouseLeave={e => { e.currentTarget.style.color = location.pathname === "/experience" ? "#00aaff" : "white"; }}
        >
          Experience
        </Link>
        <Link to="/project" style={linkStyle("/project")}
          onMouseEnter={e => { e.currentTarget.style.color = "#00aaff"; }}
          onMouseLeave={e => { e.currentTarget.style.color = location.pathname === "/project" ? "#00aaff" : "white"; }}
        >
          Projects
        </Link>
        <Link to="/resume" style={linkStyle("/resume")}
          onMouseEnter={e => { e.currentTarget.style.color = "#00aaff"; }}
          onMouseLeave={e => { e.currentTarget.style.color = location.pathname === "/resume" ? "#00aaff" : "white"; }}
        >
          Resume
        </Link>
      </div>
    </nav>
  );
}

export default NavBar;