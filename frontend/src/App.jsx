import { Component, Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./layouts/AppLayout.jsx";

const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const Students = lazy(() => import("./pages/Students.jsx"));
const AddStudent = lazy(() => import("./pages/AddStudent.jsx"));
const EditStudent = lazy(() => import("./pages/EditStudent.jsx"));

class AppErrorBoundary extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    if (this.state.error) return <div className="m-8 rounded-xl bg-red-50 p-6 text-center"><h2 className="font-bold text-red-700">Something went wrong</h2><p className="mt-2 text-sm text-red-600">{this.state.error.message}</p><button onClick={() => this.setState({ error: null })} className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-white">Try Again</button></div>;
    return this.props.children;
  }
}
function Loader() {
  return <div className="flex min-h-64 items-center justify-center"><div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" /></div>;
}
export default function App() {
  return <AppErrorBoundary><Suspense fallback={<Loader />}><Routes>
    <Route element={<AppLayout />}>
      <Route path="/" element={<Dashboard />} />
      <Route path="/students" element={<Students />} />
      <Route path="/students/add" element={<AddStudent />} />
      <Route path="/students/edit/:id" element={<EditStudent />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></Suspense></AppErrorBoundary>;
}
