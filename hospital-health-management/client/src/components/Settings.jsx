import React, { useState, useEffect } from "react";
import "./Settings.css";

export default function Settings() {
  const [profile, setProfile] = useState({
    name: "Admin",
    email: "admin@example.com",
    phone: "+91 1234567890",
  });

  const [account, setAccount] = useState({
    username: "admin",
    password: "",
    confirmPassword: "",
  });

  const [preferences, setPreferences] = useState({
    darkMode: false,
    notifyAppointments: true,
    notifyUpdates: true,
  });

  // Dark mode toggle effect
  useEffect(() => {
    if (preferences.darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [preferences.darkMode]);

  const handleProfileChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleAccountChange = (e) => {
    setAccount({ ...account, [e.target.name]: e.target.value });
  };

  const handlePreferencesChange = (e) => {
    setPreferences({ ...preferences, [e.target.name]: e.target.checked });
  };

  const saveSettings = () => {
    console.log("Profile:", profile);
    console.log("Account:", account);
    console.log("Preferences:", preferences);
    alert("Settings saved successfully!");
  };

  // ✅ Backup DB
  const backupDB = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/settings/backup", {
        method: "POST",
      });
      const data = await res.json();
      alert(data.message);
    } catch (err) {
      alert("Backup failed!");
    }
  };

  // ✅ Reset DB
  const resetDB = async () => {
    if (!window.confirm("⚠️ Are you sure you want to reset the database? This action cannot be undone.")) return;
    try {
      const res = await fetch("http://localhost:5000/api/settings/reset", {
        method: "POST",
      });
      const data = await res.json();
      alert(data.message);
    } catch (err) {
      alert("Reset failed!");
    }
  };

  return (
    <div className="settings-container">
      <h2>Settings</h2>

      {/* Profile Section */}
      <div className="settings-section">
        <h3>Profile Info</h3>
        <label>Name</label>
        <input type="text" name="name" value={profile.name} onChange={handleProfileChange} />

        <label>Email</label>
        <input type="email" name="email" value={profile.email} onChange={handleProfileChange} />

        <label>Phone</label>
        <input type="tel" name="phone" value={profile.phone} onChange={handleProfileChange} />
      </div>

      {/* Admin Account Section */}
      <div className="settings-section">
        <h3>Admin Account</h3>
        <label>Username</label>
        <input type="text" name="username" value={account.username} onChange={handleAccountChange} />

        <label>New Password</label>
        <input type="password" name="password" value={account.password} onChange={handleAccountChange} />

        <label>Confirm Password</label>
        <input type="password" name="confirmPassword" value={account.confirmPassword} onChange={handleAccountChange} />
      </div>

      {/* Preferences Section */}
      <div className="settings-section">
        <h3>Preferences</h3>
        <label>
          <input type="checkbox" name="darkMode" checked={preferences.darkMode} onChange={handlePreferencesChange} />
          Dark Mode
        </label>
        <label>
          <input type="checkbox" name="notifyAppointments" checked={preferences.notifyAppointments} onChange={handlePreferencesChange} />
          Notify for new appointments
        </label>
        <label>
          <input type="checkbox" name="notifyUpdates" checked={preferences.notifyUpdates} onChange={handlePreferencesChange} />
          Notify for system updates
        </label>
      </div>

      {/* System Settings */}
      <div className="settings-section">
        <h3>System Settings</h3>
        <button className="btn-action" onClick={backupDB}>📦 Backup Database</button>
        <button className="btn-danger" onClick={resetDB}>⚠ Reset Database</button>
      </div>

      {/* Save Button */}
      <button className="btn-save" onClick={saveSettings}>Save All Settings</button>
    </div>
  );
}
