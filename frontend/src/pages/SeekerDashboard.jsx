import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Search, CheckCircle2 } from "lucide-react";

export default function SeekerDashboard() {
  const [purpose, setPurpose] = useState("Academic");
  const [data, setData] = useState("");
  const [duration, setDuration] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!data || Number(data) <= 0 || !duration.trim()) {
      setMessage("Enter the required data amount and expected duration.");
      return;
    }
    setMessage(`Demo request prepared: ${data} MB for ${purpose.toLowerCase()} use, for ${duration}. Nearby provider matching will be added later.`);
  }

  return (
    <main className="page-shell narrow-shell">
      <Link to="/dashboard" className="back-link"><ArrowLeft size={16} /> Back to role selection</Link>
      <div className="page-intro left-intro">
        <span className="eyebrow">SEEKER MODE</span>
        <h1>Find temporary internet access</h1>
        <p className="muted">Tell us what you need. Connectova will help you coordinate with a willing nearby provider in a future connected version.</p>
      </div>
      <form className="panel form-stack" onSubmit={handleSubmit}>
        <label className="field">
          <span>Reason for needing data</span>
          <select value={purpose} onChange={e => setPurpose(e.target.value)}>
            <option>Academic</option>
            <option>Working</option>
            <option>Urgent communication</option>
          </select>
        </label>
        <label className="field">
          <span>Required data (MB)</span>
          <input type="number" min="1" placeholder="Example: 800" value={data} onChange={e => setData(e.target.value)} />
        </label>
        <label className="field">
          <span>Expected duration</span>
          <input type="text" placeholder="Example: 30 minutes" value={duration} onChange={e => setDuration(e.target.value)} />
        </label>
        <div className="info-box"><Search size={18} /><span>Planned discovery range: up to 500 metres. Exact location sharing and matching are not connected in this frontend demo.</span></div>
        {message && <p className="form-message" role="status"><CheckCircle2 size={17} /> {message}</p>}
        <button className="button button-primary full-width" type="submit">Prepare Data Request</button>
      </form>
    </main>
  );
}
