const API_BASE = import.meta.env.VITE_API || "http://localhost:5000";

export const apiFetch = async (path, options = {}) => {
  const token = localStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    let msg = "Request failed";
    try {
      msg = await res.text();
    } catch (e) {}
    throw new Error(msg);
  }
  return res.json();
};

// ✅ Fix: Correct login endpoint
export const login = (email, password) =>
  apiFetch("/api/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

// Patients
export const getPatients = () => apiFetch("/api/patients");
export const createPatient = (data) =>
  apiFetch("/api/patients", { method: "POST", body: JSON.stringify(data) });
export const updatePatient = (id, data) =>
  apiFetch(`/api/patients/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deletePatient = (id) =>
  apiFetch(`/api/patients/${id}`, { method: "DELETE" });

// Doctors
export const getDoctors = () => apiFetch("/api/doctors");
export const createDoctor = (data) =>
  apiFetch("/api/doctors", { method: "POST", body: JSON.stringify(data) });
export const deleteDoctor = (id) =>
  apiFetch(`/api/doctors/${id}`, { method: "DELETE" });

// Appointments
export const getAppointments = () => apiFetch("/api/appointments");
export const createAppointment = (data) =>
  apiFetch("/api/appointments", { method: "POST", body: JSON.stringify(data) });
export const updateAppointment = (id, data) =>
  apiFetch(`/api/appointments/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteAppointment = (id) =>
  apiFetch(`/api/appointments/${id}`, { method: "DELETE" });

// Medicines (optional)
export const getMedicines = () => apiFetch("/api/medicines");
export const createMedicine = (data) =>
  apiFetch("/api/medicines", { method: "POST", body: JSON.stringify(data) });
export const updateMedicine = (id, data) =>
  apiFetch(`/api/medicines/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const deleteMedicine = (id) =>
  apiFetch(`/api/medicines/${id}`, { method: "DELETE" });
