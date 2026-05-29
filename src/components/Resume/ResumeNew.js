import React, { useState, useEffect } from "react";
import { Container, Row } from "react-bootstrap";
import Particle from "../Particle";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(1200);

  useEffect(() => {
    setWidth(window.innerWidth);
  }, []);

  const downloadBtn = {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    color: "#aaaaaa",
    fontSize: "0.95em",
    textDecoration: "none",
    border: "1px solid #333333",
    padding: "10px 24px",
    borderRadius: "30px",
    letterSpacing: "0.1em",
    transition: "all 0.3s ease",
    backgroundColor: "transparent",
    maxWidth: "250px",
    justifyContent: "center",
  };

  return (
    <div>
      <Container fluid className="resume-section">
        <Particle />
        <Row style={{ justifyContent: "center", position: "relative", paddingTop: "20px" }}>
          <a href="/resume.pdf" download="Kaustav_Bhattacharya_Resume.pdf" style={downloadBtn}
            onMouseEnter={e => { e.currentTarget.style.color = "#00aaff"; e.currentTarget.style.borderColor = "#00aaff"; e.currentTarget.style.boxShadow = "0 0 15px rgba(0,170,255,0.3)"; e.currentTarget.style.backgroundColor = "rgba(0,170,255,0.05)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "#aaaaaa"; e.currentTarget.style.borderColor = "#333333"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.backgroundColor = "transparent"; }}
          >
            <AiOutlineDownload style={{ fontSize: "1.2em" }} />
            Download Resume
          </a>
        </Row>

        <Row className="resume">
          <Document file="/resume.pdf" className="d-flex justify-content-center">
            <Page pageNumber={1} scale={width > 786 ? 1.7 : 0.6} />
          </Document>
        </Row>

        <Row style={{ justifyContent: "center", position: "relative", paddingBottom: "20px" }}>
          <a href="/resume.pdf" download="Kaustav_Bhattacharya_Resume.pdf" style={downloadBtn}
            onMouseEnter={e => { e.currentTarget.style.color = "#00aaff"; e.currentTarget.style.borderColor = "#00aaff"; e.currentTarget.style.boxShadow = "0 0 15px rgba(0,170,255,0.3)"; e.currentTarget.style.backgroundColor = "rgba(0,170,255,0.05)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "#aaaaaa"; e.currentTarget.style.borderColor = "#333333"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.backgroundColor = "transparent"; }}
          >
            <AiOutlineDownload style={{ fontSize: "1.2em" }} />
            Download Resume
          </a>
        </Row>
      </Container>
    </div>
  );
}

export default ResumeNew;