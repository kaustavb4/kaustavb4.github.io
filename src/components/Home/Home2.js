import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row className="justify-content-center">
          <Col md={8} className="home-about-description" style={{ textAlign: "center" }}>
            <h1 style={{ fontSize: "2.6em" }}>
              ABOUT <span style={{ color: "#00aaff" }}> ME </span> 
            </h1>
            <p className="home-about-body" style={{ textAlign: "center" }}>
              I'm a Mechanical Engineering student at the University of
              Wisconsin–Madison with a minor in Data Science, passionate about
              building systems at the intersection of robotics and
              environmental sustainability.
              <br />
              <br />
              I'm comfortable working with
              <i>
                <b style={{ color: "#00aaff" }}>
                  {" "}
                  Python, MATLAB, and CAD tools{" "}
                </b>
              </i>
              — and I enjoy applying engineering principles to real-world
              research problems.
              <br />
              <br />
              My key areas of interest include
              <i>
                <b style={{ color: "#00aaff" }}>
                  {" "}
                  robotics, adaptive locomotion systems,{" "}
                </b>
              </i>
              and finding innovative ways to make machines more responsive to
              their environments.
              <br />
              <br />
              Outside of academics, I'm involved in
              <b style={{ color: "#00aaff" }}> making music </b> and compete in
              intramural{" "}
              <i>
                <b style={{ color: "#00aaff" }}>basketball and soccer.</b>
              </i>
            </p>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;
