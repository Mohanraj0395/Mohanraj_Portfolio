import React, { useState } from "react";

function Resume() {
  const [showResume, setShowResume] = useState(false);

  const handleToggleResume = () => {
    setShowResume(!showResume);
  };

  return (
    <section id="resume">
      <h2>Resume</h2>
      <p>Click below to view or download my complete resume.</p>

      <div className="resume-buttons">
        <button onClick={handleToggleResume} className="button">
          {showResume ? "Hide Resume" : "View Resume"}
        </button>
        <a href="/resume.pdf" download className="button download">
          Download Resume
        </a>
      </div>

      {showResume && (
        <div className="resume-viewer">
          <iframe
            src="/resume.pdf"
            title="Mohan's Resume"
            width="100%"
            height="600px"
            style={{ border: "none", borderRadius: "10px", marginTop: "20px" }}
          ></iframe>
        </div>
      )}
    </section>
  );
}

export default Resume;
