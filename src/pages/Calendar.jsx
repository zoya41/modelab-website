import { useState } from "react";

function Calendar() {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const [deadlines, setDeadlines] = useState(() => JSON.parse(localStorage.getItem("deadlines") || "{}"));

  const addDeadline = (day) => {
    new Notification("Deadline Saved", { body: name + " on " + day });
    if (!name) return;
    const updated = { ...deadlines, [day]: name };
    setDeadlines(updated);
    localStorage.setItem("deadlines", JSON.stringify(updated));
    if (Notification.permission === "granted") {
      new Notification("Deadline save ho gayi", { body: name + " - " + day + " tareekh" });
    }
  };

  return (
    <div>
      <h1>Calendar</h1>
      <p>Click a date to add your deadline.</p>
      <button onClick={() => Notification.requestPermission()}>Turn On Notifications</button>
      <h2>{today.toLocaleString("en", { month: "long" })} {year}</h2>
      <div className="calendar-grid">
        {Array.from({ length: firstDay }).map((_, i) => <div key={"e" + i}></div>)}
        {Array.from({ length: totalDays }, (_, i) => i + 1).map((day) => (
          <div key={day} className={deadlines[day] ? "calendar-day has-deadline" : "calendar-day"} onClick={() => addDeadline(day)}>
            <strong>{day}</strong>
            {deadlines[day] && <small>{deadlines[day]}</small>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Calendar; 