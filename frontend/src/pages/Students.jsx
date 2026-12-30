import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, RefreshCw } from "lucide-react";
import StudentTable from "../components/StudentTable.jsx";
import { deleteStudent, getStudents } from "../services/student.service.js";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchStudents() {
    setLoading(true); setError("");
    try { setStudents(await getStudents()); } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { fetchStudents(); }, []);

  async function handleDelete(student) {
    if (!window.confirm(`Delete ${student.name}? This cannot be undone.`)) return;
    try { await deleteStudent(student._id); setStudents(current => current.filter(item => item._id !== student._id)); }
    catch (err) { setError(err.message); }
  }

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return students.filter(s => [s.name, s.email, s.rollNumber, s.branch].some(value => value.toLowerCase().includes(term)));
  }, [students, search]);

  return <div><div className="mb-7 flex flex-wrap items-center justify-between gap-4"><div><h1 className="text-2xl font-bold text-slate-800">Students</h1><p className="mt-1 text-sm text-slate-500">Manage all registered students.</p></div><Link to="/students/add" className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700"><Plus size={18} />Add Student</Link></div>
    <div className="mb-5 flex max-w-xl items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3"><Search size={18} className="shrink-0 text-slate-400" /><input type="search" placeholder="Search by name, email, roll number or branch..." value={search} onChange={e => setSearch(e.target.value)} className="w-full text-sm outline-none" /></div>
    {error && <div role="alert" className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-red-50 p-3 text-sm text-red-700"><span>{error}</span><button onClick={fetchStudents} className="flex items-center gap-2 font-medium"><RefreshCw size={15} />Retry</button></div>}
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">{loading ? <p className="p-8 text-center text-slate-500">Loading students...</p> : <StudentTable students={filtered} onDelete={handleDelete} />}</div>
    <p className="mt-4 text-sm text-slate-500">Showing {filtered.length} of {students.length} students</p>
  </div>;
}
