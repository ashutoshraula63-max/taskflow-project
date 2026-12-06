import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import LoginRegister from "./pages/LoginRegister";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div>
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      {activePage === "dashboard" && (
        <Dashboard onQuickCreate={() => setActivePage("tasks")} />
      )}
      {activePage === "login" && <LoginRegister />}
      {activePage === "projects" && (
        <Projects onGoToTasks={() => setActivePage("tasks")} />
      )}
      {activePage === "tasks" && <Tasks />}
    </div>
  );
}