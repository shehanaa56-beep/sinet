import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaPhone, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Title */}
        <h2 className="footer-title">Contact US!</h2>

        {/* Contact Sections */}
        <div className="footer-sections">
          
          {/* Perinthalmanna */}
          <div className="footer-column">
            <h3>
              <FaMapMarkerAlt className="icon" /> Perinthalmanna
            </h3>
            <p className="location">MALAPPURAM</p>
            <p>
              SINET Education, <br />
              First Floor, City Complex, Near Traffic Junction, <br />
              Calicut Road, Perinthalmanna, <br />
              Malappuram DT, Kerala, India. <br />
              Pin 679322
            </p>
            <div className="phones">
              <p><FaPhoneAlt className="icon" /> 8086 800 700</p>
              <p><FaPhoneAlt className="icon" /> 7059 800 700</p>
              <p><FaPhoneAlt className="icon" /> 9946 668 186</p>
              <p><FaPhone className="icon" /> 04933 227 816</p>
            </div>
            <p className="email"><FaEnvelope className="icon" /> info@sinet.in</p>
          </div>

          {/* Manjeri */}
          <div className="footer-column">
            <h3>
              <FaMapMarkerAlt className="icon" /> Manjeri
            </h3>
            <p className="location">MALAPPURAM</p>
            <p>
              SINET Education, <br />
              2nd Floor, MKM Complex, Above SBI ATM, <br />
              Opp New Bus Stand, Pandikkad Road, <br />
              Manjeri, Malappuram DT, Kerala, India
            </p>
            <div className="phones">
              <p><FaPhoneAlt className="icon" /> 8943 800 700</p>
              <p><FaPhoneAlt className="icon" /> 9946 668 186</p>
            </div>
          </div>

          {/* Affiliates */}
          <div className="footer-column">
            <h3>
              <FaMapMarkerAlt className="icon" /> SINET Affiliate Educational Services available:
            </h3>
            <p>
              Kuttippuram, Edappal, Valancheri, Malappuram, Nilambur, <br />
              Mannarkkad, Pattambi, Cherpulassery, Wandoor, <br />
              Pandikkad, Gudallore
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
