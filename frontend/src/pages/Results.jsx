import { useState } from "react";
import { api } from "../api";
import useApi from "../hooks/useApi";

const emptyForm = () => ({
  student: "",
  subject: "",
  examType: "Midterm",
  marksObtained: "",
  totalMarks: "100",
  term: "Term 1",
  academicYear: String(new Date().getFullYear()),
});

const percentage = (result) =>
  Math.round((result.marksObtained / result.totalMarks) * 100);

export default function Results() {
  const students = useApi("/students");
  const results = useApi("/results");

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

    try {
      await api.post("/results", form);
      setForm(emptyForm());
      await results.reload();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (result) => {
    if (!window.confirm(`Delete this ${result.subject} result?`)) return;

    try {
      await api.remove(`/results/${result._id}`);
      await results.reload();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <>
      <section className="card">
        <h2>Add a result</h2>

        <form className="form" onSubmit={handleSubmit}>
          <select name="student" value={form.student} onChange={handleChange} required>
            <option value="">Select student</option>
            {students.data.map((student) => (
              <option key={student._id} value={student._id}>
                {student.firstName} {student.lastName} ({student.admissionNumber})
              </option>
            ))}
          </select>

          <input name="subject" placeholder="Subject (e.g. Maths)" value={form.subject} onChange={handleChange} required />

          <select name="examType" value={form.examType} onChange={handleChange}>
            <option>Quiz</option>
            <option>Midterm</option>
            <option>Final</option>
            <option>Assignment</option>
          </select>

          <input type="number" name="marksObtained" placeholder="Marks obtained" min="0" step="any" value={form.marksObtained} onChange={handleChange} required />
          <input type="number" name="totalMarks" placeholder="Total marks" min="1" step="any" value={form.totalMarks} onChange={handleChange} required />

          <select name="term" value={form.term} onChange={handleChange}>
            <option>Term 1</option>
            <option>Term 2</option>
            <option>Term 3</option>
          </select>

          <input name="academicYear" placeholder="Academic year" value={form.academicYear} onChange={handleChange} required />

          <button className="btn" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Add result"}
          </button>
        </form>

        {message && <p className="error">{message}</p>}
      </section>

      <section className="card">
        <h2>All results ({results.data.length})</h2>

        {results.loading && <p className="muted">Loading...</p>}
        {results.error && <p className="error">{results.error}</p>}
        {!results.loading && !results.error && results.data.length === 0 && (
          <p className="muted">No results yet.</p>
        )}

        {results.data.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Subject</th>
                <th>Exam</th>
                <th>Marks</th>
                <th>%</th>
                <th>Term</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {results.data.map((result) => (
                <tr key={result._id}>
                  <td>
                    {result.student
                      ? `${result.student.firstName} ${result.student.lastName}`
                      : "Deleted student"}
                  </td>
                  <td>{result.subject}</td>
                  <td>{result.examType}</td>
                  <td>{result.marksObtained} / {result.totalMarks}</td>
                  <td>
                    <span className={percentage(result) >= 50 ? "badge badge-pass" : "badge badge-fail"}>
                      {percentage(result)}%
                    </span>
                  </td>
                  <td>{result.term} {result.academicYear}</td>
                  <td>
                    <button className="btn-danger" onClick={() => handleDelete(result)}>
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