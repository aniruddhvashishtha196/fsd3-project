import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import StudentForm from "../components/StudentForm.jsx";
import { getStudentById, updateStudent } from "../services/student.service.js";

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getStudentById(id).then(data => { if (active) setStudent(data); })
      .catch(err => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  async function handleSubmit(data) { await updateStudent(id, data); navigate("/students"); }
  if (loading) return <p className="p-8 text-center text-slate-500">Loading student...</p>;
  if (!student) return <div><p role="alert" className="mb-4 text-red-600">{error || "Student not found."}</p><Link to="/students" className="text-blue-600 hover:underline">Back to Students</Link></div>;

  return <div className="mx-auto max-w-2xl"><Link to="/students" className="text-sm text-blue-600 hover:underline">← Back to Students</Link><h1 className="my-5 text-2xl font-bold text-slate-800">Edit Student</h1><div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"><StudentForm initialData={student} onSubmit={handleSubmit} /></div></div>;
}
