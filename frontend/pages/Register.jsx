import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    education: "",
    skills: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const skills = formData.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter((skill) => skill.length > 0);

      await api.post("/api/users/", {
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        education: formData.education.trim() || null,
        skills,
      });

      setSuccess("Account created successfully!");

      setFormData({
        name: "",
        email: "",
        password: "",
        education: "",
        skills: "",
      });

      setTimeout(() => {
        navigate("/login");
      }, 1200);
    } catch (error) {
      if (error.response?.status === 409) {
        setError("An account with this email already exists.");
      } else if (error.response?.data?.detail) {
        setError(error.response.data.detail);
      } else {
        setError("Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">

        {/* Left Side */}
        <div className="register-intro">
          <div className="brand">
            <div className="brand-icon">CC</div>
            <span>Career Campus</span>
          </div>

          <div className="intro-content">
            <p className="intro-label">BUILD YOUR FUTURE</p>

            <h1>
              Your career.
              <br />
              <span>Your journey.</span>
              <br />
              Your success.
            </h1>

            <p className="intro-description">
              Create your Career Campus account and get personalized
              career guidance, skill recommendations, roadmaps and
              opportunities designed for your goals.
            </p>

            <div className="feature-list">
              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <div>
                  <strong>Personalized Career Guidance</strong>
                  <p>Discover career paths that match your skills.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <div>
                  <strong>Smart Skill Roadmaps</strong>
                  <p>Know exactly what to learn next.</p>
                </div>
              </div>

              <div className="feature-item">
                <div className="feature-icon">✓</div>
                <div>
                  <strong>AI-Powered Career Support</strong>
                  <p>Make better decisions about your future.</p>
                </div>
              </div>
            </div>
          </div>

          <p className="copyright">
            © 2026 Career Campus
          </p>
        </div>

        {/* Right Side */}
        <div className="register-section">
          <div className="register-card">

            <div className="mobile-brand">
              <div className="brand-icon">CC</div>
              <span>Career Campus</span>
            </div>

            <div className="form-header">
              <p className="form-label">GET STARTED</p>

              <h2>Create your account</h2>

              <p>
                Start your personalized career journey today.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* Name */}
              <div className="form-group">
                <label htmlFor="name">Full Name</label>

                <div className="input-wrapper">
                  <span className="input-icon">👤</span>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    minLength={2}
                    maxLength={100}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">Email Address</label>

                <div className="input-wrapper">
                  <span className="input-icon">✉</span>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="form-group">
                <label htmlFor="password">Password</label>

                <div className="input-wrapper">
                  <span className="input-icon">🔒</span>

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    minLength={8}
                    maxLength={128}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                <p className="field-hint">
                  Minimum 8 characters
                </p>
              </div>

              {/* Education */}
              <div className="form-group">
                <label htmlFor="education">
                  Education <span>(Optional)</span>
                </label>

                <div className="input-wrapper">
                  <span className="input-icon">🎓</span>

                  <input
                    id="education"
                    name="education"
                    type="text"
                    value={formData.education}
                    onChange={handleChange}
                    placeholder="e.g. BCA, B.Tech, MCA"
                  />
                </div>
              </div>

              {/* Skills */}
              <div className="form-group">
                <label htmlFor="skills">
                  Skills <span>(Optional)</span>
                </label>

                <div className="input-wrapper">
                  <span className="input-icon">⚡</span>

                  <input
                    id="skills"
                    name="skills"
                    type="text"
                    value={formData.skills}
                    onChange={handleChange}
                    placeholder="Python, React, MongoDB"
                  />
                </div>

                <p className="field-hint">
                  Separate multiple skills with commas.
                </p>
              </div>

              {/* Error */}
              {error && (
                <div className="message error-message">
                  <span>!</span>
                  {error}
                </div>
              )}

              {/* Success */}
              {success && (
                <div className="message success-message">
                  <span>✓</span>
                  {success}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="register-button"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account
                    <span>→</span>
                  </>
                )}
              </button>
            </form>

            <div className="login-link">
              <span>Already have an account?</span>

              <button
                type="button"
                onClick={() => navigate("/login")}
              >
                Sign in
              </button>
            </div>

            <p className="terms">
              By creating an account, you agree to our
              <span> Terms of Service</span> and
              <span> Privacy Policy</span>.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Register;