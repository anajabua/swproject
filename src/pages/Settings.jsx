import React, { useState } from "react";
import "../style.css";

const Settings = () => {
  const [username, setUsername] = useState("Demo Account");
  const [city, setCity] = useState("Demo CITY");
  const [notifications, setNotifications] = useState(true);

  const handleSave = () => {
    alert("Settings saved!");
    // Here you can also save data to backend or localStorage
  };

  return (
    <section className="settings-page">
      <h1>Settings ⚙️</h1>

      <div className="settings-section">
        <h2>Profile</h2>
        <label>
          Username:
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>
        <label>
          City:
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </label>
      </div>

      <div className="settings-section">
        <h2>Preferences</h2>
        <label>
          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
          />
          Enable notifications
        </label>
      </div>

      <button className="save-btn" onClick={handleSave}>
        Save Settings
      </button>
    </section>
  );
};

export default Settings;