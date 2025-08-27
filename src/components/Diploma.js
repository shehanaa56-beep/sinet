import React from "react";

function DiplomaSection() {
  const diplomas = [
    { code: "DBFM", name: "Diploma in Business Finance Management" },
    { code: "DISE", name: "Diploma in Software Engineering" },
    { code: "DITA", name: "Diploma in Information Technology & Application" },
    { code: "DGID", name: "Diploma in Graphics & Interior Designing" },
  ];

  return (
    <section className="diploma-section">
      <h2 className="title">Join for Hot Diplomas</h2>
      <p className="subtitle">
        "Sinet education Crafted Diploma programs using the best of industry and
        career-demanding Tools and Practices"
      </p>

      <div className="diploma-grid">
        {diplomas.map((diploma, index) => (
          <div key={index} className="diploma-box">
            <h3>{diploma.code}</h3>
            <p>{diploma.name}</p>
            <button className="brochure-btn">Brochure</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DiplomaSection;
