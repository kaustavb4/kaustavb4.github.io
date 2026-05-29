import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../../Particle";
import { Link } from "react-router-dom";

function RoboticTable() {
  return (
    <Container fluid className="project-section page-fade">
      <Particle />
      <Container style={{ position: "relative", zIndex: 2 }}>
        <Row style={{ justifyContent: "center" }}>
          <Col md={8} style={{ paddingTop: "80px", paddingBottom: "50px" }}>
            <Link to="/project" style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "#aaaaaa",
              fontSize: "0.85em",
              textDecoration: "none",
              border: "1px solid #333333",
              padding: "8px 18px",
              borderRadius: "30px",
              letterSpacing: "0.1em",
              cursor: "pointer",
              position: "relative",
              zIndex: 3,
              transition: "all 0.3s ease",
              backgroundColor: "transparent",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = "#00aaff";
              e.currentTarget.style.borderColor = "#00aaff";
              e.currentTarget.style.boxShadow = "0 0 15px rgba(0, 170, 255, 0.3)";
              e.currentTarget.style.backgroundColor = "rgba(0, 170, 255, 0.05)";
              e.currentTarget.style.gap = "12px";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = "#aaaaaa";
              e.currentTarget.style.borderColor = "#333333";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.gap = "8px";
            }}
            >
              ← Back to Projects
            </Link>
            <div style={{
              display: "inline-block",
              marginLeft: "15px",
              padding: "4px 12px",
              borderRadius: "20px",
              border: "1px solid #00aaff",
              color: "#00aaff",
              fontSize: "0.75em",
              letterSpacing: "0.1em",
              verticalAlign: "middle",
              animation: "pulse 1.5s ease-in-out infinite",
            }}>
              ● IN PROGRESS
            </div>
            <h1 style={{ color: "#00aaff", marginTop: "20px", letterSpacing: "0.05em" }}>
              Robotic <span style={{ color: "#ffffff" }}>Table</span>
            </h1>
            <p style={{ color: "#666666", fontSize: "0.9em" }}>Madison, WI · Independent Project · Summer 2026</p>
            <div style={{
              height: "300px",
              backgroundColor: "#050505",
              border: "1px solid #0077b6",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "30px",
              position: "relative",
              zIndex: 3,
            }}>
              <span style={{ color: "#333333" }}>Image Coming Soon</span>
            </div>
            <h3 style={{ color: "#00aaff" }}>Overview</h3>
            <p style={{ color: "#cccccc" }}>
              Currently in active development, this project aims to design and build a
              fully autonomous robotic table capable of navigating its environment
              independently. Unlike conventional wheeled robots, the system will utilize
              Carterpillar walking legs — a bio-inspired locomotion mechanism that allows
              the table to traverse uneven terrain and dynamically adapt to its surroundings
              in ways that wheels simply cannot.
            </p>
            <h3 style={{ color: "#00aaff" }}>Design Concept</h3>
            <p style={{ color: "#cccccc" }}>
              The core of the design centers around integrating Carterpillar walking leg
              assemblies into a stable table platform, engineering a system that balances
              structural rigidity with the flexibility required for legged locomotion.
              Environmental sensors will be embedded throughout the frame to provide
              real-time spatial awareness, enabling the table to detect obstacles, map
              its surroundings, and make autonomous navigation decisions on the fly.
            </p>
            <h3 style={{ color: "#00aaff" }}>Current Progress</h3>
            <p style={{ color: "#cccccc" }}>
              The project is currently in the research and early design phase. Work is
              ongoing to finalize the leg mechanism geometry, sensor integration strategy,
              and the control system architecture that will govern autonomous movement.
              CAD modeling and component selection are actively underway.
            </p>
            <h3 style={{ color: "#00aaff" }}>What I Hope to Achieve</h3>
            <p style={{ color: "#cccccc" }}>
              The goal is to produce a fully functional, autonomous robotic table that
              demonstrates the viability of legged locomotion in everyday furniture —
              pushing the boundaries of what robotics can look like outside of traditional
              industrial or laboratory settings. This project sits at the intersection of
              mechanical design, embedded systems, and autonomous navigation, and represents
              a significant step forward in my personal exploration of robotics engineering.
            </p>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default RoboticTable;