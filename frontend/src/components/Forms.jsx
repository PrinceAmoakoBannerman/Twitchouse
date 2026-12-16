import { useState } from "react";
import { Link } from "react-router-dom";
import { postJSON, useApi } from "../api.js";
import Icon from "./Icon.jsx";
import { CONTACT } from "../content.js";

const INTERESTS = ["Activations", "Events", "Content", "Ambassador"];

function Field({ label, error, children, wide }) {
  return (
    <label className={wide ? "field field-wide" : "field"}>
      <span>{label}</span>
      {children}
      {error && <span className="field-error">{Array.isArray(error) ? error[0] : error}</span>}
    </label>
  );
}

// Hidden from people; bots often fill it in, and the server then rejects the form.
function Honeypot({ value, onChange }) {
  return (
    <div className="hp" aria-hidden="true">
      <label>Website<input tabIndex={-1} autoComplete="off" value={value} onChange={onChange} /></label>
    </div>
  );
}

function useForm(initial) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const set = (key) => (e) => {
    const v = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setValues((old) => ({ ...old, [key]: v }));
  };
  return { values, setValues, errors, setErrors, status, setStatus, set };
}

async function submit(form, path, payload) {
  form.setStatus("sending");
  form.setErrors({});
  try {
    await postJSON(path, payload);
    form.setStatus("done");
  } catch (err) {
    const fields = err.fields && typeof err.fields === "object" ? err.fields : {};
    form.setErrors(fields);
    if (err.status === 429) form.setStatus("throttled");
    else form.setStatus(Object.keys(fields).length ? "error" : "offline");
  }
}

function Feedback({ status, done }) {
  if (status === "error") return <p className="form-msg form-msg-error" role="alert">Please check the highlighted fields, or try again in a moment.</p>;
  if (status === "offline") return <p className="form-msg form-msg-error" role="alert">We couldn't send your form right now. Please try again later or email us at <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>;
  if (status === "throttled") return <p className="form-msg form-msg-error" role="alert">Too many attempts. Please try again later or email us.</p>;
  if (status === "done") return <div className="form-done" role="status"><Icon name="check" size={28} /><p>{done}</p></div>;
  return null;
}

export function StudentSignupForm() {
  const { data: institutions } = useApi("institutions/", []);
  const form = useForm({
    full_name: "", email: "", phone: "", institution: "", institution_other: "",
    programme: "", interests: [], social_handle: "", consent: false, website: "",
  });
  const { values, set, errors, status } = form;
  const other = values.institution === "other" || institutions.length === 0;

  const toggleInterest = (name) => form.setValues((v) => ({
    ...v, interests: v.interests.includes(name) ? v.interests.filter((i) => i !== name) : [...v.interests, name],
  }));

  const onSubmit = (e) => {
    e.preventDefault();
    const payload = { ...values, institution: other ? null : Number(values.institution) || null };
    if (!other) payload.institution_other = "";
    submit(form, "student-signups/", payload);
  };

  if (status === "done") {
    return <Feedback status="done" done="Thanks! Your sign-up has been received. The Twitchouse team will be in touch." />;
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <Field label="Full name" error={errors.full_name}>
        <input required value={values.full_name} onChange={set("full_name")} autoComplete="name" />
      </Field>
      <Field label="Email address" error={errors.email}>
        <input type="email" required value={values.email} onChange={set("email")} autoComplete="email" />
      </Field>
      <Field label="Phone (WhatsApp)" error={errors.phone}>
        <input type="tel" required value={values.phone} onChange={set("phone")} placeholder="+233 ..." autoComplete="tel" />
      </Field>
      {institutions.length > 0 && (
        <Field label="Institution" error={errors.institution}>
          <select value={values.institution} onChange={set("institution")} required>
            <option value="">Select your institution</option>
            {institutions.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
            <option value="other">Other (type it below)</option>
          </select>
        </Field>
      )}
      {other && (
        <Field label={institutions.length ? "Your institution" : "Institution"} error={!institutions.length && errors.institution}>
          <input value={values.institution_other} onChange={set("institution_other")} required />
        </Field>
      )}
      <Field label="Programme & level" error={errors.programme}>
        <input value={values.programme} onChange={set("programme")} placeholder="e.g. BSc Marketing, Level 200" />
      </Field>
      <fieldset className="field field-wide chips">
        <legend>Interests</legend>
        {INTERESTS.map((name) => (
          <label key={name} className={values.interests.includes(name) ? "chip chip-on" : "chip"}>
            <input type="checkbox" checked={values.interests.includes(name)} onChange={() => toggleInterest(name)} />
            {name}
          </label>
        ))}
      </fieldset>
      <Field label="Social handle (optional)" error={errors.social_handle}>
        <input value={values.social_handle} onChange={set("social_handle")} placeholder="@yourhandle" />
      </Field>
      <Honeypot value={values.website} onChange={set("website")} />
      <label className="consent field-wide">
        <input type="checkbox" checked={values.consent} onChange={set("consent")} />
        <span>I agree to be contacted by Twitchouse Africa and to the <Link to="/privacy">privacy notice</Link>.</span>
      </label>
      {errors.consent && <span className="field-error field-wide">{errors.consent[0]}</span>}
      <div className="field-wide">
        <button className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Join the network"}
        </button>
      </div>
      <div className="field-wide"><Feedback status={status} /></div>
    </form>
  );
}

export function EnquiryForm() {
  const form = useForm({ name: "", company: "", email: "", phone: "", country: "", message: "", consent: false, website: "" });
  const { values, set, errors, status } = form;
  const onSubmit = (e) => { e.preventDefault(); submit(form, "enquiries/", values); };

  if (status === "done") {
    return <Feedback status="done" done="Thank you! Your request has been received. We'll get back to you shortly." />;
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <Field label="Your name" error={errors.name}><input required value={values.name} onChange={set("name")} autoComplete="name" /></Field>
      <Field label="Company" error={errors.company}><input value={values.company} onChange={set("company")} autoComplete="organization" /></Field>
      <Field label="Email" error={errors.email}><input type="email" required value={values.email} onChange={set("email")} autoComplete="email" /></Field>
      <Field label="Phone" error={errors.phone}><input type="tel" value={values.phone} onChange={set("phone")} autoComplete="tel" /></Field>
      <Field label="Country of the campaign" error={errors.country} wide><input value={values.country} onChange={set("country")} placeholder="e.g. Ghana" /></Field>
      <Field label="What are you planning?" error={errors.message} wide>
        <textarea rows="5" required value={values.message} onChange={set("message")} placeholder="Audience, timing, budget range" />
      </Field>
      <Honeypot value={values.website} onChange={set("website")} />
      <label className="consent field-wide">
        <input type="checkbox" checked={values.consent} onChange={set("consent")} />
        <span>I agree to be contacted about this request and to the <Link to="/privacy">privacy notice</Link>.</span>
      </label>
      {errors.consent && <span className="field-error field-wide">{errors.consent[0]}</span>}
      <div className="field-wide">
        <button className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Request a proposal"}
        </button>
      </div>
      <div className="field-wide"><Feedback status={status} /></div>
    </form>
  );
}
