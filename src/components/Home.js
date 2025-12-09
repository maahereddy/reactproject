import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to My Portfolio</h1>
        <p>I am a Frontend Developer who builds clean and responsive web interfaces.</p>

        <div className="buttons">
          <button className="btn primary">View Projects</button>
          <button className="btn secondary">Contact Me</button>
        </div>
      </div>

      <div className="features">
        <div className="card">
          <h2>🚀 Fast Performance</h2>
          <p>Optimized and clean code for smooth experience.</p>
        </div>

        <div className="card">
          <h2>🎨 Modern UI</h2>
          <p>Attractive and responsive UI for all devices.</p>
        </div>

        <div className="card">
          <h2>⚙️ Clean Code</h2>
          <p>Well-structured components with reusability.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
