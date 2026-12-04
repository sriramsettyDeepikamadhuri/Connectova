import { Link, NavLink } from "react-router-dom";
import { Wifi, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="navbar">
      <Link to="/" className="brand" onClick={close}>
        <span className="brand-icon"><Wifi size={20} /></span>
        <span>Connect<span className="gradient-text">ova</span></span>
      </Link>
      <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav-links open" : "nav-links"}>
        <NavLink to="/" onClick={close}>Home</NavLink>
        <NavLink to="/dashboard" onClick={close}>Dashboard</NavLink>
        <NavLink to="/profile" onClick={close}>Profile</NavLink>
        <NavLink to="/settings" onClick={close}>Settings</NavLink>
        <Link to="/login" className="nav-login" onClick={close}>Log in</Link>
        <Link to="/register" className="button button-small" onClick={close}>Get started</Link>
      </nav>
    </header>
  );
}
