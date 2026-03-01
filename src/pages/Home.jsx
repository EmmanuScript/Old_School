import React from "react";
import { Link } from "react-router-dom";
import { schoolInfo, events, excoMembers } from "../data/dummyData";
import EventCard from "../components/EventCard";
import FloatingParticles from "../components/FloatingParticles";

function Home() {
  const recentEvents = events.slice(0, 3);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        {/* Video Background */}
        <div className="hero-video-container">
          <video className="hero-video" autoPlay loop muted playsInline>
            <source
              src="/hero-video.mp4"
              type="video/mp4"
            />
            {/* Fallback for unsupported video */}
            Your browser does not support the video tag.
          </video>
        </div>

        {/* Overlay */}
        <div className="hero-overlay"></div>

        {/* Floating Particles */}
        <FloatingParticles />

        {/* Content */}
        <div className="container">
          <h1>{schoolInfo.name}</h1>
          <p
            className="hero-motto"
            style={{
              fontSize: "1.6rem",
              fontWeight: "600",
              marginTop: "10px",
              textShadow: "2px 2px 4px rgba(0,0,0,0.6)",
            }}
          >
            {schoolInfo.motto}
          </p>
          <p style={{ marginTop: "20px" }}>{schoolInfo.description}</p>
          <div
            style={{
              marginTop: "30px",
              display: "flex",
              gap: "15px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              to="/events"
              className="btn"
              style={{
                background: "linear-gradient(135deg, #0e7490 0%, #06b6d4 100%)",
                padding: "14px 32px",
                fontSize: "1.1rem",
                boxShadow: "0 4px 15px rgba(6, 182, 212, 0.4)",
                transition: "all 0.3s",
              }}
            >
              Explore Events
            </Link>
            <Link
              to="/portal"
              className="btn btn-secondary"
              style={{
                background: "linear-gradient(135deg, #f97316 0%, #fb923c 100%)",
                padding: "14px 32px",
                fontSize: "1.1rem",
                boxShadow: "0 4px 15px rgba(249, 115, 22, 0.4)",
                transition: "all 0.3s",
              }}
            >
              Join Portal
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section" style={{ background: "#f8fafc" }}>
        <div className="container">
          <h2 className="section-title">Our Impact</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{schoolInfo.stats.totalAlumni}</div>
              <div className="stat-label">Total Alumni</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {schoolInfo.stats.activeMembers}
              </div>
              <div className="stat-label">Active Members</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {schoolInfo.stats.yearsOfExcellence}
              </div>
              <div className="stat-label">Years of Excellence</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{schoolInfo.stats.countries}</div>
              <div className="stat-label">Countries Represented</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">About the Association</h2>
          <p className="section-subtitle">
            Building bridges between generations of excellence
          </p>
          <div className="info-grid">
            <div className="info-card">
              <h3>Our Mission</h3>
              <p>{schoolInfo.mission}</p>
            </div>
            <div className="info-card">
              <h3>Founded</h3>
              <p>
                Established in {schoolInfo.founded}, {schoolInfo.name} has been
                a beacon of educational excellence in Nigeria for over a
                century.
              </p>
            </div>
            <div className="info-card">
              <h3>Location</h3>
              <p>
                Situated in the heart of {schoolInfo.location}, our campus
                continues to nurture future leaders and changemakers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Events */}
      <section className="section" style={{ background: "#f8fafc" }}>
        <div className="container">
          <h2 className="section-title">Recent Events</h2>
          <p className="section-subtitle">
            Stay connected with our vibrant alumni community
          </p>
          <div className="events-grid">
            {recentEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "40px" }}>
            <Link to="/events" className="btn">
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* Executive Committee */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Meet Our Executive Committee</h2>
          <p className="section-subtitle">
            Dedicated leaders steering our association to greater heights
          </p>
          <div className="events-grid">
            {excoMembers.map((member, index) => (
              <div key={index} className="event-card">
                <img
                  src={member.image}
                  alt={member.name}
                  className="event-image"
                  style={{ height: "280px" }}
                  loading="lazy"
                />
                <div className="event-content">
                  <h3 className="event-title">{member.name}</h3>
                  <div className="event-meta">
                    <span>
                      <strong>{member.position}</strong>
                    </span>
                    <span>{member.set}</span>
                    <span>✉️ {member.email}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section
        className="section"
        style={{
          background: "linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)",
          color: "white",
        }}
      >
        <div className="container" style={{ textAlign: "center" }}>
          <h2
            style={{ fontSize: "2.5rem", marginBottom: "20px", color: "white" }}
          >
            Join Our Alumni Network
          </h2>
          <p
            style={{
              fontSize: "1.2rem",
              marginBottom: "30px",
              maxWidth: "700px",
              margin: "0 auto 30px",
            }}
          >
            Stay connected, give back, and be part of a community that shapes
            the future
          </p>
          <Link
            to="/portal"
            className="btn"
            style={{ background: "white", color: "#1e3a8a" }}
          >
            Register Now
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
