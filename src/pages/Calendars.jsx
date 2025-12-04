import React from "react";
import "../style.css";
const Calendars = () => {
  return (
    <section className="calendar-section">
      <div className="block">
        <h2>📅 Upcoming Events</h2>
        <ul>
          <li>📅 10 Nov - UI Meeting</li>
          <li>📅 15 Nov - Release Plan Review</li>
          <li>📅 20 Nov - Sprint Retrospective</li>
        </ul>
      </div>
    </section>
  );
};

export default Calendars;
