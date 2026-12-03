import { useState } from "react";
import { Link } from "react-router-dom";
import { UploadCloud, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function ProviderDashboard() {
  const [data, setData] = useState("");
  const [available, setAvailable] = useState(true);
  const [screenshot, setScreenshot] = useState(null);
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!data || Number(data) <= 0) {
      setMessage("Enter a valid amount of available data in MB.");
      return;
    }
    setMessage(`Demo saved: ${data} MB marked ${available ? "available" : "unavailable"}. This is not saved to a server yet.`);
  }

  return (
    <main className="page-shell narrow-shell">
      <Link to="/dashboard" className="back-link"><ArrowLeft size={16} /> Back to role selection</Link>
      <div className="page-intro left-intro">
        <span className="eyebrow">PROVIDER MODE</span>
        <h1>Share your unused data</h1>
        <p className="muted">Set the amount you may be willing to share. You remain in control of every request.</p>
      </div>
      <form className="panel form-stack" onSubmit={handleSubmit}>
        <label className="field">
          <span>Available data (MB)</span>
          <input type="number" min="1" placeholder="Example: 500" value={data} onChange={e => setData(e.target.value)} />
        </label>
        <label className="toggle-row">
          <span><b>Available to help</b><small>Allow seekers to see that you may be available.</small></span>
          <input type="checkbox" checked={available} onChange={e => setAvailable(e.target.checked)} />
        </label>
        <label className="upload-box">
          <UploadCloud size={28} />
          <b>Optional data screenshot</b>
          <span>Choose a screenshot showing your remaining data (image only).</span>
          <input type="file" accept="image/*" onChange={e => setScreenshot(e.target.files?.[0] || null)} />
          {screenshot && <small className="file-name">{screenshot.name}</small>}
        </label>
        <p className="demo-note">A selected screenshot stays in this browser form only. Upload storage, timestamp checks and OCR verification will be added in a later phase. A screenshot alone cannot prove that data is genuine.</p>
        {message && <p className="form-message" role="status"><CheckCircle2 size={17} /> {message}</p>}
        <button className="button button-primary full-width" type="submit">Save Availability</button>
      </form>
    </main>
  );
}
