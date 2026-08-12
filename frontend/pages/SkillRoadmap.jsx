import { useNavigate } from "react-router-dom";
import "./SkillRoadmap.css";

function SkillRoadmap() {
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : {};

  const roadmap = [
    {
      number: "01",
      title: "Programming Fundamentals",
      duration: "4–6 weeks",
      description:
        "Strengthen programming logic, problem solving and core programming concepts.",
      skills: ["Programming", "OOP", "Problem Solving"],
      status: "Start Here",
    },
    {
      number: "02",
      title: "Data Structures & Algorithms",
      duration: "6–8 weeks",
      description:
        "Learn the fundamental data structures and algorithms used in technical interviews.",
      skills: ["Arrays", "Linked Lists", "Stacks", "Queues", "Trees"],
      status: "Next",
    },
    {
      number: "03",
      title: "Web Development",
      duration: "8–10 weeks",
      description:
        "Build modern web applications using frontend technologies and backend APIs.",
      skills: ["HTML", "CSS", "JavaScript", "React", "APIs"],
      status: "Next",
    },
    {
      number: "04",
      title: "Backend Development",
      duration: "6–8 weeks",
      description:
        "Understand server-side development, databases, authentication and REST APIs.",
      skills: ["Node.js", "FastAPI", "SQL", "MongoDB", "Authentication"],
      status: "Next",
    },
    {
      number: "05",
      title: "Projects & Portfolio",
      duration: "4–6 weeks",
      description:
        "Build practical projects that demonstrate your technical abilities to employers.",
      skills: ["Git", "GitHub", "Projects", "Deployment"],
      status: "Final Stage",
    },
  ];

  return (
    <div className="roadmap-page">

      {/* Sidebar */}
      <aside className="roadmap-sidebar">

        <div className="roadmap-brand">
          <div className="roadmap-logo">CC</div>
          <span>Career Campus</span>
        </div>

        <nav className="roadmap-nav">

          <button
            onClick={() => navigate("/dashboard")}
          >
            <span>⌂</span>
            Dashboard
          </button>

          <button
            onClick={() => navigate("/career-guidance")}
          >
            <span>🎯</span>
            Career Guidance
          </button>

          <button className="active">
            <span>📚</span>
            Skill Roadmap
          </button>

          <button
            onClick={() => navigate("/opportunities")}
          >
            <span>💼</span>
            Opportunities
          </button>

          <button
            onClick={() => navigate("/ai-career-assistant")}
          >
            <span>🤖</span>
            AI Career Assistant
          </button>

          <button
            onClick={() => navigate("/profile")}
          >
            <span>👤</span>
            My Profile
          </button>

        </nav>

        <button
          className="roadmap-logout"
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
        >
          ↪ Logout
        </button>

      </aside>

      {/* Main */}
      <main className="roadmap-main">

        <header className="roadmap-header">

          <div>
            <p>SKILL ROADMAP</p>

            <h1>
              Build the skills
              <span> your career needs.</span>
            </h1>

            <span>
              {user.name
                ? `A structured learning path for ${user.name}.`
                : "Follow a structured path from fundamentals to professional projects."}
            </span>
          </div>

          <div className="roadmap-avatar">
            {user.name
              ? user.name.charAt(0).toUpperCase()
              : "U"}
          </div>

        </header>

        {/* Progress */}
        <section className="roadmap-progress">

          <div>
            <span>YOUR ROADMAP</span>
            <strong>0% Completed</strong>
          </div>

          <div className="progress-track">
            <div className="progress-fill"></div>
          </div>

          <p>
            Complete each stage to build a strong foundation for your career.
          </p>

        </section>

        {/* Roadmap */}
        <section className="roadmap-section">

          <div className="roadmap-section-heading">
            <p>LEARNING JOURNEY</p>
            <h2>Your Development Path</h2>
          </div>

          <div className="roadmap-list">

            {roadmap.map((item, index) => (
              <div className="roadmap-item" key={item.number}>

                <div className="roadmap-number">
                  {item.number}
                </div>

                {index !== roadmap.length - 1 && (
                  <div className="roadmap-line"></div>
                )}

                <div className="roadmap-card">

                  <div className="roadmap-card-header">

                    <div>
                      <span className="roadmap-status">
                        {item.status}
                      </span>

                      <h3>{item.title}</h3>
                    </div>

                    <span className="duration">
                      {item.duration}
                    </span>

                  </div>

                  <p>{item.description}</p>

                  <div className="roadmap-skills">

                    {item.skills.map((skill) => (
                      <span key={skill}>
                        {skill}
                      </span>
                    ))}

                  </div>

                  <button>
                    View Learning Stage →
                  </button>

                </div>

              </div>
            ))}

          </div>

        </section>

      </main>

    </div>
  );
}

export default SkillRoadmap;