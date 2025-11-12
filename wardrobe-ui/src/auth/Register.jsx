import React, { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      await register(name, email, password);
      nav("/wardrobe");
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div className="centered">
      <div className="card narrow">
        <h2>Create account</h2>
        <form onSubmit={onSubmit} className="form">
          <label>Name<input value={name} onChange={e=>setName(e.target.value)} required /></label>
          <label>Email<input value={email} onChange={e=>setEmail(e.target.value)} type="email" required /></label>
          <label>Password<input value={password} onChange={e=>setPassword(e.target.value)} type="password" required /></label>
          {err && <div className="error">{err}</div>}
          <button className="btn primary" type="submit">Register</button>
        </form>
        <div className="muted mt8">Have an account? <Link to="/login">Sign in</Link></div>
      </div>
    </div>
  );
}