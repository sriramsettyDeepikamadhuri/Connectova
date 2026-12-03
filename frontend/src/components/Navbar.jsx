import { Link, NavLink } from "react-router-dom";
import { Wifi } from "lucide-react";

export default function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span className="brand-icon"><Wifi size={21} /></span>
        <span>CONNECTOVA</span>
      </Link>
      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/login">Login</NavLink>
        <Link to="/register" className="nav-cta">Get Started</Link>
      </nav>
    </header>
  );
}
