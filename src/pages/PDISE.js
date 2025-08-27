import React from "react";

const PDISE = () => {
  return (
    <div className="pdise-container">
      <h2 className="pdise-title">We are happy to help you!</h2>
      <p className="pdise-subtitle">
        WhatsApp any Time for Course Details!
      </p>

      <h3 className="pdise-text">
        Just Click here to get course details on WhatsApp:
      </h3>

      {/* WhatsApp Button */}
     <img src="images/whatsapp.jpg" alt="WhatsApp" className="pdise-whatsapp" />

      <h3 className="pdise-text">Or Please Give your Mobile Number:</h3>

      {/* Form */}
      <form className="pdise-form">
        <input
          type="text"
          placeholder="Mobile Number.."
          className="pdise-input"
        />
        <button type="submit" className="pdise-button">
          Submit
        </button>
      </form>

      <p className="pdise-call">
        Or Call us: <br />
        <a href="tel:8086800700">8086 800 700</a> |{" "}
        <a href="tel:7059800700">7059 800 700</a>
      </p>
    </div>
  );
};

export default PDISE;
