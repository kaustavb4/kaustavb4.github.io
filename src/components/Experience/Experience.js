import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";

function Experience() {
  return (
    <Container fluid className="about-section">
      <Particle />
      <Container>
        <Row style={{ justifyContent: "center", padding: "10px" }}>
          <Col md={10} style={{ paddingTop: "80px", paddingBottom: "50px" }}>
            <h1 style={{ fontSize: "2.6em", textAlign: "center", paddingBottom: "20px", position: "relative", zIndex: 2 }}>
  MY <span style={{ color: "#00aaff" }}>EXPERIENCE</span>
</h1>
            <div className="timeline">

              <div className="timeline-item left">
                <div className="timeline-content">
                  <h3 style={{ color: "#00aaff" }}>Kuang Research Lab</h3>
                  <p className="experience-role" style={{ color: "#ffffff" }}>Undergraduate Researcher</p>
                  <p className="experience-date">Feb 2026 – Present</p>
                  <p style={{ color: "#cccccc" }}>Working on an automated transforming leg system using liquid metal for adaptive locomotion, exploring novel approaches to robotic mobility.</p>
                </div>
              </div>

              <div className="timeline-item right">
                <div className="timeline-content">
                  <h3 style={{ color: "#00aaff" }}>Experimental Fluid Mechanics Lab</h3>
                  <p className="experience-role" style={{ color: "#ffffff" }}>Undergraduate Researcher</p>
                  <p className="experience-date">Jan 2025 – Nov 2025</p>
                  <p style={{ color: "#cccccc" }}>Conducted wind tunnel airfoil vibration analysis, collecting and processing experimental data to study aerodynamic behavior.</p>
                </div>
              </div>

              <div className="timeline-item left">
                <div className="timeline-content">
                  <h3 style={{ color: "#00aaff" }}>Wisconsin Space Program</h3>
                  <p className="experience-role" style={{ color: "#ffffff" }}>Team Member</p>
                  <p className="experience-date">Sep 2024 – Jan 2025</p>
                  <p style={{ color: "#cccccc" }}>Designed a nosecone for a liquid powered rocket, applying aerodynamic principles and CAD modeling to optimize performance and structural integrity.</p>
                </div>
              </div>

              <div className="timeline-item right">
                <div className="timeline-content">
                  <h3 style={{ color: "#00aaff" }}>B.S. Mechanical Engineering</h3>
                  <p className="experience-role" style={{ color: "#ffffff" }}>Minor in Data Science</p>
                  <p className="experience-date">Sep 2024 – May 2028 (Expected)</p>
                  <p style={{ color: "#cccccc" }}>University of Wisconsin - Madison</p>
                </div>
              </div>

            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Experience;

