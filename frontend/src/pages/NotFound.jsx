import { Link } from "react-router-dom";
export default function NotFound() {
  return <div className="empty-state"><span className="eyebrow">404 · NOT FOUND</span><h1>This connection couldn't be found.</h1><Link to="/" className="button">Return home</Link></div>;
}
