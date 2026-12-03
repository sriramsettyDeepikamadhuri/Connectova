import { Link } from "react-router-dom";
import { ArrowRight, HandHelping, Search } from "lucide-react";

export default function Dashboard() {
  return (
    <main className="page-shell">
      <div className="page-intro">
        <span className="eyebrow">YOUR CONNECTOVA SPACE</span>
        <h1>How would you like to connect today?</h1>
        <p className="muted">You can switch roles whenever your needs change.</p>
      </div>
      <div className="role-grid">
        <article className="role-card provider-role">
          <div className="role-icon"><HandHelping size={30} /></div>
          <span className="role-label">I HAVE UNUSED DATA</span>
          <h2>Become a Provider</h2>
          <p>Make your available mobile internet useful to someone nearby. You decide whether to accept a request.</p>
          <Link to="/provider" className="button button-primary">Continue as Provider <ArrowRight size={17} /></Link>
        </article>
        <article className="role-card seeker-role">
          <div className="role-icon"><Search size={30} /></div>
          <span className="role-label">I NEED INTERNET</span>
          <h2>Become a Seeker</h2>
          <p>Tell the community how much data you need and why. Find a provider and request temporary access.</p>
          <Link to="/seeker" className="button button-primary">Continue as Seeker <ArrowRight size={17} /></Link>
        </article>
      </div>
      <p className="privacy-note">Your location and personal details should only be shared when needed and with your consent.</p>
    </main>
  );
}
