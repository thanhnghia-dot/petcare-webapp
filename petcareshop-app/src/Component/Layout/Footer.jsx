import React from "react";
import { NavLink } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-left">
          <h2>PetCare</h2>
          <p>Your trusted companion for pet care & adoption.</p>
        </div>

      

        <div className="footer-right">
          <h3>Contact Us</h3>
          <p>Email: support@petcare.com</p>
          <p>Phone: +84 123 456 789</p>
          <p>Address: 123 Pet Street, Hanoi, Vietnam</p>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; {year} PetCare. All rights reserved.
      </div>
    </footer>
  );
}
