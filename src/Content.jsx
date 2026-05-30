import React from 'react';

export default function Content() {
  const projects = [
    { title: "Skyline Tower", desc: "A 50-story colorful commercial marvel.", img: "https://unsplash.com" },
    { title: "Sunrise Bridge", desc: "A vibrant suspension bridge connecting districts.", img: "https://unsplash.com" }
  ];

  return (
    <main className="content">
      <h2>Our Colorful Projects</h2>
      <div className="projects-grid">
      {projects.map((proj, index) => (
          <div key={index} className="project-card">
            <h3>{proj.title}</h3>
            <p>{proj.desc}</p>
            </div>
        ))}
      </div>
      </main>
  );
}
