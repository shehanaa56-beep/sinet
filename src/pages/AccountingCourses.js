import React from "react";
import { Link } from "react-router-dom";

function AccountingCourses() {
  const courses = [
    { name: "SAP FI-CO", brochure: "#" },
    { name: "SAP MM", brochure: "#" },
    { name: "SAP SD", brochure: "#" },
    { name: "SAP PP", brochure: "#" },
    { name: "SAP BOne", brochure: "#" },
    { name: "SAP HANA", brochure: "#" },
  ];

  const classDetails = [
    { available: "Online Class", time: "Half Day Daily" },
    { available: "Offline Class", time: "Daily 3 Hours" },
    { available: "Regular Class", time: "Daily 1 Hour" },
    { available: "Weekend Class", time: "Weekly 5 Hours" },
    { available: "Evening & Night", time: "Customized" },
  ];

  return (
    <>
      <section>
        <div className="software-container">
          {/* Main Accounting Courses Section */}
          <h2 className="software-title">Welcome You!</h2>
          <p className="software-subtitle">
            Click here to choose Professional Course:
          </p>

          <div className="software-grid">
            <Link to="/courses/pdacc" className="software-circle">
              <span>PDBFM</span>
              <small>Professional Diploma in business finance management</small>
            </Link>

            <Link to="/courses/dacc" className="software-circle">
              <span>DBFM</span>
              <small>Diploma in business finance management</small>
            </Link>

            <Link to="/courses/dtax" className="software-circle">
              <span>DIFS</span>
              <small>Diploma in international finance systems</small>
            </Link>

            <Link to="/courses/dafm" className="software-circle">
              <span>DIAG</span>
              <small>Diploma in indian accounting and gst</small>
            </Link>
          </div>
        </div>
      </section>

      {/* Placement Courses Section */}
      <section className="placement-section">
        <div className="placement-container">
          {/* LEFT SIDE (Heading Only) */}
          <div className="left-side">
            <h2>
              Authorized SAP <br /> ERP courses with <br /> SAP ID and SAP Certification
            </h2>
          </div>

          {/* RIGHT SIDE (Courses + Class Table) */}
          <div className="right-side">
            {/* Courses grid */}
            <div className="placement-grid">
              {courses.map((course, index) => (
                <div key={index} className="placement-card">
                  <p className="course-name">{course.name}</p>
                  <a
                    href={course.brochure}
                    className="brochure-btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Brochure
                  </a>
                </div>
              ))}
            </div>

            {/* Class Boxes */}
            <p className="availability">Class available in any Time!</p>
            <div className="class-boxes">
              {/* Left Box - Class Available */}
              <div className="class-box">
                <div className="class-header">CLASS AVAILABLE</div>
                <ul>
                  {classDetails.map((cls, index) => (
                    <li key={index}>{cls.available}</li>
                  ))}
                </ul>
              </div>

              {/* Right Box - Class Time */}
              <div className="class-box">
                <div className="class-header">CLASS TIME</div>
                <ul>
                  {classDetails.map((cls, index) => (
                    <li key={index}>{cls.time}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        {/* Programming Courses Section */}
        <h2 className="software-title">Accounting Tools & Software</h2>
        <p className="software-subtitle">
          Gain expertise in the most in-demand accounting tools here.
        </p>

        <div className="programming-grid">
          <Link to="/courses/tally" className="programming-card"><span>TALLY</span></Link>
          <Link to="/courses/excel" className="programming-card"><span>EXCEL</span></Link>
          <Link to="/courses/quickbooks" className="programming-card"><span>QUICKBOOKS</span></Link>
          <Link to="/courses/sapfi" className="programming-card"><span>SAP FI</span></Link>
          <Link to="/courses/msaccess" className="programming-card"><span>MS ACCESS</span></Link>
          <Link to="/courses/zoho" className="programming-card"><span>ZOHO</span></Link>
        </div>
      </section>
    </>
  );
}

export default AccountingCourses;

