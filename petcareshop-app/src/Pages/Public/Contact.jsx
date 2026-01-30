import React, { useState } from "react";
import PageContainer from "../../Component/Layout/PageContainer";
import "./Contact.css";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <PageContainer>
      <div className="contact-page">

        {/* --- Introduction --- */}
        <section className="contact-intro">
          <h1>Contact PetCare</h1>
          <p>
            We are always ready to assist you. Send us any questions, feedback, or service requests, and we will respond promptly.
          </p>
        </section>

        {/* --- Main content --- */}
        <div className="contact-content">

          {/* Company Information */}
          <section className="contact-info">
            <h2>Company Information</h2>
            <ul>
              <li><strong>Address:</strong> 123 ABC Street, XYZ Ward, Ho Chi Minh City</li>
              <li><strong>Email:</strong> support@petcare.com</li>
              <li><strong>Phone:</strong> 0123 456 789</li>
              <li><strong>Working Hours:</strong> Mon - Sat: 8:00 AM - 5:00 PM</li>
            </ul>

            {/* Map */}
            <div className="map-container">
              <iframe
                title="PetCare Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.123456!2d106.700000!3d10.770000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3175290000000000%3A0x123456789abcdef!2sPetCare!5e0!3m2!1sen!2s!4v1690000000000!5m2!1sen!2s"
                width="100%"
                height="250"
                style={{ border: 0, borderRadius: "12px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </section>

          {/* Contact Form */}
          <section className="contact-form">
            {!sent ? (
              <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
                <label>
                  Name
                  <input type="text" placeholder="Enter your name" required />
                </label>
                <label>
                  Email
                  <input type="email" placeholder="Enter your email" required />
                </label>
                <label>
                  Phone
                  <input type="tel" placeholder="Enter your phone number" />
                </label>
                <label>
                  Message
                  <textarea placeholder="Enter your message" rows={6} required />
                </label>
                <button type="submit">Send</button>
              </form>
            ) : (
              <div className="sent-message">
                🎉 Thank you! We will reply via email soon.
              </div>
            )}
          </section>
        </div>

        {/* --- Footer --- */}
        <section className="contact-footer">
          <p>
            Follow us on social media to get the latest news about pets and care products!
          </p>
        </section>

      </div>
    </PageContainer>
  );
}
