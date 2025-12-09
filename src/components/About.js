import React from "react";
import "./About.css";
import images from "./free.jpg"

function About() {
  return (
    <div className="about">
      <div className="about-container">
        <div className="about-text">
          <h1>About Me</h1>
          <p>
            I am a passionate Frontend Developer who loves building clean,
            responsive and user-friendly web applications. I focus on writing
            clean code, improving UI/UX, and creating smooth interactions.
          </p>

          <ul>
            <li>✔ Strong knowledge of HTML, CSS, JavaScript</li>
            <li>✔ Experience with React and modern UI design</li>
            <li>✔ Passionate about UI/UX and animations</li>
            <li>✔ Always learning new technologies</li>
          </ul>
        </div>

        <div className="about-image">
          <img
            src={images}
            alt="Profile"
          />
        </div>
      </div>
    </div>
  );
}

export default About;
