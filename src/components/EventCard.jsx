import React from "react";
import { Link } from "react-router-dom";

function EventCard({ event }) {
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <div className="event-card">
      <img
        src={event.images[0]}
        alt={event.title}
        className="event-image"
        loading="lazy"
      />
      <div className="event-content">
        <span className={`event-badge ${event.status}`}>{event.status}</span>
        <h3 className="event-title">{event.title}</h3>
        <div className="event-meta">
          <span>📅 {formatDate(event.date)}</span>
          <span>📍 {event.location}</span>
          <span>👥 {event.attendees} attendees</span>
        </div>
        <p className="event-description">{event.shortDescription}</p>
        <Link to={`/events/${event.id}`} className="btn">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default EventCard;
