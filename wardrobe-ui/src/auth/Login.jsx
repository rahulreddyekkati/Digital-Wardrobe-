import React, { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      await login(email, password);
      nav("/wardrobe");
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div className="centered">
      <div className="card narrow">
        <h2>Sign in</h2>
        <form onSubmit={onSubmit} className="form">
          <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} type="email" required /></label>
          <label>Password<input value={password} onChange={e=>setPassword(e.target.value)} type="password" required /></label>
          {err && <div className="error">{err}</div>}
          <button className="btn primary" type="submit">Login</button>
        </form>
        <div className="muted mt8">No account? <Link to="/register">Create one</Link></div>
      </div>
    </div>
  );
}