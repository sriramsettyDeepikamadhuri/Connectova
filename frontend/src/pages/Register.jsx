import { Link } from "react-router-dom";
import { useState } from "react";
import PageTitle from "../components/PageTitle";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", mobile: "", password: "", confirm: "" });
  const [message, setMessage] = useState("");
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); setMessage(form.password === form.confirm ? "Form looks good. Real account creation will be enabled when the backend is connected." : "Passwords do not match."); };
  return <section className="auth-wrap"><div className="auth-card">
    <PageTitle eyebrow="JOIN THE COMMUNITY" title="Create your account" description="One account. Two ways to connect." />
    <form onSubmit={submit} className="form">
      <label>Full name<input name="name" required value={form.name} onChange={change} placeholder="Your name" /></label>
      <label>Email address<input type="email" name="email" required value={form.email} onChange={change} placeholder="you@example.com" /></label>
      <label>Mobile number<input type="tel" name="mobile" required value={form.mobile} onChange={change} placeholder="Your mobile number" /></label>
      <div className="form-two"><label>Password<input type="password" name="password" minLength="6" required value={form.password} onChange={change} placeholder="At least 6 characters" /></label>
      <label>Confirm password<input type="password" name="confirm" required value={form.confirm} onChange={change} placeholder="Repeat password" /></label></div>
      <button className="button full-width">Create account</button>
      {message && <p className="form-message">{message}</p>}
    </form>
    <p className="auth-switch">Already registered? <Link to="/login">Log in</Link></p>
  </div></section>;
}
