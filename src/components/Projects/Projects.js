import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

function Projects() {
  return (
    <Container fluid className="project-section page-fade">
      <Particle />
      <Container style={{ position: "relative", zIndex: 1 }}>
        <h1 className="project-heading">
          My Recent <strong style={{ color: "#00aaff" }}>Works</strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
  <ProjectCard
    imgPath={null}
    title="Robotic Table"
    inProgress={true}
    description="Designing an autonomous robotic table utilizing Carterpillar walking legs and environmental sensors to navigate and adapt to its surroundings."
    detailLink="/project/robotictable"
  />
</Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath="/windmill.jpg"
              title="Windmill Build"
              description="Designed and built a Vertical Axis Wind Turbine (VAWT) using deformed PVC blades, 3D printed components, and a DC motor system that generates electricity to power outdoor lighting."
              detailLink="/project/windmill"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath="/cranepic.png"
              title="Crane Build — ME 201"
              description="As part of a three-person engineering team in ME 201, we designed and built a fully autonomous crane system from the ground up."
              detailLink="/project/crane"
            />
          </Col>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath="/airplane.jpg"
              title="Electric & Hydrogen Aircraft - EPD 275"
              description="Semester-long independent research project on sustainable aviation, culminating in three technical presentations on electric and hydrogen powered aircraft delivered in a simulated investor pitch environment."
              detailLink="/project/aircraft"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;

