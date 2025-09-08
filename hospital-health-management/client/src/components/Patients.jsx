import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [form, setForm] = useState({ name: "", age: 0, gender: "Male", phone: "", address: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [editingId, setEditingId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const API_URL = "http://localhost:5000/api/patients";

  // Custom CSS for a clean, professional look
  const styles = `
    :root {
      --primary-color: #4b6cb7;
      --secondary-color: #182848;
      --background-color: #f0f4f8;
      --card-background: #ffffff; 
      --text-color: #333333;
      --border-color: #e0e6ed;
      --shadow-color: rgba(0, 0, 0, 0.1);
      --success-color: #28a745;
      --error-color: #dc3545;
    }

    .app-container {
      min-height: 100vh;
      background: linear-gradient(135deg, var(--background-color) 0%, #dbe3eb 100%);
      padding: 2rem;
      font-family: 'Inter', sans-serif;
      color: var(--text-color);
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      overflow-y: auto;
    }

    .inner-container {
      max-width: 64rem;
      margin-left: auto;
      margin-right: auto;
    }

    .card-container {
      background-color: var(--card-background);
      padding: 2rem;
      border-radius: 1rem;
      box-shadow: 0 10px 25px -5px var(--shadow-color), 0 5px 10px -5px var(--shadow-color);
      margin-bottom: 2rem;
    }

    .main-heading {
      font-size: 2rem;
      font-weight: 700;
      margin-bottom: 2rem;
      text-align: center;
      color: var(--secondary-color);
    }

    .message {
      padding: 0.75rem;
      margin-bottom: 1.5rem;
      border-radius: 0.5rem;
      font-size: 0.9rem;
      text-align: center;
      font-weight: 500;
      border: 1px solid;
    }

    .message.error {
      background-color: #fff3f4;
      color: var(--error-color);
      border-color: var(--error-color);
    }

    .message.success {
      background-color: #f0fff2;
      color: var(--success-color);
      border-color: var(--success-color);
    }

    .form-container {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .input-grid {
      display: grid;
      gap: 1rem;
    }

    @media (min-width: 640px) {
      .input-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    .input-label {
      display: block;
      color: var(--secondary-color);
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }

    .form-input, .form-select {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 1px solid var(--border-color);
      border-radius: 0.5rem;
      transition: all 0.3s ease;
    }

    .form-input:focus, .form-select:focus {
      outline: none;
      border-color: var(--primary-color);
      box-shadow: 0 0 0 3px rgba(75, 108, 183, 0.2);
    }

    .button-group {
      display: flex;
      justify-content: flex-end;
      gap: 1rem;
      margin-top: 0.5rem;
    }

    .submit-button, .cancel-button {
      font-weight: 600;
      padding: 0.75rem 1.5rem;
      border-radius: 0.5rem;
      transition: all 0.3s ease;
      outline: none;
      cursor: pointer;
      border: none;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }

    .submit-button {
      background: linear-gradient(45deg, var(--primary-color) 0%, var(--secondary-color) 100%);
      color: #fff;
    }

    .submit-button:hover {
      background: linear-gradient(45deg, #3a5aa3 0%, #15223e 100%);
      transform: translateY(-2px);
      box-shadow: 0 6px 10px rgba(0, 0, 0, 0.15);
    }

    .cancel-button {
      background-color: #224ea7ff;
      color: #fff;
    }

    .cancel-button:hover {
      background-color: #6b7280;
      transform: translateY(-2px);
      box-shadow: 0 6px 10px rgba(0, 0, 0, 0.15);
    }

    .edit-button, .delete-button {
      transition: all 0.2s ease;
      background: none;
      border: none;
      cursor: pointer;
      font-size: 1rem;
      padding: 0.5rem;
      border-radius: 0.5rem;
    }

    .edit-button {
      color: #5d55b3;
    }

    .edit-button:hover {
      background-color: #eef2ff;
      color: #4339a3;
    }

    .delete-button {
      color: #b91c1c;
    }

    .delete-button:hover {
      background-color: #fef2f2;
      color: #991b1b;
    }

    .loading-text {
      text-align: center;
      color: #969fb1ff;
      font-style: italic;
    }

    .table-container {
      overflow-x: auto;
    }

    .patient-table {
      min-width: 100%;
      border-collapse: separate;
      border-spacing: 0;
      font-size: 0.9rem;
      border-radius: 0.5rem;
      overflow: hidden;
    }

    .table-header {
      background-color: #182848;
    }

    .table-header th {
      padding: 1rem 1.5rem;
      text-align: left;
      font-weight: 600;
      color: #ffffff;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .table-body {
      background-color: var(--card-background);
    }

    .table-row {
      transition: background-color 0.2s ease -in-out;
    }

    .table-row:nth-child(even) {
      background-color: #f5f6f7ff;
    }

    .table-row:hover {
      background-color: #eef2f6;
    }

    .table-cell {
      padding: 1rem 1.5rem;
      white-space: nowrap;
      border-bottom: 1px solid var(--border-color);
    }

    .table-actions {
      display: flex;
      gap: 0.5rem;
    }

    .modal-overlay {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      background-color: rgba(24, 40, 72, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 50;
      animation: fadeIn 0.3s ease-out;
    }

    .modal-content {
      background-color: #faf7f7ff;
      padding: 2rem;
      border-radius: 1rem;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
      max-width: 28rem;
      width: 90%;
      text-align: center;
      animation: popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.27);
    }

    .modal-header {
      margin-bottom: 1.5rem;
    }

    .modal-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--secondary-color);
    }

    .modal-text {
      color: var(--text-color);
      margin-bottom: 2rem;
    }

    .modal-buttons {
      display: flex;
      justify-content: center;
      gap: 1rem;
    }

    .modal-cancel-btn, .modal-delete-btn {
      font-weight: 600;
      padding: 0.75rem 1.5rem;
      border-radius: 0.5rem;
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .modal-cancel-btn {
      background-color: #e0e6ed;
      color: var(--secondary-color);
    }

    .modal-cancel-btn:hover {
      background-color: #c4d0de;
    }

    .modal-delete-btn {
      background-color: var(--error-color);
      color: #fff;
    }

    .modal-delete-btn:hover {
      background-color: #b72b38;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    
    @keyframes popIn {
      from { transform: scale(0.9); opacity: 0; }
      to { transform: scale(1); opacity: 1; }
    }
  `;

  // Fetch patients from the backend
  const fetchPatients = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      setPatients(res.data);
    } catch (err) {
      setMessage({ text: "Failed to fetch patients!", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Handle form submission (add or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.age || !form.phone) {
      setMessage({ text: "Please fill all required fields!", type: "error" });
      return;
    }

    try {
      let res;
      if (editingId) {
        res = await axios.put(`${API_URL}/${editingId}`, form);
      } else {
        res = await axios.post(API_URL, form);
      }

      if (res.status === 200 || res.status === 201) {
        setForm({ name: "", age: 0, gender: "Male", phone: "", address: "" });
        setEditingId(null);
        setMessage({
          text: editingId ? "Patient updated successfully!" : "Patient added successfully!",
          type: "success",
        });
        fetchPatients();
      } else {
        setMessage({ text: "Operation failed!", type: "error" });
      }
    } catch (err) {
      console.error(err);
      setMessage({ text: "Operation failed!", type: "error" });
    }
  };

  // Set form for editing
  const handleEdit = (patient) => {
    setForm({
      name: patient.name,
      age: patient.age,
      gender: patient.gender,
      phone: patient.phone,
      address: patient.address,
    });
    setEditingId(patient._id);
  };

  // Handle deletion
  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`${API_URL}/${id}`);
      if (res.status === 200) {
        setMessage({ text: "Patient deleted successfully!", type: "success" });
        setConfirmDeleteId(null);
        fetchPatients();
      } else {
        setMessage({ text: "Deletion failed!", type: "error" });
      }
    } catch (err) {
      console.error(err);
      setMessage({ text: "Deletion failed!", type: "error" });
    }
  };

  return (
    <div className="app-container">
      <style>{styles}</style>
      <div className="inner-container">
        <div className="card-container">
          <h2 className="main-heading">Patients Management</h2>

          {message.text && (
            <div className={`message ${message.type}`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-container">
            <div className="input-grid">
              <div>
                <label className="input-label">Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter patient name"
                  required
                  className="form-input"
                />
              </div>
              <div>
                <label className="input-label">Age</label>
                <input
                  type="number"
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="Enter age"
                  required
                  className="form-input"
                />
              </div>
              <div>
                <label className="input-label">Gender</label>
                <select
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="input-label">Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  required
                  className="form-input"
                />
              </div>
              <div>
                <label className="input-label">Address</label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Enter address"
                  className="form-input"
                />
              </div>
            </div>
            <div className="button-group">
              <button
                type="submit"
                className="submit-button"
              >
                {editingId ? "Update Patient" : "Add Patient"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setForm({ name: "", age: 0, gender: "Male", phone: "", address: "" });
                    setEditingId(null);
                    setMessage({ text: "", type: "" });
                  }}
                  className="cancel-button"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="card-container">
          {loading ? (
            <p className="loading-text">Loading patients...</p>
          ) : (
            <div className="table-container">
              <table className="patient-table">
                <thead className="table-header">
                  <tr>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Gender</th>
                    <th>Phone</th>
                    <th>Address</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody className="table-body">
                  {patients.length > 0 ? (
                    patients.map((p) => (
                      <tr key={p._id} className="table-row">
                        <td className="table-cell">{p.name}</td>
                        <td className="table-cell">{p.age}</td>
                        <td className="table-cell">{p.gender}</td>
                        <td className="table-cell">{p.phone}</td>
                        <td className="table-cell">{p.address}</td>
                        <td className="table-cell">
                          <div className="table-actions">
                            <button
                              onClick={() => handleEdit(p)}
                              className="edit-button"
                              title="Edit"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(p._id)}
                              className="delete-button"
                              title="Delete"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="table-cell text-center text-gray-500 italic">No patients found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {confirmDeleteId && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">Confirm Deletion</h3>
            </div>
            <p className="modal-text">Are you sure you want to delete this patient? This action cannot be undone.</p>
            <div className="modal-buttons">
              <button
                onClick={() => setConfirmDeleteId(null)}
                className="modal-cancel-btn"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(confirmDeleteId)}
                className="modal-delete-btn"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
