import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Sidebar from "../components/Sidebar";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("access_token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      try {
        const response = await api.get("/api/users/me");
        setUser(response.data);
      } catch (error) {
        console.error("Failed to fetch profile:", error);

        localStorage.removeItem("access_token");
        localStorage.removeItem("token_type");
        localStorage.removeItem("user");

        navigate("/login", { replace: true });
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("token_type");
    localStorage.removeItem("user");

    navigate("/login", { replace: true });
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const firstLetter = user.name
    ? user.name.charAt(0).toUpperCase()
    : "U";

  const skills = Array.isArray(user.skills)
    ? user.skills
    : [];

  return (
    <div className="dashboard">

      {/* ================= SIDEBAR ================= */}

      <Sidebar />

      {/* ================= MAIN CONTENT ================= */}

      <main className="dashboard-main">

        {/* ================= HEADER ================= */}

        <header className="dashboard-header">

          <div>
            <p className="welcome-label">
              WELCOME BACK
            </p>

            <h1>
              Hello, {user.name}
            </h1>

            <p className="header-subtitle">
              Continue building the skills that move you
              toward your goals.
            </p>
          </div>

          <button
            className="profile-circle"
            onClick={() => navigate("/profile")}
            title="View Profile"
          >
            {firstLetter}
          </button>

        </header>


        {/* ================= HERO ================= */}

        <section className="dashboard-hero">

          <div className="hero-content">

            <p className="hero-label">
              YOUR CAREER JOURNEY
            </p>

            <h2>
              Build your skills.
              <br />
              Shape your future.
            </h2>

            <p className="hero-description">
              Get personalized career guidance, skill
              recommendations, learning roadmaps and
              opportunities based on your profile.
            </p>

            <button
              className="primary-btn"
              onClick={() => navigate("/career-guidance")}
            >
              Explore Career Paths
              <span>→</span>
            </button>

          </div>

          <div className="hero-visual">

            <div className="career-orbit orbit-one"></div>

            <div className="career-orbit orbit-two"></div>

            <div className="career-center">
              ✦
            </div>

          </div>

        </section>


        {/* ================= STATS ================= */}

        <section className="stats-grid">

          <div className="stat-card">

            <div className="stat-icon blue">
              🎯
            </div>

            <div>
              <h3>0%</h3>
              <p>Career Progress</p>
            </div>

          </div>


          <div className="stat-card">

            <div className="stat-icon purple">
              📚
            </div>

            <div>
              <h3>{skills.length}</h3>
              <p>Skills Added</p>
            </div>

          </div>


          <div className="stat-card">

            <div className="stat-icon green">
              💼
            </div>

            <div>
              <h3>0</h3>
              <p>Opportunities</p>
            </div>

          </div>


          <div className="stat-card">

            <div className="stat-icon orange">
              🤖
            </div>

            <div>
              <h3>AI</h3>
              <p>Career Support</p>
            </div>

          </div>

        </section>


        {/* ================= CAREER PROFILE ================= */}

        <section className="dashboard-section">

          <div className="section-heading">

            <p className="section-label">
              YOUR PROFILE
            </p>

            <h2>
              Career Profile
            </h2>

          </div>


          <div className="profile-info-grid">

            <div className="profile-info-card">

              <span className="info-label">
                FULL NAME
              </span>

              <strong>
                {user.name || "Not added"}
              </strong>

            </div>


            <div className="profile-info-card">

              <span className="info-label">
                EMAIL
              </span>

              <strong>
                {user.email || "Not added"}
              </strong>

            </div>


            <div className="profile-info-card">

              <span className="info-label">
                EDUCATION
              </span>

              <strong>
                {user.education || "Not added"}
              </strong>

            </div>


            <div className="profile-info-card">

              <span className="info-label">
                ROLE
              </span>

              <strong>
                {user.role || "Student"}
              </strong>

            </div>

          </div>

        </section>


        {/* ================= SKILLS ================= */}

        <section className="dashboard-section">

          <div className="section-heading">

            <p className="section-label">
              YOUR SKILLS
            </p>

            <h2>
              Current Skills
            </h2>

          </div>


          <div className="skills-container">

            {skills.length > 0 ? (

              skills.map((skill, index) => (
                <span
                  className="skill-tag"
                  key={`${skill}-${index}`}
                >
                  {skill}
                </span>
              ))

            ) : (

              <div className="empty-skills">

                <span>📚</span>

                <p>
                  No skills added yet.
                </p>

                <button
                  onClick={() => navigate("/profile")}
                >
                  Add Skills →
                </button>

              </div>

            )}

          </div>

        </section>


        {/* ================= CAREER PLAN ================= */}

        <section className="dashboard-section">

          <div className="section-heading">

            <p className="section-label">
              GET STARTED
            </p>

            <h2>
              Build your career plan
            </h2>

          </div>


          <div className="feature-grid">


            {/* Career Guidance */}

            <div className="feature-card">

              <div className="feature-icon">
                🎯
              </div>

              <h3>
                Career Guidance
              </h3>

              <p>
                Discover career paths that match your
                education, interests and skills.
              </p>

              <button
                onClick={() => navigate("/career-guidance")}
              >
                Explore
                <span>→</span>
              </button>

            </div>


            {/* Skill Roadmap */}

            <div className="feature-card">

              <div className="feature-icon">
                📚
              </div>

              <h3>
                Skill Roadmap
              </h3>

              <p>
                Follow a structured learning path and
                understand exactly what to learn next.
              </p>

              <button
                onClick={() => navigate("/skill-roadmap")}
              >
                View Roadmap
                <span>→</span>
              </button>

            </div>


            {/* AI Career Assistant */}

            <div className="feature-card">

              <div className="feature-icon">
                🤖
              </div>

              <h3>
                AI Career Assistant
              </h3>

              <p>
                Get intelligent guidance and answers to
                your career-related questions.
              </p>

              <button
                onClick={() =>
                  navigate("/ai-career-assistant")
                }
              >
                Ask AI
                <span>→</span>
              </button>

            </div>

          </div>

        </section>


        {/* ================= QUICK ACTIONS ================= */}

        <section className="quick-section">

          <div className="section-heading">

            <p className="section-label">
              EXPLORE
            </p>

            <h2>
              Quick Actions
            </h2>

          </div>


          <div className="quick-grid">

            <button
              className="quick-card"
              onClick={() => navigate("/career-guidance")}
            >
              <span className="quick-icon">
                🎯
              </span>

              <div>
                <strong>
                  Explore Careers
                </strong>

                <p>
                  Find careers that fit your profile.
                </p>
              </div>

              <span className="quick-arrow">
                →
              </span>
            </button>


            <button
              className="quick-card"
              onClick={() => navigate("/skill-roadmap")}
            >
              <span className="quick-icon">
                📚
              </span>

              <div>
                <strong>
                  Build Skills
                </strong>

                <p>
                  Create your personalized roadmap.
                </p>
              </div>

              <span className="quick-arrow">
                →
              </span>
            </button>


            <button
              className="quick-card"
              onClick={() => navigate("/opportunities")}
            >
              <span className="quick-icon">
                💼
              </span>

              <div>
                <strong>
                  Find Opportunities
                </strong>

                <p>
                  Explore jobs and internships.
                </p>
              </div>

              <span className="quick-arrow">
                →
              </span>
            </button>


            <button
              className="quick-card"
              onClick={() =>
                navigate("/ai-career-assistant")
              }
            >
              <span className="quick-icon">
                🤖
              </span>

              <div>
                <strong>
                  Ask Career AI
                </strong>

                <p>
                  Get help with your career decisions.
                </p>
              </div>

              <span className="quick-arrow">
                →
              </span>
            </button>

          </div>

        </section>


        {/* ================= LOGOUT MOBILE/FOOTER ACTION ================= */}

        <div className="dashboard-footer">

          <button
            onClick={handleLogout}
            className="footer-logout"
          >
            Logout
          </button>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;