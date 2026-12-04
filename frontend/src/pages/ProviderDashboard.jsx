import { useState } from "react";
import { UploadCloud, Wifi } from "lucide-react";
import PageTitle from "../components/PageTitle";

export default function ProviderDashboard() {
  const [amount, setAmount] = useState("");
  const [duration, setDuration] = useState("30 minutes");
  const [available, setAvailable] = useState(true);
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const submit = e => { e.preventDefault(); setMessage("Provider details captured in this frontend demo. They are not saved to a server yet."); };
  return <div className="content-page narrow-page"><PageTitle eyebrow="PROVIDER MODE" title="Share what you can" description="Offer a voluntary hotspot connection to someone nearby." />
    <form className="panel form" onSubmit={submit}>
      <label>Approximate unused data (MB)<input type="number" min="1" required value={amount} onChange={e => setAmount(e.target.value)} placeholder="e.g. 500" /></label>
      <label>How long can you share?<select value={duration} onChange={e => setDuration(e.target.value)}><option>15 minutes</option><option>30 minutes</option><option>1 hour</option><option>2 hours</option></select></label>
      <label className="check-row"><input type="checkbox" checked={available} onChange={e => setAvailable(e.target.checked)} /> I am currently available to share</label>
      <label className="upload-box"><UploadCloud size={24} /><strong>Optional data-balance screenshot</strong><span>Choose an image from your device (demo only)</span><input type="file" accept="image/*" onChange={e => setFile(e.target.files?.[0] || null)} /></label>
      {file && <p className="muted">Selected: {file.name}</p>}
      <button className="button full-width" disabled={!available}><Wifi size={18} /> Publish availability</button>
      {message && <p className="form-message">{message}</p>}
    </form>
    <p className="small-note">Only share a hotspot if you are comfortable. Avoid uploading screenshots that expose phone numbers, account IDs or other private information.</p>
  </div>;
}
