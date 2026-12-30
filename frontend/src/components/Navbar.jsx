import { UserCircle } from "lucide-react";
export default function Navbar() {
  return <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
    <h2 className="font-semibold text-slate-700">Student Management</h2>
    <div className="flex items-center gap-2 text-sm text-slate-600"><UserCircle size={23} /> Administrator</div>
  </header>;
}
