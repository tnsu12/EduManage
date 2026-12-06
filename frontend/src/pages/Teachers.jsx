import { useState } from "react";
import { api } from "../api";
import useApi from "../hooks/useApi";

const emptyForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "",
  qualification: "",
};

export default function Teachers() {
  const { data: teachers, loading, error, reload } = useApi("/teachers");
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
      await api.post("/teachers", form);
      setForm(emptyForm);
      await reload();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (teacher) => {
    if (!window.confirm(`Delete ${teacher.firstName} ${teacher.lastName}?`)) return;

    try {
      await api.remove(`/teachers/${teacher._id}`);
      await reload();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <>
      <section className="card">
        <h2>Add a teacher</h2>

        <form className="form" onSubmit={handleSubmit}>
          <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} required />
          <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
          <input name="subject" placeholder="Subject (e.g. Physics)" value={form.subject} onChange={handleChange} required />
          <input name="qualification" placeholder="Qualification (e.g. BSc)" value={form.qualification} onChange={handleChange} />
          <button className="btn" type="submit" disabled={saving}>
            {saving ? "Saving..." : "Add teacher"}
          </button>
        </form>

        {message && <p className="error">{message}</p>}
      </section>

      <section className="card">
        <h2>All teachers ({teachers.length})</h2>

        {loading && <p className="muted">Loading...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && teachers.length === 0 && (
          <p className="muted">No teachers yet.</p>
        )}

        {teachers.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Subject</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Qualification</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {teachers.map((teacher) => (
                <tr key={teacher._id}>
                  <td>{teacher.firstName} {teacher.lastName}</td>
                  <td>{teacher.subject}</td>
                  <td>{teacher.email}</td>
                  <td>{teacher.phone || "-"}</td>
                  <td>{teacher.qualification || "-"}</td>
                  <td>
                    <button className="btn-danger" onClick={() => handleDelete(teacher)}>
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