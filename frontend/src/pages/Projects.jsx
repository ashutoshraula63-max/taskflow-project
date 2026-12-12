import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest, clearAuthSession } from "../api";

export default function Projects() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function fetchProjects() {
    setLoading(true);
    setError("");
    try {
      const data = await apiRequest("/projects");
      setProjects(data.projects || []);
    } catch (err) {
      if (err.status === 401) {
        clearAuthSession();
        navigate("/login");
      } else {
        setError(err.message || "Failed to load projects");
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await apiRequest("/projects", {
        method: "POST",
        body: JSON.stringify({ name, description }),
      });
      setName("");
      setDescription("");
      await fetchProjects();
    } catch (err) {
      setError(err.message || "Failed to create project");
    }
  };

  const startEdit = (proj) => {
    setEditingId(proj.project_id);
    setEditName(proj.name);
    setEditDescription(proj.description || "");
  };

  const handleUpdate = async (projectId) => {
    setError("");
    try {
      await apiRequest(`/projects/${projectId}`, {
        method: "PATCH",
        body: JSON.stringify({ name: editName, description: editDescription }),
      });
      setEditingId(null);
      await fetchProjects();
    } catch (err) {
      setError(err.message || "Failed to update project");
    }
  };

  const handleDelete = async (projectId) => {
    setError("");
    try {
      await apiRequest(`/projects/${projectId}`, { method: "DELETE" });
      if (selectedProject?.project_id === projectId) {
        setSelectedProject(null);
      }
      await fetchProjects();
    } catch (err) {
      setError(err.message || "Failed to delete project");
    }
  };

  const handleViewDetail = async (projectId) => {
    setError("");
    try {
      const data = await apiRequest(`/projects/${projectId}`);
      setSelectedProject(data.project);
    } catch (err) {
      setError(err.message || "Failed to load project details");
    }
  };

  return (
    <div style={{ maxWidth: "850px", margin: "40px auto", padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Projects</h2>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <form onSubmit={handleCreate} style={{ display: "flex", gap: "10px", margin: "20px 0", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Project Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Create Project</button>
      </form>

      {loading ? (
        <p>Loading projects...</p>
      ) : projects.length === 0 ? (
        <p>No projects yet. Create your first project above.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {projects.map((proj) => (
            <div key={proj.project_id} style={{ padding: "14px", border: "1px solid #ddd", borderRadius: "8px" }}>
              {editingId === proj.project_id ? (
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                  <input value={editName} onChange={(e) => setEditName(e.target.value)} />
                  <input value={editDescription} onChange={(e) => setEditDescription(e.target.value)} />
                  <button onClick={() => handleUpdate(proj.project_id)}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              ) : (
                <>
                  <h4>{proj.name}</h4>
                  <p>{proj.description || "No description"}</p>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <button onClick={() => handleViewDetail(proj.project_id)}>View</button>
                    <button onClick={() => startEdit(proj)}>Edit</button>
                    <button onClick={() => handleDelete(proj.project_id)}>Delete</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {selectedProject && (
        <div style={{ marginTop: "24px", padding: "16px", border: "1px solid #888", borderRadius: "8px" }}>
          <h3>Project Detail</h3>
          <p><strong>ID:</strong> {selectedProject.project_id}</p>
          <p><strong>Name:</strong> {selectedProject.name}</p>
          <p><strong>Description:</strong> {selectedProject.description || "None"}</p>
          <button onClick={() => setSelectedProject(null)}>Close Detail</button>
        </div>
      )}
    </div>
  );
}