import { Link, useNavigate } from "react-router-dom";
import StudentForm from "../components/StudentForm.jsx";
import { createStudent } from "../services/student.service.js";

export default function AddStudent() {
  const navigate = useNavigate();
  async function handleSubmit(data) { await createStudent(data); navigate("/students"); }
  return <div className="mx-auto max-w-2xl"><div className="mb-6"><Link to="/students" className="text-sm text-blue-600 hover:underline">← Back to Students</Link><h1 className="mt-4 text-2xl font-bold text-slate-800">Add New Student</h1><p className="mt-1 text-sm text-slate-500">Enter student information below.</p></div><div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><StudentForm onSubmit={handleSubmit} /></div></div>;
}
