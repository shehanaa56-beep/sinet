import React from "react";

function Courses() {
  const courses = [
    { image: "/images/s1.JPG", link: "/software-courses" },
    { image: "/images/s2.JPG", link: "/accounting-courses" },
    { image: "/images/s3.JPG", link: "/design-courses" },
    { image: "/images/s5.JPG", link: "/networking-courses" },
  ];

  return (
    <section className="courses-section">
      <h2 className="courses-title">Click here to choose your course:</h2>

      <div className="courses-grid">
        {courses.map((course, index) => (
          <div key={index} className="course-wrapper">
            <a href={course.link}>
              <div className="course-box">
                <img
                  src={course.image}
                  alt={`Course ${index + 1}`}
                  className="course-image"
                />
              </div>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;
