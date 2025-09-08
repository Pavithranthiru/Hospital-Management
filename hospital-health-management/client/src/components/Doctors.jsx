import React, { useEffect, useState } from "react";
import { getDoctors, createDoctor, deleteDoctor } from "../api";

export default function Doctors() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({
    sno: "",
    name: "",
    specialization: "",
    phone: "",
    email: "",
    age: "",
    dob: "",
    doj: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);

  const load = async () => setItems(await getDoctors());

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await createDoctor(form);
      setMessage("Doctor added successfully!");
      setError(false);
      setForm({ sno: "", name: "", specialization: "", phone: "", email: "", age: "", dob: "", doj: "" });
      await load();
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage("Failed to add doctor!");
      setError(true);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const remove = async (id) => {
    try {
      await deleteDoctor(id);
      setMessage("Doctor deleted successfully!");
      setError(false);
      await load();
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      setMessage("Failed to delete doctor!");
      setError(true);
      setTimeout(() => setMessage(""), 3000);
    }
  };

  const specializations = [
    "Dermatology",
    "Radiology",
    "General Medicine",
    "Pediatrics",
    "Obstetrics and Gynecology (OB/GYN)",
    "Orthopedics",
    "Internal Medicine",
    "General Surgery",
    "Anesthesiology"
  ];

  // ----------------- STYLES -----------------
  const containerStyle = {
    maxWidth: "1200px",
    margin: "30px auto",
    padding: "30px",
    backgroundColor: "#fdfdfd",
    borderRadius: "15px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  };

  const formStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "15px",
    marginBottom: "30px",
    alignItems: "center"
  };

  const inputContainerStyle = {
    display: "flex",
    flexDirection: "column"
  };

  const inputStyle = {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
    transition: "all 0.3s ease",
    outline: "none"
  };

  const buttonStyle = {
    padding: "10px 15px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "all 0.3s ease"
  };

  const listItemStyle = {
    padding: "20px",
    marginBottom: "15px",
    borderRadius: "12px",
    backgroundColor: "#fff",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    transition: "transform 0.2s, box-shadow 0.2s"
  };

  const listItemHoverStyle = {
    transform: "translateY(-3px)",
    boxShadow: "0 6px 18px rgba(0,0,0,0.1)"
  };

  const deleteButtonStyle = {
    padding: "8px 12px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "background-color 0.3s"
  };

  const deleteButtonHoverStyle = {
    backgroundColor: "#e53935"
  };

  const messageBoxStyle = {
    padding: "15px",
    marginBottom: "25px",
    borderRadius: "8px",
    fontSize: "16px",
    textAlign: "center",
    fontWeight: "bold",
    color: error ? "#721c24" : "#155724",
    backgroundColor: error ? "#f8d7da" : "#d4edda",
    border: error ? "1px solid #f5c6cb" : "1px solid #c3e6cb",
    transition: "all 0.3s"
  };

  return (
    <div style={containerStyle}>
      <h3 style={{ marginBottom: "25px", textAlign: "center", fontSize: "28px", color: "#333" }}>Doctors Management</h3>

      {message && <div style={messageBoxStyle}>{message}</div>}

      <form onSubmit={submit} style={formStyle}>
        <div style={inputContainerStyle}>
          <label>S.No</label>
          <input
            style={inputStyle}
            value={form.sno}
            onChange={(e) => setForm({ ...form, sno: e.target.value })}
            required
          />
        </div>

        <div style={inputContainerStyle}>
          <label>Name</label>
          <input
            style={inputStyle}
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
        </div>

        <div style={inputContainerStyle}>
          <label>Specialization</label>
          <select
            style={inputStyle}
            value={form.specialization}
            onChange={(e) => setForm({ ...form, specialization: e.target.value })}
            required
          >
            <option value="">Select Specialization</option>
            {specializations.map((spec, idx) => (
              <option key={idx} value={spec}>{spec}</option>
            ))}
          </select>
        </div>

        <div style={inputContainerStyle}>
          <label>Phone</label>
          <input
            style={inputStyle}
            type="tel"
            value={form.phone}
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit phone number"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
          />
        </div>

        <div style={inputContainerStyle}>
          <label>Email</label>
          <input
            style={inputStyle}
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
        </div>

        <div style={inputContainerStyle}>
          <label>Age</label>
          <input
            style={inputStyle}
            type="number"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
            required
          />
        </div>

        <div style={inputContainerStyle}>
          <label>Date of Birth</label>
          <input
            style={inputStyle}
            type="date"
            value={form.dob}
            onChange={(e) => setForm({ ...form, dob: e.target.value })}
            required
          />
        </div>

        <div style={inputContainerStyle}>
          <label>Date of Joining</label>
          <input
            style={inputStyle}
            type="date"
            value={form.doj}
            onChange={(e) => setForm({ ...form, doj: e.target.value })}
            required
          />
        </div>

        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#45a049";
            e.currentTarget.style.transform = "scale(1.1)";
            e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = buttonStyle.backgroundColor;
            e.currentTarget.style.transform = "scale(1)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          Add Doctor
        </button>
      </form>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((d) => (
          <li
            key={d._id}
            style={listItemStyle}
            onMouseEnter={(e) => Object.assign(e.currentTarget.style, listItemHoverStyle)}
            onMouseLeave={(e) => Object.assign(e.currentTarget.style, listItemStyle)}
          >
            <span style={{ color: "#333" }}>
              <strong>{d.sno}. {d.name}</strong> — {d.specialization} — {d.phone} — {d.email} — Age: {d.age} — DOB: {d.dob} — DOJ: {d.doj}
            </span>
            <button
              style={deleteButtonStyle}
              onMouseEnter={(e) => Object.assign(e.currentTarget.style, deleteButtonHoverStyle)}
              onMouseLeave={(e) => Object.assign(e.currentTarget.style, deleteButtonStyle)}
              onClick={() => remove(d._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
