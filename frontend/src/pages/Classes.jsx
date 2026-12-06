import { useState } from "react";
import { api } from "../api";
import useApi from "../hooks/useApi";

const emptyForm = () => ({
  name: "",
  grade: "",
  section: "",
  academicYear: String(new Date().getFullYear()),
  teacher: "",
  capacity: "40",
});

export default function Classes() {
  const classes = useApi("/classes");
  const teachers = useApi("/teachers");
  const students = useApi("/students");

  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    const payload = { ...form };
    if (!payload.teacher) delete payload.teacher;

    try {
      await api.post("/classes", payload);
      setForm(emptyForm());
      await classes.reload();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (schoolClass) => {
    if (!window.confirm(`Delete class ${schoolClass.name}?`)) return;

    try {
      await api.remove(`/classes/${schoolClass._id}`);
      await classes.reload();
    } catch (err) {
      setMessage(err.message);
    }
  };

  const studentCount = (classId) =>
    students.data.filter((student) => student.class?._id === classId).length;

  return (
    <>
      <section className="card">
        <h2>Add a class</h2>

        <form className="form" onSubmit={handleSubmit}>
          <input name="name" placeholder="Class name (e.g. Grade 9A)" value={form.name} onChange={handleChange} required />
          <input name="grade" placeholder="Grade (e.g. 9)" value={form.grade} onChange={handleChange} required />
          <input name="section" placeholder="Section (e.g. A)" value={form.section} onChange={handleChange} required />
          <input name="academicYear" placeholder="Academic year" value={form.academicYear} onChange={handleChange} required />

          <select name="teacher" value={form.teacher} onChange={handleChange}>
            <option value="">No class teacher yet</option>
            {teachers.data.map((teacher) => (
              <option key={teacher._id} value={teacher._id}>
                {teacher.firstName} {teacher.lastName} ({teacher.subject})
              </option>
            ))}
          </select>

          <input type="number" name="capacity" placeholder="Capacity" min="1" value={form.capacity} onChange={handleChange} required />

          <button className="btn" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Add class"}
          </button>
        </form>

        {message && <p className="error">{message}</p>}
      </section>

      <section className="card">
        <h2>All classes ({classes.data.length})</h2>

        {classes.loading && <p className="muted">Loading...</p>}
        {classes.error && <p className="error">{classes.error}</p>}
        {!classes.loading && !classes.error && classes.data.length === 0 && (
          <p className="muted">No classes yet.</p>
        )}

        {classes.data.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Class</th>
                <th>Grade / Section</th>
                <th>Year</th>
                <th>Class teacher</th>
                <th>Students</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {classes.data.map((schoolClass) => (
                <tr key={schoolClass._id}>
                  <td>{schoolClass.name}</td>
                  <td>{schoolClass.grade} / {schoolClass.section}</td>
                  <td>{schoolClass.academicYear}</td>
                  <td>
                    {schoolClass.teacher
                      ? `${schoolClass.teacher.firstName} ${schoolClass.teacher.lastName}`
                      : "-"}
                  </td>
                  <td>{studentCount(schoolClass._id)} / {schoolClass.capacity}</td>
                  <td>
                    <button className="btn-danger" onClick={() => handleDelete(schoolClass)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </>
  );
}