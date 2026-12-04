import { Link } from "react-router-dom";
import { ArrowRight, MapPin, ShieldCheck, Users, Wifi, Zap } from "lucide-react";
import logo from "../assets/connectova-logo.webp";

const features = [
  { icon: <MapPin />, title: "Discover nearby", text: "Find willing community providers within the platform's 500 m discovery range." },
  { icon: <Users />, title: "Share by choice", text: "Providers review each request and decide whether they want to help." },
  { icon: <ShieldCheck />, title: "Community trust", text: "Use request details, feedback and reporting to encourage responsible connections." }
];

export default function Home() {
  return <div className="home-page">
    <section className="hero">
      <div className="hero-copy">
        <span className="eyebrow"><span className="status-dot" /> COMMUNITY-POWERED CONNECTIVITY</span>
        <h1>Turn unused data<br /><span className="gradient-text">into local access.</span></h1>
        <p className="hero-description">Connectova helps people with unused mobile internet connect with nearby people who temporarily need access. Discover, request and coordinate a hotspot connection — together.</p>
        <div className="hero-actions">
          <Link to="/register" className="button">Join Connectova <ArrowRight size={18} /></Link>
          <Link to="/dashboard" className="button button-ghost">Explore dashboard</Link>
        </div>
        <div className="hero-note"><Wifi size={17} /> A free platform that helps people connect through voluntary hotspot sharing.</div>
      </div>
      <div className="hero-visual">
        <div className="visual-glow" />
        <img src={logo} alt="Connectova — people sharing connectivity" />
        <div className="floating-pill pill-top"><span className="pill-dot cyan" /> Nearby connection</div>
        <div className="floating-pill pill-bottom"><span className="pill-dot purple" /> Share when you can</div>
      </div>
    </section>
    <section className="features-section">
      <div className="section-heading">
        <span className="eyebrow">HOW CONNECTOVA HELPS</span>
        <h2>Small data. <span className="gradient-text">Big difference.</span></h2>
        <p>Make unused connectivity useful to someone close by.</p>
      </div>
      <div className="feature-grid">{features.map((f) => <article className="feature-card" key={f.title}>
        <div className="feature-icon">{f.icon}</div><h3>{f.title}</h3><p>{f.text}</p>
      </article>)}</div>
    </section>
    <section className="cta-panel">
      <div><span className="eyebrow">BE PART OF THE NETWORK</span><h2>Connectivity works better <span className="gradient-text">when we share.</span></h2></div>
      <Link to="/register" className="button">Get started <ArrowRight size={18} /></Link>
    </section>
    <footer className="footer"><div className="brand"><span className="brand-icon"><Zap size={18} /></span><span>Connect<span className="gradient-text">ova</span></span></div><p>Turn Unused Data Into Local Access.</p><small>© 2026 Connectova · A community connection platform</small></footer>
  </div>;
}
