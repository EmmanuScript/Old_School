import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { events } from "../data/dummyData";
import Gallery from "../components/Gallery";

function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = events.find((e) => e.id === parseInt(id));

  if (!event) {
    return (
      <div className="section">
        <div
          className="container"
          style={{ textAlign: "center", padding: "100px 20px" }}
        >
          <h2>Event Not Found</h2>
          <p style={{ marginTop: "20px", color: "#64748b" }}>
            The event you're looking for doesn't exist.
          </p>
          <Link to="/events" className="btn" style={{ marginTop: "30px" }}>
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <div className="event-detail-page">
      {/* Hero Image */}
      <div
        style={{
          height: "400px",
          background: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${event.images[0]})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          textAlign: "center",
          padding: "20px",
        }}
      >
        <div>
          <span
            className={`event-badge ${event.status}`}
            style={{ fontSize: "1rem" }}
          >
            {event.status}
          </span>
          <h1
            style={{
              fontSize: "2.5rem",
              marginTop: "20px",
              marginBottom: "20px",
              color: "white",
            }}
          >
            {event.title}
          </h1>
          <div
            style={{
              fontSize: "1.1rem",
              display: "flex",
              gap: "30px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <span>📅 {formatDate(event.date)}</span>
            <span>📍 {event.location}</span>
            <span>👥 {event.attendees} attendees</span>
          </div>
        </div>
      </div>

      {/* Event Details */}
      <section className="section">
        <div className="container">
          <button
            onClick={() => navigate("/events")}
            className="btn btn-secondary"
            style={{ marginBottom: "30px" }}
          >
            ← Back to Events
          </button>

          <div className="info-grid" style={{ marginBottom: "50px" }}>
            <div className="info-card" style={{ gridColumn: "1 / -1" }}>
              <h2 style={{ marginBottom: "20px", color: "#1e3a8a" }}>
                About This Event
              </h2>
              <p style={{ fontSize: "1.1rem", lineHeight: "1.8" }}>
                {event.fullDescription}
              </p>
            </div>
          </div>

          {/* Event Gallery */}
          <div>
            <h2 className="section-title" style={{ marginBottom: "30px" }}>
              Event Gallery
            </h2>
            <p className="section-subtitle" style={{ marginBottom: "40px" }}>
              Relive the moments from this wonderful event
            </p>
            <Gallery images={event.images} title={event.title} />
          </div>

          {/* Call to Action */}
          {event.status === "upcoming" && (
            <div
              style={{
                marginTop: "60px",
                padding: "40px",
                background: "#f8fafc",
                borderRadius: "10px",
                textAlign: "center",
              }}
            >
              <h3
                style={{
                  fontSize: "1.8rem",
                  marginBottom: "15px",
                  color: "#1e3a8a",
                }}
              >
                Interested in Attending?
              </h3>
              <p style={{ marginBottom: "25px", color: "#64748b" }}>
                Register through the portal to secure your spot at this event
              </p>
              <Link to="/portal" className="btn">
                Register Now
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default EventDetail;
