import React from "react";

function Newsletter({ newsletters }) {
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <div className="newsletter-list">
      {newsletters.map((newsletter) => (
        <div key={newsletter.id} className="newsletter-item">
          <h3>{newsletter.title}</h3>
          <div className="newsletter-date">{formatDate(newsletter.date)}</div>
          <p className="newsletter-excerpt">{newsletter.excerpt}</p>
          <button className="btn" style={{ marginTop: "15px" }}>
            Read Full Newsletter
          </button>
        </div>
      ))}
    </div>
  );
}

export default Newsletter;
