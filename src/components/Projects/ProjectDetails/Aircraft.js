import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../../Particle";
import { Link } from "react-router-dom";

function Aircraft() {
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
              Sustainable Aviation — <span style={{ color: "#ffffff" }}>Electric & Hydrogen Aircraft</span>
            </h1>
            <p style={{ color: "#666666", fontSize: "0.9em" }}>UW-Madison · Class Project · Summer 2025</p>
            <div style={{ marginBottom: "30px", position: "relative", zIndex: 3 }}>
  <img
    src="/airplane.jpg"
    alt="Aircraft Project"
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
              Over the course of a full semester, I independently researched one of the most
              pressing challenges in modern aerospace engineering — the environmental
              sustainability of commercial aviation. Through rigorous analysis of academic
              articles, industry reports, and technical literature, I developed a comprehensive
              understanding of both the scale of the problem and the emerging technologies
              positioned to solve it. The course culminated in a series of high-stakes technical
              presentations delivered to the class and an instructor role-playing as a
              corporate investor evaluating the viability of each proposed solution.
            </p>

            <h3 style={{ color: "#00aaff" }}>Presentation I — Electric Powered Aircraft</h3>
            <p style={{ color: "#cccccc" }}>
              The first presentation focused on electric propulsion as a near-term solution
              to aviation's carbon footprint. Drawing from extensive research into battery
              energy density, electric motor efficiency, and existing commercial prototypes,
              I constructed and delivered a detailed slideshow outlining the current state
              of electric aviation, its limitations, and its most promising applications.
              The presentation was delivered in a simulated investor pitch environment,
              requiring not only technical accuracy but also the ability to communicate
              complex engineering concepts persuasively to a non-specialist audience.
            </p>

            <h3 style={{ color: "#00aaff" }}>Presentation II — Hydrogen Powered Aircraft</h3>
            <p style={{ color: "#cccccc" }}>
              The second presentation shifted focus to hydrogen as a longer-term, higher-energy
              alternative to conventional jet fuel. This presentation generated significant
              engagement from the audience, sparking an extended Q&A session in which
              classmates and the instructor challenged key assumptions around hydrogen
              infrastructure, safety, storage technology, and scalability. Fielding these
              questions in real time demonstrated a thorough command of the subject matter
              and the ability to defend technical positions under pressure.
            </p>

            <h3 style={{ color: "#00aaff" }}>Presentation III — Final Verdict</h3>
            <p style={{ color: "#cccccc" }}>
              The final presentation served as a culminating technical argument — a rigorous,
              evidence-based assessment of whether hydrogen powered aviation represents a
              genuinely viable path forward for the industry. This required synthesizing
              an entire semester of research into a clear, well-structured conclusion,
              delivered with precision and confidence. Significant emphasis was placed on
              polished delivery, technical depth, and the ability to anticipate and address
              counterarguments — skills that mirror the demands of real-world engineering
              communication at the professional level.
            </p>

            <h3 style={{ color: "#00aaff" }}>What I Learned</h3>
            <p style={{ color: "#cccccc" }}>
              This project fundamentally sharpened my ability to conduct independent
              engineering research, synthesize technical information from diverse sources,
              and communicate findings with clarity and conviction. Beyond the technical
              content, it developed critical professional skills — constructing persuasive
              arguments, presenting under pressure, and engaging with challenging questions
              in a high-stakes environment. It reinforced my belief that sustainability
              will be one of the defining engineering challenges of the next generation,
              and deepened my commitment to working at that intersection.
            </p>
            <h3 style={{ color: "#00aaff" }}> Final Presentation Slides</h3>
            <div style={{
              position: "relative",
              zIndex: 3,
              marginBottom: "30px",
              borderRadius: "8px",
              overflow: "hidden",
              border: "1px solid #0077b6",
            }}>
              <iframe
                src="https://docs.google.com/presentation/d/e/2PACX-1vTFkbMyzuTg057Zn-UGIzcyJKUvzQpRcEMg15UIj2OCxiKnaalsiZClj05PQwh6zA/pubembed?start=true&loop=true&delayms=5000"
                frameBorder="0"
                width="100%"
                height="500px"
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

export default Aircraft;

