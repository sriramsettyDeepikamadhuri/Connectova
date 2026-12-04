import { Link } from "react-router-dom";
import { ArrowUpRight, HandHeart, Search, UserRound } from "lucide-react";
import PageTitle from "../components/PageTitle";

export default function Dashboard() {
  return <div className="content-page"><PageTitle eyebrow="YOUR CONNECTOVA SPACE" title="Choose how you want to connect" description="You can be a provider or a seeker depending on what you need today." />
    <div className="role-grid">
      <article className="role-card provider-card"><div className="role-icon"><HandHeart /></div><span className="eyebrow">SHARE CONNECTIVITY</span><h2>Become a Provider</h2><p>Let nearby people know when you have unused data and are willing to share your hotspot.</p><Link to="/provider" className="button">Open provider space <ArrowUpRight size={18} /></Link></article>
      <article className="role-card seeker-card"><div className="role-icon"><Search /></div><span className="eyebrow">FIND A CONNECTION</span><h2>Become a Seeker</h2><p>Tell the community how much data you need and what you need it for.</p><Link to="/seeker" className="button">Find local access <ArrowUpRight size={18} /></Link></article>
    </div>
    <div className="info-banner"><UserRound size={20} /><p><strong>Flexible roles:</strong> The same account can switch between provider and seeker whenever your needs change.</p></div>
  </div>;
}
