import React from "react";

const Footer = () => {
  return (
    <div
      style={{
        // minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px",
      }}
    >
      {/* Spinner */}
      <div style={{ marginTop: "40px" }}>
        <div style={{ display: "flex", gap: "10px" }}>
         
        </div>
      </div>

      {/* Footer */}
      <footer style={{ marginBottom: "20px", fontSize: "14px", color: "#555" }}>
        <span style={{ marginRight: "20px" }}>Tesla © 2025</span>
        <a href="#" style={{ marginRight: "20px", color: "#555", textDecoration: "none" }}>
          Privacy & Legal
        </a>
        <a href="#" style={{ marginRight: "20px", color: "#555", textDecoration: "none" }}>
          Contact
        </a>
        <a href="#" style={{ color: "#555", textDecoration: "none" }}>Locations</a>
      </footer>
    </div>
  );
};

export default Footer;
