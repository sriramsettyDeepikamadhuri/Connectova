import { useState } from "react";
import PageTitle from "../components/PageTitle";

export default function Settings() {
  const [prefs, setPrefs] = useState({ requests: true, availability: true, private: true });
  const toggle = key => setPrefs({ ...prefs, [key]: !prefs[key] });
  return <div className="content-page narrow-page"><PageTitle eyebrow="PREFERENCES" title="Settings" description="Choose which demo preferences are enabled on this device." />
    <section className="panel settings-list">
      <Setting title="Request notifications" description="Show a preference for alerts when someone responds to your request." checked={prefs.requests} onChange={() => toggle("requests")} />
      <Setting title="Provider availability alerts" description="Show a preference for nearby provider availability updates." checked={prefs.availability} onChange={() => toggle("availability")} />
      <Setting title="Private profile" description="Prefer not to show profile details publicly." checked={prefs.private} onChange={() => toggle("private")} />
      <p className="small-note">These switches are frontend-only and reset when the page is refreshed. Notification delivery and privacy enforcement require backend integration.</p>
    </section>
  </div>;
}
function Setting({ title, description, checked, onChange }) {
  return <div className="setting-row"><div><strong>{title}</strong><p>{description}</p></div><label className="switch"><input type="checkbox" checked={checked} onChange={onChange} /><span /></label></div>;
}
