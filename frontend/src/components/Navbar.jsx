export default function Navbar({ activePage, setActivePage }) {
  return (
    <nav
      style={{
        display: "flex",
        gap: "10px",
        padding: "12px",
        borderBottom: "1px solid #ccc",
        flexWrap: "wrap",
      }}
    >
      <button onClick={() => setActivePage("dashboard")}>Dashboard</button>
      <button onClick={() => setActivePage("projects")}>Projects</button>
      <button onClick={() => setActivePage("tasks")}>Tasks</button>
      <button onClick={() => setActivePage("login")}>Login / Register</button>
    </nav>
  );
}