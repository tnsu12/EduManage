import { useMemo, useState } from "react";
import { api } from "../api";
import useApi from "../hooks/useApi";

const STATUSES = ["Present", "Absent", "Late", "Excused"];

// Today's date as YYYY-MM-DD in the user's own time zone
const todayString = () => {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
};

export default function Attendance() {
  const students = useApi("/students");
  const attendance = useApi("/attendance");

  const [date, setDate] = useState(todayString);
  const [changes, setChanges] = useState({});
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState(null);

  // Records already saved for the chosen date, keyed by student id
  const saved = useMemo(() => {
    const map = {};
    attendance.data.forEach((record) => {
      if (record.date.slice(0, 10) === date && record.student) {
        map[record.student._id] = { id: record._id, status: record.status };
      }
    });
    return map;
  }, [attendance.data, date]);

  const statusOf = (studentId) =>
    changes[studentId] ?? saved[studentId]?.status ?? "Present";

  const handleDateChange = (event) => {
    setDate(event.target.value);
    setChanges({});
    setNotice(null);
  };

  const setStatus = (studentId, status) => {
    setChanges({ ...changes, [studentId]: status });
  };

  const markAllPresent = () => {
    const all = {};
    students.data.forEach((student) => {
      all[student._id] = "Present";
    });
    setChanges(all);
  };

  const handleSave = async () => {
    setSaving(true);
    setNotice(null);

    try {
      await Promise.all(
        students.data.map((student) => {
          const status = statusOf(student._id);
          const existing = saved[student._id];

          if (!existing) {
            return api.post("/attendance", { student: student._id, date, status });
          }
          if (existing.status !== status) {
            return api.put(`/attendance/${existing.id}`, { status });
          }
          return null;
        })
      );

      setChanges({});
      await attendance.reload();
      setNotice({ type: "success", text: "Attendance saved." });
    } catch (err) {
      setNotice({ type: "error", text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const counts = STATUSES.map((status) => ({
    status,
    total: students.data.filter((s) => statusOf(s._id) === status).length,
  }));

  if (students.loading || attendance.loading) {
    return <p className="muted">Loading attendance...</p>;
  }
  if (students.error || attendance.error) {
    return <p className="error">{students.error || attendance.error}</p>;
  }

  return (
    <section className="card">
      <h2>Daily attendance</h2>

      <div className="toolbar">
        <label className="toolbar-field">
          Date
          <input type="date" value={date} onChange={handleDateChange} />
        </label>

        <button type="button" className="btn-outline" onClick={markAllPresent}>
          Mark all present
        </button>

        <button type="button" className="btn" onClick={handleSave} disabled={saving}>
          {saving ? "Saving..." : "Save attendance"}
        </button>
      </div>

      {notice && (
        <p className={notice.type === "success" ? "notice-success" : "error"}>
          {notice.text}
        </p>
      )}

      <p className="muted summary">
        {counts.map((c) => `${c.status}: ${c.total}`).join("  |  ")}
      </p>

      {students.data.length === 0 ? (
        <p className="muted">No students yet. Add students first.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Student</th>
              <th>Admission no.</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.data.map((student) => (
              <tr key={student._id}>
                <td>{student.firstName} {student.lastName}</td>
                <td>{student.admissionNumber}</td>
                <td>
                  <select
                    className={`status-select status-${statusOf(student._id).toLowerCase()}`}
                    value={statusOf(student._id)}
                    onChange={(event) => setStatus(student._id, event.target.value)}
                  >
                    {STATUSES.map((status) => (
                      <option key={status}>{status}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}