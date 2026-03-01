import React, { useState, useEffect } from "react";
import { newsletters } from "../data/dummyData";
import Newsletter from "../components/Newsletter";

function Portal() {
  const [activeTab, setActiveTab] = useState("profile");
  const [showSuccess, setShowSuccess] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: "",
    lastName: "",
    yearOfGraduation: "",
    currentOccupation: "",
    company: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "Nigeria",
    interests: "",
    linkedin: "",
    twitter: "",
  });

  // Load saved profile from localStorage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem("alumniProfile");
    if (savedProfile) {
      setProfileData(JSON.parse(savedProfile));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Save to localStorage (simulating backend)
    localStorage.setItem("alumniProfile", JSON.stringify(profileData));
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);

    // Scroll to top to show success message
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 60 }, (_, i) => currentYear - i);

  return (
    <div className="portal-page">
      {/* Hero Section */}
      <section className="hero" style={{ padding: "60px 20px" }}>
        <div className="container">
          <h1>Alumni Portal</h1>
          <p>
            Manage your profile, stay updated with newsletters, and connect with
            fellow alumni
          </p>
        </div>
      </section>

      {/* Portal Content */}
      <section className="section">
        <div className="container">
          {showSuccess && (
            <div className="alert alert-success">
              ✓ Your profile has been updated successfully!
            </div>
          )}

          {/* Tabs */}
          <div className="tabs">
            <button
              className={`tab ${activeTab === "profile" ? "active" : ""}`}
              onClick={() => setActiveTab("profile")}
            >
              My Profile
            </button>
            <button
              className={`tab ${activeTab === "newsletter" ? "active" : ""}`}
              onClick={() => setActiveTab("newsletter")}
            >
              Newsletters
            </button>
            <button
              className={`tab ${activeTab === "events" ? "active" : ""}`}
              onClick={() => setActiveTab("events")}
            >
              My Events
            </button>
          </div>

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="form-section">
              <h2 style={{ marginBottom: "10px", color: "#1e3a8a" }}>
                Alumni Profile
              </h2>
              <p style={{ marginBottom: "30px", color: "#64748b" }}>
                Keep your information up to date to stay connected with the
                alumni network
              </p>

              <form onSubmit={handleSubmit}>
                {/* Personal Information */}
                <h3
                  style={{
                    marginBottom: "20px",
                    color: "#334155",
                    borderBottom: "2px solid #e2e8f0",
                    paddingBottom: "10px",
                  }}
                >
                  Personal Information
                </h3>

                <div className="form-row">
                  <div className="form-group">
                    <label>First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={profileData.firstName}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your first name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={profileData.lastName}
                      onChange={handleInputChange}
                      required
                      placeholder="Enter your last name"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={profileData.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={profileData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="+234 800 000 0000"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Year of Graduation *</label>
                  <select
                    name="yearOfGraduation"
                    value={profileData.yearOfGraduation}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select year</option>
                    {years.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Professional Information */}
                <h3
                  style={{
                    marginTop: "40px",
                    marginBottom: "20px",
                    color: "#334155",
                    borderBottom: "2px solid #e2e8f0",
                    paddingBottom: "10px",
                  }}
                >
                  Professional Information
                </h3>

                <div className="form-row">
                  <div className="form-group">
                    <label>Current Occupation</label>
                    <input
                      type="text"
                      name="currentOccupation"
                      value={profileData.currentOccupation}
                      onChange={handleInputChange}
                      placeholder="e.g., Software Engineer"
                    />
                  </div>
                  <div className="form-group">
                    <label>Company/Organization</label>
                    <input
                      type="text"
                      name="company"
                      value={profileData.company}
                      onChange={handleInputChange}
                      placeholder="e.g., Tech Corp Ltd"
                    />
                  </div>
                </div>

                {/* Location */}
                <h3
                  style={{
                    marginTop: "40px",
                    marginBottom: "20px",
                    color: "#334155",
                    borderBottom: "2px solid #e2e8f0",
                    paddingBottom: "10px",
                  }}
                >
                  Location
                </h3>

                <div className="form-group">
                  <label>Address</label>
                  <input
                    type="text"
                    name="address"
                    value={profileData.address}
                    onChange={handleInputChange}
                    placeholder="Street address"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>City</label>
                    <input
                      type="text"
                      name="city"
                      value={profileData.city}
                      onChange={handleInputChange}
                      placeholder="e.g., Lagos"
                    />
                  </div>
                  <div className="form-group">
                    <label>State/Province</label>
                    <input
                      type="text"
                      name="state"
                      value={profileData.state}
                      onChange={handleInputChange}
                      placeholder="e.g., Lagos State"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Country</label>
                  <input
                    type="text"
                    name="country"
                    value={profileData.country}
                    onChange={handleInputChange}
                    placeholder="e.g., Nigeria"
                  />
                </div>

                {/* Additional Information */}
                <h3
                  style={{
                    marginTop: "40px",
                    marginBottom: "20px",
                    color: "#334155",
                    borderBottom: "2px solid #e2e8f0",
                    paddingBottom: "10px",
                  }}
                >
                  Additional Information
                </h3>

                <div className="form-group">
                  <label>Areas of Interest/Expertise</label>
                  <textarea
                    name="interests"
                    value={profileData.interests}
                    onChange={handleInputChange}
                    placeholder="Tell us about your professional interests, hobbies, or areas where you'd like to contribute to the alumni community..."
                  ></textarea>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label>LinkedIn Profile</label>
                    <input
                      type="url"
                      name="linkedin"
                      value={profileData.linkedin}
                      onChange={handleInputChange}
                      placeholder="https://linkedin.com/in/yourprofile"
                    />
                  </div>
                  <div className="form-group">
                    <label>Twitter/X Handle</label>
                    <input
                      type="text"
                      name="twitter"
                      value={profileData.twitter}
                      onChange={handleInputChange}
                      placeholder="@yourusername"
                    />
                  </div>
                </div>

                <div
                  style={{ marginTop: "40px", display: "flex", gap: "15px" }}
                >
                  <button type="submit" className="btn">
                    Save Profile
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      if (
                        window.confirm(
                          "Are you sure you want to clear all fields?",
                        )
                      ) {
                        setProfileData({
                          firstName: "",
                          lastName: "",
                          yearOfGraduation: "",
                          currentOccupation: "",
                          company: "",
                          email: "",
                          phone: "",
                          address: "",
                          city: "",
                          state: "",
                          country: "Nigeria",
                          interests: "",
                          linkedin: "",
                          twitter: "",
                        });
                      }
                    }}
                  >
                    Clear Form
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Newsletter Tab */}
          {activeTab === "newsletter" && (
            <div>
              <div
                className="alert alert-info"
                style={{ marginBottom: "30px" }}
              >
                📰 Stay informed with our regular newsletters featuring alumni
                updates, upcoming events, and inspiring stories from the
                community.
              </div>
              <Newsletter newsletters={newsletters} />
            </div>
          )}

          {/* My Events Tab */}
          {activeTab === "events" && (
            <div className="form-section">
              <h2 style={{ marginBottom: "10px", color: "#1e3a8a" }}>
                My Events
              </h2>
              <p style={{ marginBottom: "30px", color: "#64748b" }}>
                View and manage your event registrations
              </p>

              <div
                style={{
                  textAlign: "center",
                  padding: "60px 20px",
                  background: "#f8fafc",
                  borderRadius: "10px",
                }}
              >
                <div style={{ fontSize: "3rem", marginBottom: "20px" }}>📅</div>
                <h3
                  style={{
                    fontSize: "1.5rem",
                    marginBottom: "15px",
                    color: "#334155",
                  }}
                >
                  No Events Registered
                </h3>
                <p style={{ color: "#64748b", marginBottom: "25px" }}>
                  You haven't registered for any events yet. Check out our
                  events page to see what's coming up!
                </p>
                <a href="/events" className="btn">
                  Browse Events
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Portal;
