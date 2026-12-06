export default function Dashboard({ onQuickCreate }) {
  return (
    <div style={{ padding: "16px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "8px",
        }}
      >
        <h2>Dashboard</h2>
        <button onClick={onQuickCreate}>+ Quick Create Task</button>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "12px",
          margin: "16px 0",
        }}
      >
        <div style={{ border: "1px solid #ccc", padding: "12px" }}>
          <strong>Total Projects</strong>
          <p>3</p>
        </div>
        <div style={{ border: "1px solid #ccc", padding: "12px" }}>
          <strong>Total Tasks</strong>
          <p>12</p>
        </div>
        <div style={{ border: "1px solid #ccc", padding: "12px" }}>
          <strong>Pending</strong>
          <p>7</p>
        </div>
        <div style={{ border: "1px solid #ccc", padding: "12px" }}>
          <strong>Completed</strong>
          <p>5</p>
        </div>
      </div>

      <h3>Recent Tasks</h3>
      <ul>
        <li>Setup React & Vite - Completed</li>
        <li>Build Dashboard & Login UI - Pending</li>
        <li>Configure Express health route - Pending</li>
      </ul>
    </div>
  );
}