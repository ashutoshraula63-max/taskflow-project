import { useState } from "react";

const initialProjects = [
  {
    id: 1,
    name: "TaskFlow Core UI",
    description: "Build frontend layout, dashboard and core screens.",
    progress: "45%",
  },
  {
    id: 2,
    name: "Backend & API Setup",
    description: "Create Express server and health endpoint.",
    progress: "20%",
  },
  {
    id: 3,
    name: "Database Schema",
    description: "Prepare Users, Projects and Tasks tables.",
    progress: "10%",
  },
];

export default function Projects({ onGoToTasks }) {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDesc, setEditDesc] = useState("");

  const filteredProjects = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
  );

  function startEdit(project) {
    setEditingId(project.id);
    setEditName(project.name);
    setEditDesc(project.description);
  }

  function saveEdit(id) {
    const updated = projects.map((p) =>
      p.id === id ? { ...p, name: editName || p.name, description: editDesc || p.description } : p
    );
    setProjects(updated);
    if (selectedProject && selectedProject.id === id) {
      setSelectedProject(updated.find((p) => p.id === id));
    }
    setEditingId(null);
  }

  return (
    <div style={{ padding: "16px" }}>
      <h2>Projects</h2>

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search projects..."
        style={{ padding: "6px", marginBottom: "14px", width: "240px" }}
      />

      {selectedProject ? (
        <div style={{ border: "1px solid #ccc", padding: "14px", marginBottom: "16px" }}>
          <button onClick={() => setSelectedProject(null)}>← Back to Project List</button>
          <h3>{selectedProject.name}</h3>
          <p>{selectedProject.description}</p>
          <p><strong>Progress Summary:</strong> {selectedProject.progress} (Sample)</p>
          <button onClick={onGoToTasks}>+ Add Task</button>
          <h4>Project Tasks (Placeholder)</h4>
          <ul>
            <li>Sample Task 1 - Pending</li>
            <li>Sample Task 2 - Completed</li>
          </ul>
        </div>
      ) : (
        <div style={{ display: "grid", gap: "12px" }}>
          {filteredProjects.map((project) => (
            <div key={project.id} style={{ border: "1px solid #ccc", padding: "12px" }}>
              {editingId === project.id ? (
                <div>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    style={{ marginBottom: "6px", display: "block" }}
                  />
                  <input
                    type="text"
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    style={{ marginBottom: "8px", display: "block" }}
                  />
                  <button onClick={() => saveEdit(project.id)}>Save</button>{" "}
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              ) : (
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <p><strong>Progress:</strong> {project.progress}</p>
                  <button onClick={() => setSelectedProject(project)}>Open</button>{" "}
                  <button onClick={() => startEdit(project)}>Edit</button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}