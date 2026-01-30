import React from "react";
import PageContainer from "../../Component/Layout/PageContainer";
import "./About.css";

export default function About() {
  return (
    <PageContainer>
      <div className="about">

        {/* Overview */}
        <section className="overview">
          <div className="overview-text">
            <h1>About PetCare</h1>
            <p>
              PetCare is a platform connecting pet owners, veterinarians, and animal shelters.
              We provide comprehensive pet care services to ensure your pets are healthy and happy.
            </p>
          </div>
          <div className="overview-image">
            <img src="/images/petcare-overview.jpg" alt="PetCare Overview"/>
          </div>
        </section>

        {/* Mission & Core Values */}
        <section className="mission">
          <h2>Mission & Core Values</h2>
          <div className="mission-cards">
            <div className="card">
              <img src="/images/mission1.png" alt="Care"/>
              <h3>Comprehensive Pet Care</h3>
              <p>Ensuring the health and happiness of your pets.</p>
            </div>
            <div className="card">
              <img src="/images/mission2.png" alt="Community"/>
              <h3>Community Support</h3>
              <p>Connecting shelters and veterinarians to help more pets.</p>
            </div>
            <div className="card">
              <img src="/images/mission3.png" alt="Connection"/>
              <h3>Safe Connections</h3>
              <p>Providing a convenient and safe environment for pet-owner connections.</p>
            </div>
          </div>
        </section>

        {/* Featured Features */}
        <section className="features">
          <h2>Key Features</h2>
          <div className="features-grid">
            <div className="feature">
              <img src="/images/feature1.png" alt="Profile"/>
              <h3>Pet Profile Management</h3>
            </div>
            <div className="feature">
              <img src="/images/feature2.png" alt="Schedule"/>
              <h3>Online Appointment Booking</h3>
            </div>
            <div className="feature">
              <img src="/images/feature3.png" alt="Shelter"/>
              <h3>Find Nearby Animal Shelters</h3>
            </div>
            <div className="feature">
              <img src="/images/feature4.png" alt="Consultation"/>
              <h3>Professional Veterinary Consultation</h3>
            </div>
          </div>
        </section>

        {/* Achievements & Awards */}
        <section className="achievements">
          <h2>Achievements & Awards</h2>
          <div className="achievements-grid">
            <div className="achievement-card">
              <img src="/images/award1.png" alt="Award1"/>
              <p>Outstanding Startup 2024</p>
            </div>
            <div className="achievement-card">
              <img src="/images/award2.png" alt="Award2"/>
              <p>Trusted Pet Care App</p>
            </div>
            <div className="achievement-card">
              <img src="/images/award3.png" alt="Award3"/>
              <p>Top 10 Community-focused Tech Startups</p>
            </div>
          </div>
        </section>

        {/* Company Reputation */}
        <section className="reputation">
          <h2>Company Reputation</h2>
          <p>
            PetCare is committed to transparency, credibility, and quality in all services.
            We are trusted by numerous partners and customers.
          </p>
          <img src="/images/reputation.png" alt="Reputation"/>
        </section>

        {/* Team */}
        <section className="team">
          <h2>Our Team</h2>
          <div className="team-grid">
            <div className="team-member">
              <img src="/images/team1.jpg" alt="Founder"/>
              <h3>Nguyen Van A</h3>
              <p>Founder & CEO</p>
            </div>
            <div className="team-member">
              <img src="/images/team2.jpg" alt="Developer"/>
              <h3>Tran Thi B</h3>
              <p>Lead Developer</p>
            </div>
            <div className="team-member">
              <img src="/images/team3.jpg" alt="Vet"/>
              <h3>Pham Van C</h3>
              <p>Veterinarian</p>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="cta">
          <p>Join PetCare today to take better care of your pets!</p>
        </section>

      </div>
    </PageContainer>
  );
}
