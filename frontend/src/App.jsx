import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";

const pages = { Dashboard, Students };

function ComingSoon({ name }) {
  return (
    <section className="card">
      <h2>{name}</h2>
      <p className="muted">This section is planned for the next version.</p>
    </section>
  );
}

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const Page = pages[page];

  return (
    <div className="dashboard-layout">
      <Sidebar active={page} onNavigate={setPage} />

      <main className="dashboard-main">
        <Header title={page} />

        <section className="dashboard-content">
          {Page ? <Page /> : <ComingSoon name={page} />}
        </section>
      </main>
    </div>
  );
}