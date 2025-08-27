import React,{useState} from "react";

function PlacementCourses() {
  const courses = [
    { name: "SAP FI-CO", brochure: "#" },
    { name: "PYTHON F-STACK", brochure: "#" },
    { name: "CCNP CCNA", brochure: "#" },
    { name: "SAP MM", brochure: "#" },
    { name: "Flutter Dart", brochure: "#" },
    { name: "Azure ADMIN", brochure: "#" },
  ];

  const classDetails = [
    { available: "Online Class", time: "Half Day Daily" },
    { available: "Offline Class", time: "Daily 3 Hours" },
    { available: "Regular Class", time: "Daily 1 Hour" },
    { available: "Weekend Class", time: "Weekly 5 Hours" },
    { available: "Evening & Night", time: "Customized" },
  ];
// Diploma programs
  const diplomas = [
    { code: "DBFM", title: "Diploma in Business & Financial Management", brochure: "#" },
    { code: "DISE", title: "Diploma in Information Systems Engineering", brochure: "#" },
    { code: "DITA", title: "Diploma in Information Technology & Application", brochure: "#" },
    { code: "DGID", title: "Diploma in Graphics & Interior Designing", brochure: "#" },
  ];

// Hot Trending Courses
  const trendingCourses = [
    { name: "MERN STACK - Full Stack Development", btn: "#" },
    { name: "Python Full Stack Development", btn: "#" },
  ];

 // Accordion Data
  const shortTermCategories = [
    {
      title: "Financial Accounting Courses",
      courses: [
        "SAP FICO Course",
        "SAP MM Course",
        "SAP Logistics (SAP Business One) Course",
        "SAP Finance and Banking (SAP Business One) Course",
        "SAP Logistics and Financials with Banking (SAP Business One) Course",
      ],
    },
    {
      title: "Software Development Courses",
      courses: [
        "Python Full Stack",
        "MERN Stack",
        "Java Full Stack",
        "Flutter & Dart",
        "C# .NET Development",
      ],
    },
    {
      title: "Networking Cloud Courses",
      courses: [
        "CCNA",
        "CCNP",
        "AWS Cloud",
        "Microsoft Azure",
        "Google Cloud Platform",
      ],
    },
    {
      title: "CAD and Multimedia Courses",
      courses: [
        "AutoCAD",
        "3ds Max",
        "Revit Architecture",
        "Photoshop & Illustrator",
        "Premiere Pro & After Effects",
      ],
    },
  ];

  // Track which accordion is open
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const advantages = [
    "Sinet is an ISO 9001: 2015 Certified educational organization.",
    "Sinet academic team has 20+ years of experience in education and training.",
    "Sinet is the only WATO Guarantee Offered Institute (Warranty against Technology Obsolescence).",
    "Sinet courses are highly affordable and give value for money.",
    "24 Hour broadband connection and Wi-Fi enabled campus.",
    "Sinet has collaborative associations with global education leaders.",
    "Regional tie-ups with Government agencies for education and training.",
    "Sinet is a licensed SAP user since 2012.",
    "Sinet is one of the certification facilitators of global certification leaders like Microsoft, Oracle, Redhat, Cisco, SAP, etc.",
    "Sinet offers effective job placement training, self-internship, experience certificates after job training, and job searching support.",
    "Sinet provides IEEE project solutions and assistance for engineering students.",
    "Sinet gives educational loans at 0% interest.",
    "Sinet runs \"Earn while learn\" support program for financially poor students.",
    "Sinet maintains academically and professionally qualified and experienced faculties.",
    "Sinet is one of the top-ranked educational brands in India by leading public review companies.",
    "Sinet Education Trained more than 10,000+ Students.",
    "Internship Facility available for selected Courses.",
    "Sinet Conducts Free Job Placement and Skill enhancement Training.",
    "Sinet Education offers Best Alumni services."
  ];


  return (
    <>
    {/* Placement Courses Section */}
    <section className="placement-section">
      <div className="placement-container">
        {/* LEFT SIDE (Heading Only) */}
        <div className="left-side">
          <h2>
            Master the Best <br /> Placement Oriented <br /> Courses from SINET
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


{/* Diploma Programs Section */}
      <section className="diploma-section">
        <h2>Diploma Programs</h2>
        <p className="diploma-subtext">Choose from our specialized diploma courses</p>

        <div className="diploma-grid">
          {diplomas.map((dip, idx) => (
            <div key={idx} className="diploma-card">
              <h3>{dip.code}</h3>
              <p>{dip.title}</p>
              <a
                href={dip.brochure}
                className="brochure-btn"
                target="_blank"
                rel="noreferrer"
              >
                Brochure
              </a>
            </div>
          ))}

{/* SECTION 2 - Hot Trending Courses */}
<div className="trending-section">
  <h1 className="section-title">Hot Trending Courses</h1>

  <div className="trending-grid">
    {trendingCourses.map((course, i) => (
      <div key={i} className="trending-card">
        <h3>{course.name}</h3>
        <a href={course.btn} className="brochure-btn">
          Details
        </a>
      </div>
    ))}
  </div>
</div>


        </div>
      </section>



{/* Short Term Courses Section */}
      <section className="short-term-section">
        <h2>Short Term Courses</h2>
        <p className="short-subtext">
          Select our tailor-made, industry-endorsed crash course programs with Certification.
        </p>

        <div className="short-term-box">
          {shortTermCategories.map((cat, idx) => (
            <div key={idx} className="accordion-item">
              {/* Accordion Header */}
              <div
                className="accordion-header"
                onClick={() => toggleAccordion(idx)}
              >
                {cat.title}{" "}
                <span className="arrow">
                  {openIndex === idx ? "▲" : ">>"}
                </span>
              </div>

              {/* Accordion Content */}
              {openIndex === idx && (
                <ul className="accordion-list">
                  {cat.courses.map((course, i) => (
                    <li key={i}>{course}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

       <section className="job-section" >
  <h1>Job Placements</h1>
  <h2>Click Here</h2>
  <div className="image-row">
    <img src="/images/ss.JPG" alt="Accounting" className="job" />
  </div>
</section>


      </section>

      <section className="features-section">
      <div className="feature-card">
        <div className="circle">
          <img src="/images/1.JPG" alt="Get Certified" />
        </div>
        <h3>Get Certified</h3>
      </div>

      <div className="feature-card">
        <div className="circle">
          <img src="/images/2.JPG" alt="Certificate Verification" />
        </div>
        <h3>Certificate Verification</h3>
      </div>

      <div className="feature-card">
        <div className="circle">
          <img src="/images/3.JPG" alt="Free Career Guidance" />
        </div>
        <h3>Free Career Guidance</h3>
      </div>

      <div className="feature-card">
        <div className="circle">
          <img src="/images/4.JPG" alt="Training Programs" />
        </div>
        <h3>Training Programs</h3>
      </div>

      <div className="feature-card">
        <div className="circle">
          <img src="/images/5.JPG" alt="Job Placement" />
        </div>
        <h3>Job Placement</h3>
      </div>

      <div className="feature-card">
        <div className="circle">
          <img src="images/6.JPG" alt="Career Guidance" />
        </div>
        <h3>Career Guidance</h3>
      </div>
    </section>

<section className="institute-section">
      <div className="institute-text">
        <h1>SINET</h1>
        <h2>REGIONAL JOB TRAINING INSTITUTE IN PERINTALMANNA MALAPPURAM</h2>

        <div className="institute-address">
          <p><span className="icon">📍</span> <strong>SINET Education</strong></p>
          <p>First Floor, City Complex, Near Traffic Junction,<br />
            Calicut Road, Perinthalmanna,<br />
            Malappuram DT, Kerala, India. Pin 679322
          </p>
        </div>

        <div className="institute-phones">
          <p><span className="icon">📱</span> 8086 800 700</p>
          <p><span className="icon">📱</span> 7059 800 700</p>
          <p><span className="icon">📱</span> 9946 668 186</p>
          <p><span className="icon">📱</span> 04933 227 816</p>
        </div>
      </div>

      <div className="institute-image">
        <img src="/images/sinet.JPG" alt="SINET Institute" />
      </div>
    </section>

<section className="job-section" >
  <div className="image-row">
    <img src="/images/a.JPG" alt="Accounting" className="hand " />
  </div>
</section>

<section className="advantages-section">
      <h2>SINET ADVANTAGES</h2>
      <p>(20 Reasons to Join Sinet Institute.)</p>

      <div className="advantages-list">
        {advantages.map((item, index) => (
          <div
            key={index}
            className={`advantage-item ${index % 2 === 0 ? "blue-bg" : "white-bg"}`}
          >
            {item}
          </div>
        ))}
      </div>
    </section>

<section className="google-review-section flex flex-col md:flex-row items-center justify-center gap-6 p-6 bg-white">
  {/* Left: Google Review Logo + Text */}
  <div className="review-left flex flex-col items-start text-left">
  <img src="/images/google.JPG" alt="Google Reviews" className="gog" />
  <p className="text-xl font-medium text-gray-700">
    SINET Institute has more than{" "}
    <span className="text-blue-700 font-bold">
      1900 Google Five-Star reviews!
    </span>
  </p>
</div>

  {/* Right: Google Map */}
  <div className="review-map w-full md:w-[500px] h-[300px] shadow-lg rounded-lg overflow-hidden">
    <iframe
      title="Google Map"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3922.233022772061!2d76.21715017479272!3d10.97686658921861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7d59b7cf7a7c5%3A0x1c1f5b671a3c64f3!2sSINET%20Education!5e0!3m2!1sen!2sin!4v1724500000000!5m2!1sen!2sin"
      width="100%"
      height="100%"
      style={{ border: 0 }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
</section>

    </>

  );
}

export default PlacementCourses;

