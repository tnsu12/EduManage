import { Users, UserCheck, GraduationCap, BookOpen } from "lucide-react";

import useApi from "../hooks/useApi";
import { enrollmentByMonth } from "../utils/enrollment";
import StatCard from "../components/StatCard";
import DashboardChart from "../components/DashboardChart.jsx";

export default function Dashboard() {
  const students = useApi("/students");
  const teachers = useApi("/teachers");
  const classes = useApi("/classes");

  const loading = students.loading || teachers.loading || classes.loading;
  const error = students.error || teachers.error || classes.error;

  if (loading) return <p className="muted">Loading dashboard...</p>;
  if (error) return <p className="error">Could not load data: {error}</p>;

  const activeCount = students.data.filter((s) => s.status === "Active").length;

  const statistics = [
    {
      title: "Total Students",
      value: students.data.length,
      icon: Users,
      color: "#2563eb",
      note: "Registered in the system",
    },
    {
      title: "Active Students",
      value: activeCount,
      icon: UserCheck,
      color: "#16a34a",
      note: "Currently enrolled",
    },
    {
      title: "Total Teachers",
      value: teachers.data.length,
      icon: GraduationCap,
      color: "#9333ea",
      note: "Teaching staff",
    },
    {
      title: "Total Classes",
      value: classes.data.length,
      icon: BookOpen,
      color: "#ea580c",
      note: "Across all grades",
    },
  ];

  return (
    <>
      <div className="welcome-section">
        <h1>School Overview</h1>
        <p>Monitor your school's activities and performance.</p>
      </div>

      <div className="stats-grid">
        {statistics.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="dashboard-charts">
        <DashboardChart data={enrollmentByMonth(students.data)} />
      </div>
    </>
  );
}