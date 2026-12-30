const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api").replace(/\/+$/, "");
const API_URL = `${API_BASE_URL}/students`;

async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers: { ...(options.body ? { "Content-Type": "application/json" } : {}), ...options.headers },
    });
  } catch {
    throw new Error("Cannot reach the API. Check that the backend is running and the API URL is correct.");
  }
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.message || `Request failed (${response.status}).`);
  return result;
}

export async function getStudents() {
  const result = await request(API_URL);
  return result.data || [];
}
export async function getStudentById(id) {
  const result = await request(`${API_URL}/${encodeURIComponent(id)}`);
  return result.data;
}
export async function createStudent(student) {
  const result = await request(API_URL, { method: "POST", body: JSON.stringify(student) });
  return result.data;
}
export async function updateStudent(id, student) {
  const result = await request(`${API_URL}/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(student) });
  return result.data;
}
export async function deleteStudent(id) {
  return request(`${API_URL}/${encodeURIComponent(id)}`, { method: "DELETE" });
}
