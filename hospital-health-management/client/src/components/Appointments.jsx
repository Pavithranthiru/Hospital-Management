import React, { useEffect, useState } from "react";
import {
  getAppointments,
  createAppointment,
  deleteAppointment,
  getPatients,
  getDoctors,
} from "../api";
import "./Appointments.css";

export default function Appointments() {
  const [items, setItems] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    patient: "",
    doctor: "",
    date: "",
    reason: "",
  });

  // Predefined reasons
  const reasons = [
    "General Checkup",
    "Follow-up",
    "Emergency",
    "Prescription Renewal",
    "Lab Test",
    "Consultation",
  ];

  // Load data
  const load = async () => {
    try {
      const appointments = await getAppointments();
      const patientsList = await getPatients();
      const doctorsList = await getDoctors();

      setItems(appointments);
      setPatients(patientsList);
      setDoctors(doctorsList);
    } catch (err) {
      console.error("❌ Failed to load data:", err);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Submit new appointment
  const submit = async (e) => {
    e.preventDefault();

    if (!form.patient || !form.doctor || !form.date || !form.reason) {
      alert("⚠️ Please fill all fields!");
      return;
    }

    try {
      await createAppointment({
        patient: form.patient,
        doctor: form.doctor,
        date: new Date(form.date).toISOString(), // ✅ Ensure proper format
        reason: form.reason,
      });

      setForm({ patient: "", doctor: "", date: "", reason: "" });
      await load();
    } catch (err) {
      console.error("❌ Failed to create appointment:", err);
      alert("Failed to create appointment. Check console for details.");
    }
  };

  // Delete appointment
  const remove = async (id) => {
    if (!window.confirm("Are you sure you want to delete this appointment?"))
      return;

    try {
      await deleteAppointment(id);
      await load();
    } catch (err) {
      console.error("❌ Failed to delete appointment:", err);
      alert("Failed to delete appointment.");
    }
  };

  return (
    <div className="appointments-container">
      <h3>Appointments</h3>

      {/* Appointment Form */}
      <form onSubmit={submit} className="appointments-form">
        <select
          value={form.patient}
          onChange={(e) => setForm({ ...form, patient: e.target.value })}
        >
          <option value="">Select patient</option>
          {patients.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>

        <select
          value={form.doctor}
          onChange={(e) => setForm({ ...form, doctor: e.target.value })}
        >
          <option value="">Select doctor</option>
          {doctors.map((d) => (
            <option key={d._id} value={d._id}>
              {d.name}
            </option>
          ))}
        </select>

        <input
          type="datetime-local"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <select
          value={form.reason}
          onChange={(e) => setForm({ ...form, reason: e.target.value })}
        >
          <option value="">Select Reason</option>
          {reasons.map((r, i) => (
            <option key={i} value={r}>
              {r}
            </option>
          ))}
        </select>

        <button type="submit" className="btn-schedule">
          Schedule
        </button>
      </form>

      {/* Appointment List */}
      <ul className="appointments-list">
        {items.map((a) => (
          <li key={a._id} className="appointment-item">
            <div>
              <strong>{a.patient?.name || "Unknown Patient"}</strong> with{" "}
              <strong>{a.doctor?.name || "Unknown Doctor"}</strong>
            </div>
            <div>{a.date ? new Date(a.date).toLocaleString() : "No Date"}</div>
            <div>Reason: {a.reason}</div>
            <div>
              Status:{" "}
              <span className={`status ${a.status?.toLowerCase() || "pending"}`}>
                {a.status || "Pending"}
              </span>
            </div>
            <button onClick={() => remove(a._id)} className="btn-delete">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
