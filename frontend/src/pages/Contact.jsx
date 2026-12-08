import { useState } from "react";
import { Send, CheckCircle2, Info } from "lucide-react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value });
    setErrors({ ...errors, [k]: "" });
  };

  function submit(e) {
    e.preventDefault();
    const errs = {};
    if (form.name.trim().length < 2) errs.name = "Please enter your name.";
    if (!EMAIL_RE.test(form.email.trim())) errs.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10) errs.message = "Please write at least 10 characters.";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    // No email service is configured, so nothing is sent anywhere.
    setDone(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div className="container page narrow">
      <h1>Contact / Feedback</h1>
      <p className="muted lead">Tell us what you think about TruthLens AI.</p>

      <div className="notice notice-demo">
        <Info size={20} />
        <div>
          <strong>Demo form.</strong> No email service is connected, so your message is validated but
          not sent or stored anywhere.
        </div>
      </div>

      {done && (
        <div className="notice notice-live" role="status">
          <CheckCircle2 size={20} />
          <div>Form checked successfully. Remember: in this demo version nothing was actually sent.</div>
        </div>
      )}

      <form className="card form" onSubmit={submit} noValidate>
        <label htmlFor="name">Name</label>
        <input id="name" className="input" value={form.name} onChange={set("name")} autoComplete="name" />
        {errors.name && <p className="error">{errors.name}</p>}

        <label htmlFor="email">Email</label>
        <input id="email" type="email" className="input" value={form.email} onChange={set("email")} autoComplete="email" />
        {errors.email && <p className="error">{errors.email}</p>}

        <label htmlFor="message">Feedback Message</label>
        <textarea id="message" className="textarea" rows={5} value={form.message} onChange={set("message")} />
        {errors.message && <p className="error">{errors.message}</p>}

        <button type="submit" className="btn btn-primary"><Send size={16} /> Submit</button>
      </form>
    </div>
  );
}
