import React, { useState, useEffect } from "react";
import Preloader from "../src/components/Pre";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Windmill from "./components/Projects/ProjectDetails/Windmill";
import Crane from "./components/Projects/ProjectDetails/Crane";
import Aircraft from "./components/Projects/ProjectDetails/Aircraft";
import RoboticTable from "./components/Projects/ProjectDetails/RoboticTable";
import Footer from "./components/Footer";
import Resume from "./components/Resume/ResumeNew";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Navigate,
  useLocation
} from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import "./style.css";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

function AnimatedRoutes() {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState("fadeIn");

  useEffect(() => {
    if (location !== displayLocation) {
      setTransitionStage("fadeOut");
    }
  }, [location, displayLocation]);

  return (
    <div
      className={transitionStage}
      onAnimationEnd={() => {
        if (transitionStage === "fadeOut") {
          setDisplayLocation(location);
          setTransitionStage("fadeIn");
        }
      }}
    >
      <Routes location={displayLocation}>
        <Route path="/" element={<Home />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/project" element={<Projects />} />
        <Route path="/project/windmill" element={<Windmill />} />
        <Route path="/project/crane" element={<Crane />} />
        <Route path="/project/aircraft" element={<Aircraft />} />
        <Route path="/project/robotictable" element={<RoboticTable />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

function App() {
  const [load, upadateLoad] = useState(true);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      upadateLoad(false);
      setTimeout(() => setFadeIn(true), 500);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <Preloader load={load} />
      <Navbar />
<div
  className="App"
  id={load ? "no-scroll" : "scroll"}
  style={{
    opacity: fadeIn ? 1 : 0,
    transition: "opacity 1.5s ease-in-out",
    backgroundColor: "#000000",
    minHeight: "100vh",
  }}
>
  <ScrollToTop />
  <div style={{ position: "relative", zIndex: 0 }}>
    <AnimatedRoutes />
    <Footer />
  </div>
</div>
    </Router>
  );
}

export default App;

