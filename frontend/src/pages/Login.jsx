import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import FormField from "../components/FormField";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!email.trim() || !password) {
      setMessage("Please enter your email and password.");
      return;
    }
    setMessage("Demo login complete. Authentication will be connected later.");
    window.setTimeout(() => navigate("/dashboard"), 900);
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <span className="eyebrow">WELCOME BACK</span>
        <h1>Login to Connectova</h1>
        <p className="muted">Continue your journey of sharing connectivity.</p>
        <form onSubmit={handleSubmit} className="form-stack">
          <FormField label="Email address" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
          <FormField label="Password" type="password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} />
          {message && <p className="form-message" role="status">{message}</p>}
          <button className="button button-primary full-width" type="submit">Login</button>
        </form>
        <p className="auth-switch">New to Connectova? <Link to="/register">Create an account</Link></p>
        <p className="demo-note">Demo screen: no real account is created or authenticated yet.</p>
      </section>
    </main>
  );
}
