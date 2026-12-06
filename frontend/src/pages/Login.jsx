import { useEffect, useState } from "react";
import { School } from "lucide-react";
import { api } from "../api";

const emptyForm = { name: "", email: "", password: "", confirmPassword: "" };

export default function Login({ onLogin }) {
  const [setupRequired, setSetupRequired] = useState(false);
  const [checking, setChecking] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Ask the backend whether the first admin still has to be created
  useEffect(() => {
    api
      .get("/auth/status")
      .then((result) => setSetupRequired(result.setupRequired))
      .catch(() => setSetupRequired(false))
      .finally(() => setChecking(false));
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (setupRequired && form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const result = setupRequired
        ? await api.post("/auth/setup", {
            name: form.name,
            email: form.email,
            password: form.password,
          })
        : await api.post("/auth/login", {
            email: form.email,
            password: form.password,
          });

      onLogin(result.token, result.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="login-page">
        <p className="login-loading">Loading...</p>
      </div>
    );
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-brand">
          <School size={34} />
          <h1>EduManage</h1>
        </div>

        <p className="muted">
          {setupRequired
            ? "Welcome! Create the administrator account to get started."
            : "Sign in to the administration dashboard."}
        </p>

        {setupRequired && (
          <label>
            Full name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          </label>
        )}

        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            autoComplete="username"
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            autoComplete={setupRequired ? "new-password" : "current-password"}
            minLength={setupRequired ? 8 : undefined}
            required
          />
        </label>

        {setupRequired && (
          <label>
            Confirm password
            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>
        )}

        {setupRequired && (
          <p className="muted hint">Use at least 8 characters.</p>
        )}

        {error && <p className="error">{error}</p>}

        <button className="btn" type="submit" disabled={loading}>
          {loading
            ? "Please wait..."
            : setupRequired
              ? "Create administrator account"
              : "Sign in"}
        </button>
      </form>
    </div>
  );
}