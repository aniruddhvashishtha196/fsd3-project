import { NavLink } from "react-router-dom";
import { GraduationCap, LayoutDashboard, Users } from "lucide-react";

const links = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard, end: true },
  { name: "Students", path: "/students", icon: Users },
];

export default function Sidebar() {
  return (
    <aside className="w-full shrink-0 bg-slate-900 text-white md:min-h-screen md:w-64">
      <div className="flex items-center gap-3 border-b border-slate-700 p-6">
        <GraduationCap size={32} className="text-blue-400" />
        <div><h1 className="text-lg font-bold">Student Portal</h1><p className="text-xs text-slate-400">Management System</p></div>
      </div>
      <nav className="flex gap-2 p-3 md:flex-col">
        {links.map(({ name, path, icon: Icon, end }) => (
          <NavLink key={path} to={path} end={end} className={({ isActive }) =>
            `flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${isActive ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-800"}`
          }><Icon size={19} />{name}</NavLink>
        ))}
      </nav>
    </aside>
  );
}
