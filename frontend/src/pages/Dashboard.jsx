import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest, clearAuthSession, getStoredUser } from "../api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(getStoredUser());
  const [projectsCount, setProjectsCount] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const meData = await apiRequest("/auth/me");
        if (meData.user) {
          setUser(meData.user);
        }

        const projData = await apiRequest("/projects");
        setProjectsCount((projData.projects || []).length);
      } catch (err) {
        if (err.status === 401) {
          clearAuthSession();
          navigate("/login");
        } else {
          setError(err.message || "Failed to load dashboard");
        }
      }
    }

    loadDashboard();
  }, [navigate]);

  const handleLogout = () => {
    clearAuthSession();
    navigate("/login");
  };

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Welcome, {user?.name || "User"}!</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <p style={{ color: "#555" }}>Email: {user?.email}</p>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <div style={{ marginTop: "24px", padding: "20px", border: "1px solid #ddd", borderRadius: "8px" }}>
        <h3>Your Projects: {projectsCount}</h3>
        <Link to="/projects">Go to Projects Management</Link>
      </div>
    </div>
  );
}