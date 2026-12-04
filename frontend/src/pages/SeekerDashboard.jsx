import { useState } from "react";
import { MapPin, Search } from "lucide-react";
import PageTitle from "../components/PageTitle";

export default function SeekerDashboard() {
  const [purpose, setPurpose] = useState("Academic");
  const [amount, setAmount] = useState("");
  const [duration, setDuration] = useState("30 minutes");
  const [message, setMessage] = useState("");
  const submit = e => { e.preventDefault(); setMessage("Your request details are ready. Nearby provider matching will be connected in the backend phase."); };
  return <div className="content-page narrow-page"><PageTitle eyebrow="SEEKER MODE" title="Find local access" description="Share only the information needed to help a provider understand your request." />
    <form className="panel form" onSubmit={submit}>
      <label>Why do you need internet?<select value={purpose} onChange={e => setPurpose(e.target.value)}><option>Academic</option><option>Working</option><option>Urgent communication</option><option>Other</option></select></label>
      <label>Data required (MB)<input type="number" min="1" required value={amount} onChange={e => setAmount(e.target.value)} placeholder="e.g. 300" /></label>
      <label>Expected duration<select value={duration} onChange={e => setDuration(e.target.value)}><option>15 minutes</option><option>30 minutes</option><option>1 hour</option><option>2 hours</option></select></label>
      <div className="location-note"><MapPin size={19} /><span>Discovery radius planned: <strong>500 metres</strong>. Location matching will be implemented with the backend phase.</span></div>
      <button className="button full-width"><Search size={18} /> Find nearby providers</button>
      {message && <p className="form-message">{message}</p>}
    </form>
    <p className="small-note">Do not publish your exact home address or private contact details on a public profile.</p>
  </div>;
}
