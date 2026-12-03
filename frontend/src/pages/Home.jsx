import { Link } from "react-router-dom";
import { ArrowRight, MapPin, ShieldCheck, Users, Wifi } from "lucide-react";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot" /> COMMUNITY-POWERED CONNECTIVITY</div>
          <h1>Your Useless Is<br /><span>Someone Useful.</span></h1>
          <p className="hero-text">
            Have unused mobile data? Help someone nearby who temporarily needs
            internet. Connectova brings people together to share connectivity
            through voluntary hotspot sharing.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="button button-primary">Get Started <ArrowRight size={18} /></Link>
            <Link to="/login" className="button button-light">I already have an account</Link>
          </div>
          <div className="hero-note"><ShieldCheck size={17} /> Free community platform · You stay in control</div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="connect-card card-top"><span className="avatar avatar-blue">P</span><div><b>Data Provider</b><small>Unused data available</small></div><span className="status-pill">Available</span></div>
          <div className="signal-circle"><Wifi size={58} strokeWidth={1.5} /><span>CONNECT</span></div>
          <div className="connect-card card-bottom"><span className="avatar avatar-orange">S</span><div><b>Data Seeker</b><small>Needs temporary access</small></div><MapPin size={19} className="pin-icon" /></div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <span className="eyebrow">HOW CONNECTOVA WORKS</span>
          <h2>One connection can make a difference.</h2>
          <p>Connect with people nearby and coordinate a hotspot connection when both sides agree.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card"><div className="feature-icon"><Users /></div><h3>Choose your role</h3><p>Act as a provider when you have unused data, or as a seeker when you need temporary internet access.</p></article>
          <article className="feature-card"><div className="feature-icon"><MapPin /></div><h3>Find people nearby</h3><p>Discover potential connections within the planned 500-metre discovery range.</p></article>
          <article className="feature-card"><div className="feature-icon"><Wifi /></div><h3>Connect by agreement</h3><p>Send or accept a request, then coordinate hotspot access directly and safely.</p></article>
        </div>
      </section>
      <footer className="footer"><b>CONNECTOVA</b><span>Share Connectivity. Build Community. Make Every Data Useful.</span></footer>
    </main>
  );
}
