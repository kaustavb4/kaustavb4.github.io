import React from "react";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";

function ProjectCards(props) {
  return (
    <Card className="project-card-view" style={{ height: "100%", backgroundColor: "#050505", border: "1px solid rgba(255,255,255,0.15)" }}>
      {props.imgPath ? (
        <Card.Img variant="top" src={props.imgPath} alt="card-img" />
      ) : (
        <div style={{
          height: "200px",
          backgroundColor: "#080808",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderBottom: "1px solid #0077b6",
        }}>
          <span style={{ color: "#333333", fontSize: "1em" }}>Image Coming Soon</span>
        </div>
      )}
      <Card.Body style={{ display: "flex", flexDirection: "column", padding: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
          <Card.Title style={{
            color: "#00aaff",
            fontSize: "1.3em",
            fontWeight: "700",
            letterSpacing: "0.05em",
            margin: 0,
          }}>
            {props.title}
          </Card.Title>
          {props.inProgress && (
            <span style={{
              padding: "3px 10px",
              borderRadius: "20px",
              border: "1px solid #00aaff",
              color: "#00aaff",
              fontSize: "0.65em",
              letterSpacing: "0.1em",
              whiteSpace: "nowrap",
              animation: "pulse 1.5s ease-in-out infinite",
            }}>
              ● IN PROGRESS
            </span>
          )}
        </div>
        <div style={{
          height: "1px",
          backgroundColor: "#111111",
          marginBottom: "10px",
        }} />
        <Card.Text style={{ textAlign: "justify", color: "#aaaaaa", flexGrow: 1, fontSize: "0.9em" }}>
          {props.description}
        </Card.Text>
        <Link
          to={props.detailLink}
          style={{
            marginTop: "15px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            color: "#aaaaaa",
            fontSize: "0.85em",
            textDecoration: "none",
            border: "1px solid #333333",
            padding: "8px 18px",
            borderRadius: "30px",
            letterSpacing: "0.1em",
            transition: "all 0.3s ease",
            backgroundColor: "transparent",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = "#00aaff";
            e.currentTarget.style.borderColor = "#00aaff";
            e.currentTarget.style.boxShadow = "0 0 15px rgba(0, 170, 255, 0.3)";
            e.currentTarget.style.backgroundColor = "rgba(0, 170, 255, 0.05)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = "#aaaaaa";
            e.currentTarget.style.borderColor = "#333333";
            e.currentTarget.style.boxShadow = "none";
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          Learn More →
        </Link>
      </Card.Body>
    </Card>
  );
}

export default ProjectCards;

