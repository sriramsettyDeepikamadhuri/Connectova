import { useState } from "react";
import { UserRound, Save } from "lucide-react";
import PageTitle from "../components/PageTitle";

export default function Profile() {
  const [user, setUser] = useState({ name: "", email: "", mobile: "", city: "" });
  const [message, setMessage] = useState("");
  const change = e => setUser({ ...user, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); setMessage("Profile updated in this demo only. Permanent storage will be added with the backend."); };
  return <div className="content-page narrow-page"><PageTitle eyebrow="YOUR ACCOUNT" title="Your profile" description="Manage the basic details shown in your Connectova account." />
    <form className="panel form" onSubmit={submit}>
      <div className="profile-avatar"><UserRound size={34} /></div>
      <label>Full name<input name="name" value={user.name} onChange={change} required placeholder="Your name" /></label>
      <label>Email address<input type="email" name="email" value={user.email} onChange={change} required placeholder="you@example.com" /></label>
      <label>Mobile number<input type="tel" name="mobile" value={user.mobile} onChange={change} placeholder="Mobile number" /></label>
      <label>City / area<input name="city" value={user.city} onChange={change} placeholder="City or general area" /></label>
      <button className="button full-width"><Save size={18} /> Save changes</button>
      {message && <p className="form-message">{message}</p>}
    </form>
  </div>;
}
