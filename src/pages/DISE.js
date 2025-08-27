import React from "react";

const DISE = () => {
  return (
    <div className="pdise-container">
      <h2 className="pdise-title">Welcome to DISE</h2>
      <p className="pdise-subtitle">
        Diploma in Software Engineering – Learn Full Stack Development.
      </p>

      <h3 className="pdise-text">Get Course Details on WhatsApp:</h3>
      <a
        href="https://wa.me/918086800700"
        target="_blank"
        rel="noopener noreferrer"
      >
       <img src="images/whatsapp.jpg" alt="WhatsApp" className="pdise-whatsapp" />
      </a>

      <h3 className="pdise-text">Or Submit Your Mobile Number:</h3>
      <form className="pdise-form">
        <input type="text" placeholder="Mobile Number.." className="pdise-input" />
        <button type="submit" className="pdise-button">Submit</button>
      </form>

      <p className="pdise-call">
        Or Call us: <br />
        <a href="tel:8086800700">8086 800 700</a> |{" "}
        <a href="tel:7059800700">7059 800 700</a>
      </p>
    </div>
  );
};

export default DISE;
