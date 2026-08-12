import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CareerGuidance.css";

function CareerGuidance() {
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : {};

  const [selectedPath, setSelectedPath] = useState(null);

  const careerPaths = [
    {
      id: 1,
      icon: "💻",
      title: "Full Stack Developer",
      description:
        "Build complete web applications using frontend, backend, databases and APIs.",
      skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
      level: "Beginner → Advanced",
    },
    {
      id: 2,
      icon: "🤖",
      title: "AI / Machine Learning",
      description:
        "Learn how to build intelligent systems using Python, machine learning and AI.",
      skills: ["Python", "NumPy", "Pandas", "ML", "Deep Learning"],
      level: "Intermediate",
    },
    {
      id: 3,
      icon: "☕",
      title: "Java Backend Developer",
      description:
        "Develop scalable backend applications and REST APIs using Java and Spring Boot.",
      skills: ["Java", "OOP", "Spring Boot", "REST API", "MySQL"],
      level: "Intermediate",
    },
    {
      id: 4,
      icon: "📊",
      title: "Data Analyst",
      description:
        "Turn raw data into useful insights through analysis and visualization.",
      skills: ["Python", "SQL", "Excel", "Power BI", "Statistics"],
      level: "Beginner → Intermediate",
    },
    {
      id: 5,
      icon: "☁️",
      title: "Cloud Engineer",
      description:
        "Design, deploy and manage applications and infrastructure on cloud platforms.",
      skills: ["Linux", "AWS", "Docker", "Networking", "DevOps"],
      level: "Intermediate → Advanced",
    },
    {
      id: 6,
      icon: "🔐",
      title: "Cybersecurity",
      description:
        "Protect applications, networks and systems from security threats.",
      skills: ["Networking", "Linux", "Security", "Python", "Ethical Hacking"],
      level: "Intermediate",
    },
  ];

  return (
    <div className="career-page">

      {/* Sidebar */}
      <aside className="career-sidebar">

        <div className="career-brand">
          <div className="career-brand-logo">CC</div>
          <span>Career Campus</span>
        </div>

        <nav className="career-nav">

          <button
            className="career-nav-item"
            onClick={() => navigate("/dashboard")}
          >
            <span>⌂</span>
            Dashboard
          </button>

          <button className="career-nav-item active">
            <span>🎯</span>
            Career Guidance
          </button>

          <button
            className="career-nav-item"
            onClick={() => navigate("/skill-roadmap")}
          >
            <span>📚</span>
            Skill Roadmap
          </button>

          <button
            className="career-nav-item"
            onClick={() => navigate("/opportunities")}
          >
            <span>💼</span>
            Opportunities
          </button>

          <button
            className="career-nav-item"
            onClick={() => navigate("/ai-career-assistant")}
          >
            <span>🤖</span>
            AI Career Assistant
          </button>

          <button
            className="career-nav-item"
            onClick={() => navigate("/profile")}
          >
            <span>👤</span>
            My Profile
          </button>

        </nav>

        <button
          className="career-logout"
          onClick={() => {
            localStorage.removeItem("access_token");
            localStorage.removeItem("token_type");
            localStorage.removeItem("user");
            navigate("/login");
          }}
        >
          ↪ Logout
        </button>

      </aside>

      {/* Main */}
      <main className="career-main">

        <header className="career-header">

          <div>
            <p className="page-eyebrow">CAREER GUIDANCE</p>

            <h1>
              Find the career path
              <span> that fits you.</span>
            </h1>

            <p>
              {user.name
                ? `Hello ${user.name}, explore career paths based on your skills and goals.`
                : "Explore career paths based on your skills, interests and goals."}
            </p>
          </div>

          <div className="career-avatar">
            {user.name
              ? user.name.charAt(0).toUpperCase()
              : "U"}
          </div>

        </header>

        {/* Hero */}
        <section className="guidance-hero">

          <div className="guidance-hero-content">

            <span className="hero-small-label">
              PERSONALIZED CAREER DISCOVERY
            </span>

            <h2>
              Your skills can open
              <br />
              many doors.
            </h2>

            <p>
              Explore different technology careers, understand the skills
              required and choose a direction that matches your interests.
            </p>

          </div>

          <div className="guidance-hero-icon">
            🎯
          </div>

        </section>

        {/* Career cards */}
        <section className="career-section">

          <div className="section-title">
            <div>
              <p>EXPLORE OPTIONS</p>
              <h2>Career Paths</h2>
            </div>

            <span>{careerPaths.length} paths available</span>
          </div>

          <div className="career-grid">

            {careerPaths.map((career) => (
              <article
                className="career-card"
                key={career.id}
              >

                <div className="career-card-top">

                  <div className="career-icon">
                    {career.icon}
                  </div>

                  <span className="career-level">
                    {career.level}
                  </span>

                </div>

                <h3>{career.title}</h3>

                <p>{career.description}</p>

                <div className="career-skills">

                  {career.skills.map((skill) => (
                    <span key={skill}>
                      {skill}
                    </span>
                  ))}

                </div>

                <button
                  className="career-explore-btn"
                  onClick={() => setSelectedPath(career)}
                >
                  Explore Path →
                </button>

              </article>
            ))}

          </div>

        </section>

        {/* Recommendation */}
        <section className="guidance-bottom">

          <div>
            <span>NOT SURE WHERE TO START?</span>
            <h2>Build your personalized career roadmap.</h2>
            <p>
              Start with your current skills and progressively develop the
              knowledge needed for your target role.
            </p>
          </div>

          <button onClick={() => navigate("/skill-roadmap")}>
            View Skill Roadmap →
          </button>

        </section>

      </main>

      {/* Modal */}
      {selectedPath && (
        <div
          className="career-modal-overlay"
          onClick={() => setSelectedPath(null)}
        >

          <div
            className="career-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              className="modal-close"
              onClick={() => setSelectedPath(null)}
            >
              ×
            </button>

            <div className="modal-icon">
              {selectedPath.icon}
            </div>

            <p className="page-eyebrow">CAREER PATH</p>

            <h2>{selectedPath.title}</h2>

            <p>{selectedPath.description}</p>

            <h3>Skills to develop</h3>

            <div className="modal-skills">
              {selectedPath.skills.map((skill) => (
                <span key={skill}>
                  {skill}
                </span>
              ))}
            </div>

            <button
              className="modal-primary"
              onClick={() => {
                setSelectedPath(null);
                navigate("/skill-roadmap");
              }}
            >
              Build My Roadmap →
            </button>

          </div>

        </div>
      )}

    </div>
  );
}

export default CareerGuidance;