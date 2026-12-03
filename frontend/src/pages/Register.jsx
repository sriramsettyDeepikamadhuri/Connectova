import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import FormField from "../components/FormField";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", mobile: "", password: "", confirmPassword: "" });
  const [message, setMessage] = useState("");

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (Object.values(form).some(value => !value.trim())) {
      setMessage("Please complete all fields.");
      return;
    }
    if (form.password.length < 8) {
      setMessage("Use a password with at least 8 characters.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }
    setMessage("Demo registration complete. Backend registration will be added later.");
    window.setTimeout(() => navigate("/dashboard"), 1000);
  }

  return (
    <main className="auth-page">
      <section className="auth-card auth-card-wide">
        <span className="eyebrow">JOIN THE COMMUNITY</span>
        <h1>Create your account</h1>
        <p className="muted">A small act of sharing can help someone stay connected.</p>
        <form onSubmit={handleSubmit} className="form-stack">
          <FormField label="Full name" name="name" placeholder="Your full name" value={form.name} onChange={update} />
          <FormField label="Email address" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={update} />
          <FormField label="Mobile number" name="mobile" type="tel" placeholder="Enter mobile number" value={form.mobile} onChange={update} />
          <FormField label="Password" name="password" type="password" placeholder="At least 8 characters" value={form.password} onChange={update} />
          <FormField label="Confirm password" name="confirmPassword" type="password" placeholder="Re-enter password" value={form.confirmPassword} onChange={update} />
          {message && <p className="form-message" role="status">{message}</p>}
          <button className="button button-primary full-width" type="submit">Create Account</button>
        </form>
        <p className="auth-switch">Already registered? <Link to="/login">Login</Link></p>
        <p className="demo-note">Demo screen only. Do not use a real password here; secure backend authentication is not implemented yet.</p>
      </section>
    </main>
  );
}
