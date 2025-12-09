import React from "react";
import "./Services.css";

function Services() {
  return (
    <div className="services">
      <h1 className="services-title">My Services</h1>
      <p className="services-subtitle">
        I provide high-quality web development services to help businesses grow.
      </p>

      <div className="services-container">
        
        <div className="service-card">
          <span className="icon">💻</span>
          <h2>Frontend Development</h2>
          <p>
            Building responsive, modern, and interactive web interfaces using
            React, HTML, CSS, and JavaScript.
          </p>
        </div>

        <div className="service-card">
          <span className="icon">📱</span>
          <h2>Responsive Design</h2>
          <p>
            Ensuring websites work perfectly across all screen sizes and provide
            a smooth user experience.
          </p>
        </div>

        <div className="service-card">
          <span className="icon">⚙️</span>
          <h2>API Integration</h2>
          <p>
            Connecting your frontend to backend services using Fetch, Axios, and
            REST APIs.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Services;
