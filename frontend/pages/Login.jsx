import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.post(
        "/api/auth/login",
        formData
      );

      // Backend returns access_token directly
      const { access_token, token_type } = response.data;

      // Save authentication information
      localStorage.setItem("access_token", access_token);
      localStorage.setItem("token_type", token_type);

      // Save user information returned by backend
      localStorage.setItem(
        "user",
        JSON.stringify(response.data)
      );

      // Go to dashboard
      navigate("/dashboard");

    } catch (err) {
      console.error("Login error:", err);

      if (err.response?.status === 401) {
        setError("Invalid email or password.");
      } else {
        setError("Login failed. Please try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      {/* ================= LEFT SIDE ================= */}

      <div className="login-left">

        <div className="brand">
          <div className="brand-logo">CC</div>
          <span>Career Campus</span>
        </div>

        <div className="login-hero">

          <p className="eyebrow">
            WELCOME BACK
          </p>

          <h1>
            Continue your
            <span> career journey.</span>
          </h1>

          <p className="hero-description">
            Sign in to access personalized career guidance,
            skill recommendations, learning roadmaps and
            opportunities designed for your goals.
          </p>

          <div className="features">

            <div className="feature">

              <div className="check">
                ✓
              </div>

              <div>
                <strong>
                  Personalized Career Guidance
                </strong>

                <p>
                  Discover career paths that match your skills.
                </p>
              </div>

            </div>

            <div className="feature">

              <div className="check">
                ✓
              </div>

              <div>
                <strong>
                  Smart Skill Roadmaps
                </strong>

                <p>
                  Know exactly what to learn next.
                </p>
              </div>

            </div>

            <div className="feature">

              <div className="check">
                ✓
              </div>

              <div>
                <strong>
                  AI-Powered Career Support
                </strong>

                <p>
                  Make better decisions about your future.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>


      {/* ================= RIGHT SIDE ================= */}

      <div className="login-right">

        <div className="login-card">

          <div className="card-header">

            <p className="eyebrow">
              WELCOME BACK
            </p>

            <h2>
              Sign in to your account
            </h2>

            <p>
              Continue building your career with Career Campus.
            </p>

          </div>


          {/* LOGIN FORM */}

          <form onSubmit={handleSubmit}>

            {/* EMAIL */}

            <div className="form-group">

              <label htmlFor="email">
                Email Address
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  ✉
                </span>

                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />

              </div>

            </div>


            {/* PASSWORD */}

            <div className="form-group">

              <label htmlFor="password">
                Password
              </label>

              <div className="input-wrapper">

                <span className="input-icon">
                  🔒
                </span>

                <input
                  id="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? "Hide" : "Show"}
                </button>

              </div>

              <small>
                Enter the password you used during registration.
              </small>

            </div>


            {/* ERROR */}

            {error && (
              <div className="login-error">

                <span>!</span>

                {error}

              </div>
            )}


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >

              {loading
                ? "Signing in..."
                : "Sign In"}

              {!loading && (
                <span>→</span>
              )}

            </button>

          </form>


          {/* REGISTER LINK */}

          <div className="register-link">

            Don't have an account?

            <button
              type="button"
              onClick={() => navigate("/register")}
            >
              Create account
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;