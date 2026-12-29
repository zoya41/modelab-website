
import { useState, useEffect } from "react";

function Settings() {
  const [name, setName] = useState(
    localStorage.getItem("studentName") || "Student"
  );

  const [email, setEmail] = useState(
    localStorage.getItem("studentEmail") || ""
  );

  const [reminders, setReminders] = useState(
    localStorage.getItem("deadlineReminders") !== "false"
  );

  const [studyGoal, setStudyGoal] = useState(
    localStorage.getItem("dailyStudyGoal") || "2"
  );

  const [saved, setSaved] = useState(false);

  function handleSave(e) {
    e.preventDefault();

    localStorage.setItem("studentName", name);
    localStorage.setItem("studentEmail", email);
    localStorage.setItem("deadlineReminders", reminders);
    localStorage.setItem("dailyStudyGoal", studyGoal);

    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="settings-page">

      <div className="page-header">
        <h1>Settings</h1>
        <p>Customize your student workspace.</p>
      </div>

      <form onSubmit={handleSave}>

        <div className="settings-card">
          <h2>Profile Settings</h2>

          <label>Student Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />

          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>

        <div className="settings-card">
          <h2>Notification Preferences</h2>

          <div className="setting-option">
            <div>
              <h3>Deadline Reminders</h3>
              <p>Enable assignment deadline reminders.</p>
            </div>

            <input
              type="checkbox"
              checked={reminders}
              onChange={(e) => setReminders(e.target.checked)}
            />
          </div>
        </div>

        <div className="settings-card">
          <h2>Study Preferences</h2>

          <label>Daily Study Goal</label>

          <select
            value={studyGoal}
            onChange={(e) => setStudyGoal(e.target.value)}
          >
            <option value="1">1 hour per day</option>
            <option value="2">2 hours per day</option>
            <option value="3">3 hours per day</option>
            <option value="4">4 hours per day</option>
            <option value="5">5 hours per day</option>
          </select>
        </div>

        <button type="submit" className="save-settings-button">
          Save Settings
        </button>

        {saved && (
          <p className="save-message">
            Settings saved successfully!
          </p>
        )}

      </form>
    </div>
  );
}

export default Settings;
