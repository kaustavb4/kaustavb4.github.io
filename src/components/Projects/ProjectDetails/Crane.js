import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../../Particle";
import { Link } from "react-router-dom";

function Crane() {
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
              Crane Design — <span style={{ color: "#ffffff" }}>ME 201</span>
            </h1>
            <p style={{ color: "#666666", fontSize: "0.9em" }}>UW-Madison · Team Project · Spring 2025</p>
            <div style={{ marginBottom: "30px", position: "relative", zIndex: 3 }}>
              <img
                src="/cranepic.png"
                alt="Crane Project"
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
              As part of a three-person engineering team in ME 201, we designed and built a
              fully autonomous crane system from the ground up. The objective was to complete
              a precisely defined engineering challenge — lift a specified load, autonomously
              drive a set distance, and accurately deposit the load at a target location.
              The project demanded a seamless integration of mechanical design, structural
              analysis, and embedded systems programming across hundreds of hours of
              collaborative work.
            </p>
            <h3 style={{ color: "#00aaff" }}>Design & Engineering</h3>
            <p style={{ color: "#cccccc" }}>
              The entire crane system was designed from scratch in CAD, allowing the team
              to virtually prototype and stress-test structural members before committing
              to physical fabrication. Extensive pre-build calculations were performed to
              determine load distributions, moment arms, and stability thresholds — ensuring
              the crane could safely handle the required payload without structural failure
              or tipping. Material selection and geometric optimization were key drivers
              throughout the design process.
            </p>
            <h3 style={{ color: "#00aaff" }}>Functionality & Automation</h3>
            <p style={{ color: "#cccccc" }}>
              An Arduino microcontroller served as the brain of the system, coordinating
              three core functionalities: autonomous ground locomotion, precision crane
              arm actuation for lifting and lowering the payload, and dynamic counterweight
              positioning to maintain stability throughout operation. The counterweight
              system was a critical engineering challenge — it was programmed to shift
              in real time as the crane arm extended and retracted, preventing the system
              from tipping under load. All motion sequences were carefully tuned through
              iterative testing to ensure reliable and repeatable performance.
            </p>
            <h3 style={{ color: "#00aaff" }}>What I Learned</h3>
            <p style={{ color: "#cccccc" }}>
              This project was one of the most comprehensive engineering experiences of
              my academic career, spanning mechanical design, structural analysis, CAD
              modeling, fabrication, and embedded systems programming. Working within a
              team under real engineering constraints reinforced skills in collaborative
              problem solving, technical communication, and the iterative design process
              — from initial concept all the way through to a fully functional physical system.
            </p>
            <h3 style={{ color: "#00aaff" }}>Demo Video</h3>
            <div style={{
              position: "relative",
              zIndex: 3,
              marginBottom: "30px",
              borderRadius: "8px",
              overflow: "hidden",
              border: "1px solid #0077b6",
            }}>
              <iframe
                width="100%"
                height="400px"
                src="https://www.youtube.com/embed/VmnEWTnlXfQ"
                title="Crane Project Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ display: "block" }}
              />
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Crane;
