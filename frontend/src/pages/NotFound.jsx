import { Link } from "react-router-dom";
export default function NotFound() {
  return <main className="page-shell"><h1>Page not found</h1><Link to="/" className="button button-primary">Return Home</Link></main>;
}
