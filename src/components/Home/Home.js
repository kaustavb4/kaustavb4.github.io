import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import { AiFillGithub, AiOutlineMail } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row className="justify-content-center">
            <Col md={10} className="home-header" style={{ textAlign: "center" }}>
              <h1 style={{ paddingBottom: 15 }} className="heading">
  Hi There!{" "}
  <span className="robot" role="img" aria-labelledby="robot">
    🤖
  </span>
</h1>
              <h1 className="heading-name">
                I'M
                <strong className="main-name"> KAUSTAV BHATTACHARYA</strong>
              </h1>
              <div style={{ padding: 50, textAlign: "center" }}>
                <Type />
              </div>
            </Col>
          </Row>
        </Container>
      </Container>
      <Container fluid style={{ position: "relative", background: "#000000" }}>
        <Particle />
        <Home2 />
        <Row style={{ paddingTop: "50px", paddingBottom: "80px" }}>
          <Col md={12} className="home-about-social">
            <h1>Find Me On</h1>
            <p>
              Feel free to <span style={{ color: "#00aaff" }}>connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a href="https://github.com/kaustavb4" target="_blank" rel="noreferrer" className="icon-colour home-social-icons">
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a href="https://www.linkedin.com/in/kaustav-bhattacharya-92559632a" target="_blank" rel="noreferrer" className="icon-colour home-social-icons">
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a href="mailto:kbhattacharya247@gmail.com" target="_blank" rel="noreferrer" className="icon-colour home-social-icons">
                  <AiOutlineMail />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home;

