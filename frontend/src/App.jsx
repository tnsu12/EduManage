import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Teachers from "./pages/Teachers";
import Classes from "./pages/Classes";
import Attendance from "./pages/Attendance";
import Results from "./pages/Results";
import Login from "./pages/Login";
import { getStoredUser, saveSession, clearSession } from "./auth";

const pages = {
  Dashboard,
  Students,
  Teachers,
  Classes,
  Attendance,
  Results,
};

export default function App() {
  const [user, setUser] = useState(getStoredUser);
  const [page, setPage] = useState("Dashboard");

  useEffect(() => {
    const handleExpired = () => setUser(null);
    window.addEventListener("auth:expired", handleExpired);
    return () => window.removeEventListener("auth:expired", handleExpired);
  }, []);

  const handleLogin = (token, loggedInUser) => {
    saveSession(token, loggedInUser);
    setUser(loggedInUser);
    setPage("Dashboard");
  };

  const handleLogout = () => {
    clearSession();
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const Page = pages[page] || Dashboard;

  return (
    <div className="dashboard-layout">
      <Sidebar active={page} onNavigate={setPage} onLogout={handleLogout} />

      <main className="dashboard-main">
        <Header title={page} user={user} />

        <section className="dashboard-content">
          <Page />
        </section>
      </main>
    </div>
  );
}