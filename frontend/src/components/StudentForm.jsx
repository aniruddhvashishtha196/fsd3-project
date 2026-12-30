import { useState } from "react";

const inputClass = "mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

export default function StudentForm({ initialData, onSubmit }) {
  const [form, setForm] = useState({
    name: initialData?.name || "",
    email: initialData?.email || "",
    rollNumber: initialData?.rollNumber || "",
    branch: initialData?.branch || "CSE",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function change(event) {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setSaving(true);
    try {
      await onSubmit({ ...form, name: form.name.trim(), email: form.email.trim(), rollNumber: form.rollNumber.trim() });
    } catch (err) {
      setError(err.message || "Could not save student.");
    } finally {
      setSaving(false);
    }
  }

  return <form onSubmit={submit} className="space-y-5">
    {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    <div><label htmlFor="name" className="font-medium text-slate-700">Student Name</label><input id="name" className={inputClass} name="name" value={form.name} onChange={change} placeholder="Enter student name" minLength="2" maxLength="80" required /></div>
    <div><label htmlFor="email" className="font-medium text-slate-700">Email Address</label><input id="email" className={inputClass} type="email" name="email" value={form.email} onChange={change} placeholder="Enter email" required /></div>
    <div><label htmlFor="rollNumber" className="font-medium text-slate-700">Roll Number</label><input id="rollNumber" className={inputClass} name="rollNumber" value={form.rollNumber} onChange={change} placeholder="Enter roll number" required /></div>
    <div><label htmlFor="branch" className="font-medium text-slate-700">Branch</label><select id="branch" className={inputClass} name="branch" value={form.branch} onChange={change}><option>CSE</option><option>IT</option><option>ECE</option><option>ME</option><option>Other</option></select></div>
    <button disabled={saving} className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60">{saving ? "Saving..." : initialData ? "Update Student" : "Add Student"}</button>
  </form>;
}
