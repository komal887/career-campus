import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AICareerAssistant.css";

function AICareerAssistant() {
  const navigate = useNavigate();

  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : {};

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: `Hello${user.name ? ` ${user.name}` : ""}! I'm your Career Campus AI Assistant. Ask me anything about careers, skills, projects, interviews or learning paths.`,
    },
  ]);

  const suggestions = [
    "Which career is best for me?",
    "What skills should I learn?",
    "How can I prepare for interviews?",
    "Give me a roadmap for full stack development",
  ];

  const generateResponse = (question) => {
    const lower = question.toLowerCase();

    if (
      lower.includes("full stack") ||
      lower.includes("web development")
    ) {
      return "For full stack development, focus on HTML, CSS, JavaScript, React, backend development, REST APIs, databases, Git and deployment. Build at least 2–3 complete projects while learning.";
    }

    if (
      lower.includes("interview") ||
      lower.includes("job")
    ) {
      return "For technical interviews, focus on DSA, programming fundamentals, SQL, OOP, projects and communication. Practice coding problems regularly and be able to explain every project on your resume.";
    }

    if (
      lower.includes("skill") ||
      lower.includes("learn")
    ) {
      return "Start with strong programming fundamentals, then learn DSA, a development stack, databases, Git/GitHub and deployment. After that, specialize based on your target role.";
    }

    if (
      lower.includes("career") ||
      lower.includes("role")
    ) {
      return "Choose a career based on the intersection of your interests, strengths and the type of work you enjoy. Career Guidance can help you compare different technology paths.";
    }

    return "That's a good career question. Start by defining your target role, then identify the skills required, create a learning roadmap and build practical projects to demonstrate those skills.";
  };

  const handleSend = (text = message) => {
    const cleanMessage = text.trim();

    if (!cleanMessage) {
      return;
    }

    setMessages((previous) => [
      ...previous,
      {
        sender: "user",
        text: cleanMessage,
      },
      {
        sender: "ai",
        text: generateResponse(cleanMessage),
      },
    ]);

    setMessage("");
  };

  return (
    <div className="ai-page">

      {/* Sidebar */}
      <aside className="ai-sidebar">

        <div className="ai-brand">
          <div className="ai-brand-logo">CC</div>
          <span>Career Campus</span>
        </div>

        <nav className="ai-nav">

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

          <button className="active">
            <span>🤖</span>
            AI Career Assistant
          </button>

          <button onClick={() => navigate("/profile")}>
            <span>👤</span>
            My Profile
          </button>

        </nav>

        <button
          className="ai-logout"
          onClick={() => {
            localStorage.clear();
            navigate("/login");
          }}
        >
          ↪ Logout
        </button>

      </aside>

      {/* Main */}
      <main className="ai-main">

        <header className="ai-header">

          <div>
            <p>AI CAREER ASSISTANT</p>

            <h1>
              Your personal
              <span> career assistant.</span>
            </h1>

            <p>
              Get guidance for your career, skills, projects and interviews.
            </p>
          </div>

          <div className="ai-avatar">
            🤖
          </div>

        </header>

        <section className="ai-chat-container">

          <div className="ai-chat-header">

            <div className="ai-status-icon">
              ✦
            </div>

            <div>
              <h2>Career Campus AI</h2>
              <span>
                <i></i>
                Career support assistant
              </span>
            </div>

          </div>

          <div className="ai-messages">

            {messages.map((item, index) => (
              <div
                className={`ai-message-row ${item.sender}`}
                key={index}
              >

                {item.sender === "ai" && (
                  <div className="message-avatar">
                    ✦
                  </div>
                )}

                <div className="message-bubble">
                  {item.text}
                </div>

              </div>
            ))}

          </div>

          <div className="ai-suggestions">

            <span>Try asking:</span>

            <div>
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => handleSend(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>

          </div>

          <form
            className="ai-input-area"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >

            <input
              type="text"
              placeholder="Ask something about your career..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />

            <button type="submit">
              Send →
            </button>

          </form>

          <p className="ai-disclaimer">
            AI-generated guidance should be evaluated alongside your own research and goals.
          </p>

        </section>

      </main>

    </div>
  );
}

export default AICareerAssistant;