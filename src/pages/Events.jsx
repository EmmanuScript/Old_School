import React, { useState } from "react";
import { events } from "../data/dummyData";
import EventCard from "../components/EventCard";

function Events() {
  const [filter, setFilter] = useState("all");

  const filteredEvents =
    filter === "all"
      ? events
      : events.filter((event) => event.status === filter);

  return (
    <div className="events-page">
      {/* Hero Section */}
      <section className="hero" style={{ padding: "60px 20px" }}>
        <div className="container">
          <h1>Events & Activities</h1>
          <p>
            Explore our vibrant calendar of events, from annual dinners to
            mentorship programs, and be part of our thriving alumni community.
          </p>
        </div>
      </section>

      {/* Events Section */}
      <section className="section">
        <div className="container">
          {/* Filter Tabs */}
          <div className="tabs">
            <button
              className={`tab ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All Events ({events.length})
            </button>
            <button
              className={`tab ${filter === "upcoming" ? "active" : ""}`}
              onClick={() => setFilter("upcoming")}
            >
              Upcoming ({events.filter((e) => e.status === "upcoming").length})
            </button>
            <button
              className={`tab ${filter === "past" ? "active" : ""}`}
              onClick={() => setFilter("past")}
            >
              Past Events ({events.filter((e) => e.status === "past").length})
            </button>
          </div>

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="events-grid">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "60px 20px",
                color: "#64748b",
              }}
            >
              <h3 style={{ fontSize: "1.5rem", marginBottom: "10px" }}>
                No events found
              </h3>
              <p>Check back later for upcoming events!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Events;
