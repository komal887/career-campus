import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Opportunities.css";

function Opportunities() {
  const navigate = useNavigate();

  const [filter, setFilter] = useState("All");

  const opportunities = [
    {
      id: 1,
      type: "Internship",
      title: "Full Stack Developer Intern",
      company: "Tech Startup",
      location: "Bangalore",
      mode: "Hybrid",
      experience: "Fresher",
      icon: "💻",
    },
    {
      id: 2,
      type: "Internship",
      title: "Python Developer Intern",
      company: "AI Solutions",
      location: "Remote",
      mode: "Remote",
      experience: "Fresher",
      icon: "🐍",
    },
    {
      id: 3,
      type: "Job",
      title: "Junior Java Developer",
      company: "Software Company",
      location: "Bangalore",
      mode: "On-site",
      experience: "0–1 years",
      icon: "☕",
    },
    {
      id: 4,
      type: "Internship",
      title: "Frontend Developer Intern",
      company: "Digital Labs",
      location: "Hyderabad",
      mode: "Hybrid",
      experience: "Fresher",
      icon: "🎨",
    },
    {
      id: 5,
      type: "Job",
      title: "Junior Data Analyst",
      company: "Analytics Hub",
      location: "Pune",
      mode: "Hybrid",
      experience: "0–1 years",
      icon: "📊",
    },
    {
      id: 6,
      type: "Internship",
      title: "Machine Learning Intern",
      company: "AI Research Labs",
      location: "Remote",
      mode: "Remote",
      experience: "Fresher",
      icon: "🤖",
    },
  ];

  const filteredOpportunities =
    filter === "All"
      ? opportunities
      : opportunities.filter((item) => item.type === filter);

  return (
    <div className="opportunities-page">

      {/* Sidebar */}
      <aside className="opportunities-sidebar">

        <div className="opportunities-brand">
          <div className="opportunities-logo">CC</div>
          <span>Career Campus</span>
        </div>

        <nav className="opportunities-nav">

          <button onClick={() => navigate("/dashboard")}>
            <span>⌂</span>
            Dashboard
          </button>

          <button onClick={() => navigate("/career-guidance")}>
            <span>🎯</span>
            Career Guidance
          </button>

          <button onClick={() => navigate("/skill-roadmap")}>
            <span>📚</span>
            Skill Roadmap
          </button>

          <button className="active">
            <span>💼</span>
            Opportunities
          </button>

          <button onClick={() => navigate("/ai-career-assistant")}>
            <span>🤖</span>
            AI Career Assistant
          </button>

          <button onClick={() => navigate("/profile")}>
            <span>👤</span>
            My Profile
          </button>

        </nav>

        <button
          className="opportunities-logout"
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
        >
          ↪ Logout
        </button>

      </aside>

      {/* Main */}
      <main className="opportunities-main">

        <header className="opportunities-header">

          <div>
            <p>OPPORTUNITIES</p>

            <h1>
              Find your next
              <span> opportunity.</span>
            </h1>

            <span>
              Explore internships and entry-level opportunities that can
              help you start your technology career.
            </span>
          </div>

          <div className="opportunities-avatar">
            💼
          </div>

        </header>

        {/* Hero */}
        <section className="opportunities-hero">

          <div>
            <span>START YOUR CAREER</span>

            <h2>
              Your next opportunity
              <br />
              could be one click away.
            </h2>

            <p>
              Discover roles that match your skills and career direction.
            </p>
          </div>

          <div className="opportunity-hero-icon">
            🚀
          </div>

        </section>

        {/* Filters */}
        <div className="opportunity-filters">

          {["All", "Internship", "Job"].map((item) => (
            <button
              key={item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}

        </div>

        {/* Cards */}
        <section className="opportunities-section">

          <div className="opportunities-section-title">
            <div>
              <p>DISCOVER</p>
              <h2>Recommended Opportunities</h2>
            </div>

            <span>
              {filteredOpportunities.length} opportunities
            </span>
          </div>

          <div className="opportunities-grid">

            {filteredOpportunities.map((item) => (
              <article
                className="opportunity-card"
                key={item.id}
              >

                <div className="opportunity-top">

                  <div className="opportunity-icon">
                    {item.icon}
                  </div>

                  <span className="opportunity-type">
                    {item.type}
                  </span>

                </div>

                <h3>{item.title}</h3>

                <p className="opportunity-company">
                  {item.company}
                </p>

                <div className="opportunity-details">
                  <span>📍 {item.location}</span>
                  <span>🕒 {item.mode}</span>
                  <span>🎓 {item.experience}</span>
                </div>

                <button
                  onClick={() =>
                    alert(
                      "Application details will be available when opportunity APIs are connected."
                    )
                  }
                >
                  View Opportunity →
                </button>

              </article>
            ))}

          </div>

        </section>

      </main>

    </div>
  );
}

export default Opportunities;