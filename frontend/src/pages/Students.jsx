import { useState } from "react";
import { api } from "../api";
import useApi from "../hooks/useApi";

const emptyForm = {
  firstName: "",
  lastName: "",
  admissionNumber: "",
  gender: "Male",
  phone: "",
};

export default function Students() {
  const { data: students, loading, error, reload } = useApi("/students");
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
      await api.post("/students", form);
      setForm(emptyForm);
      reload();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (student) => {
    const confirmed = window.confirm(
      `Delete ${student.firstName} ${student.lastName}?`
    );
    if (!confirmed) return;

    try {
      await api.remove(`/students/${student._id}`);
      reload();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <>
      <section className="card">
        <h2>Add a student</h2>

        <form className="form" onSubmit={handleSubmit}>
          <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} required />
          <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} required />
          <input name="admissionNumber" placeholder="Admission no. (e.g. EDU-002)" value={form.admissionNumber} onChange={handleChange} required />
          <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
          <select name="gender" value={form.gender} onChange={handleChange}>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <button className="btn" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Add student"}
          </button>
        </form>

        {message && <p className="error">{message}</p>}
      </section>

      <section className="card">
        <h2>All students ({students.length})</h2>

        {loading && <p className="muted">Loading...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && students.length === 0 && (
          <p className="muted">No students yet.</p>
        )}

        {students.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Admission no.</th>
                <th>Gender</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td>{student.firstName} {student.lastName}</td>
                  <td>{student.admissionNumber}</td>
                  <td>{student.gender}</td>
                  <td>{student.status}</td>
                  <td>
                    <button className="btn-danger" onClick={() => handleDelete(student)}>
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