// src/components/AuthForm.jsx
import React, { useMemo, useState } from "react";
import { login, signup } from "./services/auth";
import "./AuthForm.css";

export default function AuthForm({ initialMode = "signup", onSuccess }) {
  const [mode, setMode] = useState(initialMode); // "login" | "signup"
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const canSubmit = useMemo(() => {
    const emailOk = /\S+@\S+\.\S+/.test(form.email);
    const pwOk = form.password.length >= 6;
    if (mode === "login") return emailOk && pwOk;
    const nameOk = form.name.trim().length >= 2;
    const matchOk = form.password === form.confirm;
    return emailOk && pwOk && nameOk && matchOk;
  }, [form, mode]);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit || loading) return;
    setError(""); setLoading(true);
    try {
      const user = mode === "login"
        ? await login(form.email, form.password)
        : await signup({ name: form.name, email: form.email, password: form.password });
      onSuccess?.(user);
    } catch (err) {
      setError(err?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      

      <form onSubmit={onSubmit} className="auth-form">
        <h1>{mode === "login" ? "Log in" : "Sign up"}</h1>
        {mode === "signup" && (
          <div className="field">
            <label>Name</label>
            <input name="name" value={form.name} onChange={onChange} />
          </div>
        )}
        <div className="field">
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={onChange} />
        </div>
        <div className="field">
          <label>Password</label>
          <input name="password" type="password" value={form.password} onChange={onChange} />
        </div>
        {mode === "signup" && (
          <div className="field">
            <label>Confirm password</label>
            <input name="confirm" type="password" value={form.confirm} onChange={onChange} />
          </div>
        )}
        {error && <div className="auth-error">{error}</div>}
        <button type="submit" disabled={!canSubmit || loading}>
          {loading ? "Please wait…" : mode === "login" ? "Log in" : "Sign up"}
        </button>
        <div className="auth-switch">
          {mode === "login" ? (
            <>Don’t have an account? <button onClick={() => setMode("signup")}>Sign up</button></>
          ) : (
            <>Already have an account? <button onClick={() => setMode("login")}>Log in</button></>
          )}
        </div>
      </form>

      
    </div>
  );
}
