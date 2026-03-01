import React from "react";
import "./FloatingParticles.css";

function FloatingParticles() {
  // Create an array of particle objects
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: Math.random() * 15 + 5,
    left: Math.random() * 100,
    delay: Math.random() * 10,
    duration: Math.random() * 20 + 15,
  }));

  return (
    <div className="particles-container">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="particle"
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            left: `${particle.left}%`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

export default FloatingParticles;
