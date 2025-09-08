import React, { useEffect, useState } from "react";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Patients from "./Patients.jsx";
import Doctors from "./Doctors.jsx";
import Appointments from "./Appointments.jsx";
import Medicines from "./Medicines.jsx";
import Settings from "./Settings.jsx";
import "./Dashboard.css";

function DashboardHome() {
  const [stats, setStats] = useState({
    patients: 0,
    doctors: 0,
    appointmentsToday: 0,
    medicines: 0,
  });
  const [recentAppointments, setRecentAppointments] = useState([]);

  // ✅ Fetch data function
  const fetchStats = async () => {
    try {
      const [resPatients, resDoctors, resAppointments, resMedicines] = await Promise.all([
        fetch("http://localhost:5000/api/patients"),
        fetch("http://localhost:5000/api/doctors"),
        fetch("http://localhost:5000/api/appointments"),
        fetch("http://localhost:5000/api/medicines")
      ]);

      const [patientsData, doctorsData, appointmentsData, medicinesData] = await Promise.all([
        resPatients.json(),
        resDoctors.json(),
        resAppointments.json(),
        resMedicines.json()
      ]);

      const today = new Date().toISOString().split("T")[0];
      const todayAppointments = appointmentsData.filter(a =>
        new Date(a.date).toISOString().split("T")[0] === today
      );

      setStats({
        patients: patientsData.length,
        doctors: doctorsData.length,
        appointmentsToday: todayAppointments.length,
        medicines: medicinesData.reduce((sum, m) => sum + m.stock, 0)
      });

      // ✅ only latest 5 *non-completed*
      const nonCompleted = appointmentsData.filter(a => a.status !== "Completed");
      setRecentAppointments(nonCompleted.slice(-5).reverse());
    } catch (error) {
      console.error("Error fetching dashboard data", error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  // ✅ Mark appointment as completed (auto-remove from table)
  const completeAppointment = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/appointments/${id}/complete`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" }
      });

      // Remove from UI without refetching everything
      setRecentAppointments(prev => prev.filter(a => a._id !== id));

      // Refresh stats so "appointmentsToday" updates
      fetchStats();
    } catch (error) {
      console.error("Error completing appointment", error);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: 20 }}>👋 Welcome to Hospital Dashboard</h2>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card patient-card">
          🧑‍🤝‍🧑 Patients <span>{stats.patients}</span>
        </div>
        <div className="stat-card doctor-card">
          👨‍⚕️ Doctors <span>{stats.doctors}</span>
        </div>
        <div className="stat-card appointment-card">
          📅 Appointments Today <span>{stats.appointmentsToday}</span>
        </div>
        <div className="stat-card medicine-card">
          💊 Medicines in Stock <span>{stats.medicines}</span>
        </div>
      </div>

      {/* Recent Appointments Table */}
      <h3 style={{ margin: "30px 0 10px" }}>Recent Appointments</h3>
      <table className="appointments-table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {recentAppointments.map((a, i) => (
            <tr key={i}>
              <td>{a.patient?.name || "Unknown"}</td>
              <td>{a.doctor?.name || "Unknown"}</td>
              <td>{new Date(a.date).toLocaleString()}</td>
              <td>{a.status}</td>
              <td>
                <button
                  onClick={() => completeAppointment(a._id)}
                  style={{
                    padding: "5px 10px",
                    background: "green",
                    color: "white",
                    border: "none",
                    borderRadius: "4px"
                  }}
                >
                  Complete
                </button>
              </td>
            </tr>
          ))}
          {recentAppointments.length === 0 && (
            <tr>
              <td colSpan="5" style={{ textAlign: "center", color: "gray" }}>
                🎉 No pending appointments
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function Dashboard() {
  const navigate = useNavigate();
  const [authed, setAuthed] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    if (!authed) navigate("/");
  }, [authed, navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setAuthed(false);
  };

  return (
    <div className="dashboard-container">
      <Navbar onLogout={logout} />
      <div className="dashboard-content">
        {/* Sidebar */}
        <aside className="dashboard-sidebar">
          <ul>
            <li><Link to="">🏠 Dashboard</Link></li>
            <li><Link to="patients">🧑‍🤝‍🧑 Patients</Link></li>
            <li><Link to="doctors">👨‍⚕️ Doctors</Link></li>
            <li><Link to="appointments">📅 Appointments</Link></li>
            <li><Link to="medicines">💊 Medicines</Link></li>
            <li><Link to="settings">⚙️ Settings</Link></li>
          </ul>
        </aside>

        {/* Main Content */}
        <main className="dashboard-main">
          <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="patients" element={<Patients />} />
            <Route path="doctors" element={<Doctors />} />
            <Route path="appointments" element={<Appointments />} />
            <Route path="medicines" element={<Medicines />} />
            <Route path="settings" element={<Settings />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
