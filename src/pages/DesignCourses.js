import React from "react";

function DesignCourses() {
  const courses = [
    { name: "Graphic Design", emi: "₹ 8000" },
    { name: "UI/UX Design", emi: "₹ 9500" },
    { name: "3D Animation", emi: "₹ 12000" },
    { name: "Video Editing", emi: "₹ 7000" },
    { name: "AutoCAD", emi: "₹ 8500" },
    { name: "Interior Design", emi: "₹ 15000" },
  ];

  const diplomaCourses = [
    { name: "DGD", duration: "06 Months", emi: "₹ 3500" },
    { name: "PDGD", duration: "08 Months", emi: "₹ 7000" },
    { name: "MDGD", duration: "10 Months", emi: "₹ 5500" },
  ];

  return (
    <div className="design-wrapper">
      <h2>Sinet Design Institute Welcomes You!</h2>
      <p>Please select your course to know details..</p>

      {/* Hot Courses */}
      <div className="design-hot-banner">
        <h2>Hot Courses</h2>
      </div>

      <div className="design-courses-grid">
        {courses.map((course, index) => (
          <div key={index} className="design-course-card">
            <h3>{course.name}</h3>
            <p className="design-emi">Emi {course.emi}</p>
          </div>
        ))}
      </div>

      {/* Diploma Courses */}
      <div className="design-hot-banner">
        <h2>Design Diploma Courses</h2>
      </div>

      <div className="design-diploma-grid">
        {diplomaCourses.map((course, index) => (
          <div key={index} className="design-diploma-card">
            <h3>{course.name}</h3>
            <p className="design-duration">{course.duration}</p>
            <p className="design-emi">Emi {course.emi}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DesignCourses;

