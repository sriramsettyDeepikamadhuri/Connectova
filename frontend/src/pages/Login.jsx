import { Link } from "react-router-dom";
import { useState } from "react";
import PageTitle from "../components/PageTitle";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const submit = (e) => { e.preventDefault(); setMessage("Frontend demo only — connect the authentication API in the backend phase."); };
  return <section className="auth-wrap"><div className="auth-card">
    <PageTitle eyebrow="WELCOME BACK" title="Log in to Connectova" description="Continue making connectivity useful." />
    <form onSubmit={submit} className="form">
      <label>Email address<input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" /></label>
      <label>Password<input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" /></label>
      <button className="button full-width">Log in</button>
      {message && <p className="form-message">{message}</p>}
    </form>
    <p className="auth-switch">New to Connectova? <Link to="/register">Create an account</Link></p>
  </div></section>;
}
