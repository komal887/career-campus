import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import CareerGuidance from "../pages/CareerGuidance";
import SkillRoadmap from "../pages/SkillRoadmap";
import Opportunities from "../pages/Opportunities";
import AICareerAssistant from "../pages/AICareerAssistant";
import Profile from "../pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Career Features */}
        <Route
          path="/career-guidance"
          element={<CareerGuidance />}
        />

        <Route
          path="/skill-roadmap"
          element={<SkillRoadmap />}
        />

        <Route
          path="/opportunities"
          element={<Opportunities />}
        />

        <Route
          path="/ai-career-assistant"
          element={<AICareerAssistant />}
        />

        <Route
          path="/profile"
          element={<Profile />}
        />

        {/* Root */}
        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Unknown URL */}
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;