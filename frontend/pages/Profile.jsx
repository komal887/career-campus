import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("access_token");

        if (!token) {
          navigate("/login");
          return;
        }

        const response = await api.get("/api/users/me");

        setUser(response.data);

        localStorage.setItem(
          "user",
          JSON.stringify(response.data)
        );
      } catch (error) {
        console.error("Failed to load profile:", error);

        localStorage.removeItem("access_token");
        localStorage.removeItem("token_type");
        localStorage.removeItem("user");

        navigate("/login");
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
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="profile-loader"></div>
        <p>Loading your profile...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const skills = Array.isArray(user.skills)
    ? user.skills
    : [];

  const firstLetter = user.name
    ? user.name.charAt(0).toUpperCase()
    : "U";

  return (
    <div className="profile-page">

      {/* Sidebar */}
      <aside className="profile-sidebar">

        <div className="profile-brand">
          <div className="profile-brand-logo">CC</div>
          <span>Career Campus</span>
        </div>

        <nav className="profile-nav">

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

          <button onClick={() => navigate("/opportunities")}>
            <span>💼</span>
            Opportunities
          </button>

          <button onClick={() => navigate("/ai-career-assistant")}>
            <span>🤖</span>
            AI Career Assistant
          </button>

          <button className="active">
            <span>👤</span>
            My Profile
          </button>

        </nav>

        <button
          className="profile-logout"
          onClick={handleLogout}
        >
          ↪ Logout
        </button>

      </aside>

      {/* Main */}
      <main className="profile-main">

        <header className="profile-header">

          <div>
            <p>MY PROFILE</p>

            <h1>
              Your career
              <span> profile.</span>
            </h1>

            <p>
              Manage and review the information used to personalize your
              Career Campus experience.
            </p>
          </div>

          <div className="large-profile-avatar">
            {firstLetter}
          </div>

        </header>

        {/* Profile hero */}
        <section className="profile-hero">

          <div className="profile-hero-avatar">
            {firstLetter}
          </div>

          <div>
            <span>CAREER CAMPUS MEMBER</span>
            <h2>{user.name || "User"}</h2>
            <p>{user.email}</p>
          </div>

        </section>

        {/* Information */}
        <section className="profile-section">

          <div className="profile-section-heading">
            <p>PERSONAL INFORMATION</p>
            <h2>Account Details</h2>
          </div>

          <div className="profile-details-grid">

            <div className="profile-detail-card">
              <span>FULL NAME</span>
              <strong>{user.name || "Not added"}</strong>
            </div>

            <div className="profile-detail-card">
              <span>EMAIL ADDRESS</span>
              <strong>{user.email || "Not added"}</strong>
            </div>

            <div className="profile-detail-card">
              <span>EDUCATION</span>
              <strong>
                {user.education || "Not added"}
              </strong>
            </div>

            <div className="profile-detail-card">
              <span>ACCOUNT ROLE</span>
              <strong>
                {user.role || "student"}
              </strong>
            </div>

          </div>

        </section>

        {/* Skills */}
        <section className="profile-section">

          <div className="profile-section-heading">
            <p>TECHNICAL PROFILE</p>
            <h2>Your Skills</h2>
          </div>

          <div className="profile-skills-card">

            {skills.length > 0 ? (
              skills.map((skill, index) => (
                <span key={index}>
                  {skill}
                </span>
              ))
            ) : (
              <p>
                No skills have been added to your profile yet.
              </p>
            )}

          </div>

        </section>

        {/* Career actions */}
        <section className="profile-actions">

          <div>
            <span>CONTINUE YOUR JOURNEY</span>

            <h2>
              Ready to build your career?
            </h2>

            <p>
              Explore career paths and create your personalized learning roadmap.
            </p>
          </div>

          <div className="profile-action-buttons">

            <button
              onClick={() => navigate("/career-guidance")}
            >
              Explore Careers →
            </button>

            <button
              onClick={() => navigate("/skill-roadmap")}
            >
              View Roadmap →
            </button>

          </div>

        </section>

      </main>

    </div>
  );
}

export default Profile;