import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../../Particle";
import { Link } from "react-router-dom";

function Windmill() {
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
            <h1 style={{ color: "#00aaff", marginTop: "20px", letterSpacing: "0.05em" }}>
              Windmill <span style={{ color: "#ffffff" }}>Build</span>
            </h1>
            <p style={{ color: "#666666", fontSize: "0.9em" }}>Appleton, WI · Independent Project · Summer 2025</p>
            <div style={{ marginBottom: "30px", position: "relative", zIndex: 3 }}>
  <img
    src="/windmill.jpg"
    alt="Windmill Project"
    style={{
      width: "100%",
      maxHeight: "500px",
      objectFit: "cover",
      borderRadius: "8px",
      border: "1px solid #0077b6",
      display: "block",
    }}
  />
</div>

            <h3 style={{ color: "#00aaff" }}>Overview</h3>
            <p style={{ color: "#cccccc" }}>
              Designed and built a fully functional Vertical Axis Wind Turbine (VAWT) capable
              of generating enough electrical energy to power outdoor lighting. Unlike traditional
              horizontal axis turbines, the VAWT design was chosen for its low center of gravity,
              omnidirectional wind capture, and suitability for low-altitude deployment — making
              it ideal for ground-level applications.
            </p>

            <h3 style={{ color: "#00aaff" }}>Design & Engineering</h3>
            <p style={{ color: "#cccccc" }}>
              The turbine blades were fabricated by thermally deforming PVC piping into
              aerodynamically optimized curved profiles, leveraging the material's flexibility
              under heat to achieve consistent blade geometry across all three turbine arms.
              Structural connection components were custom designed in CAD and 3D printed,
              allowing precise fitment between the blades and the central rotating shaft.
              The entire rotor assembly was engineered to minimize rotational resistance
              while maximizing torque transfer to the drivetrain below.
            </p>

            <h3 style={{ color: "#00aaff" }}>Power Generation</h3>
            <p style={{ color: "#cccccc" }}>
              A DC motor was mounted at the base of the rotating shaft using a custom-designed
              and fabricated mounting base, converting the mechanical rotational energy of the
              turbine into usable electrical energy. The generated current was directed into
              a battery storage system, which was then used to power a set of outdoor electric
              lights — demonstrating a complete end-to-end renewable energy system from wind
              capture to electrical output.
            </p>

            <h3 style={{ color: "#00aaff" }}>What I Learned</h3>
            <p style={{ color: "#cccccc" }}>
              This project provided deep hands-on experience across multiple engineering
              disciplines — from aerodynamic blade design and material forming techniques,
              to additive manufacturing, electromechanical systems integration, and energy
              storage. It reinforced the importance of iterative prototyping and bridging
              the gap between theoretical design and physical fabrication.
            </p>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Windmill;

