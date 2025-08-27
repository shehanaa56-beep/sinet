import React from "react";

function Header() {
  return (
    <header className="header">
      <div className="logo">SINET</div>

      <button className="help-btn">Help Line</button>

      <a
        href="https://wa.me/917059800700"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
      >
        WhatsApp
      </a>
    </header>
  );
}

export default Header;


