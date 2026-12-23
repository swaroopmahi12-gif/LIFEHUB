
import { useState } from "react";

function Calendar() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [events, setEvents] = useState(
    () => JSON.parse(localStorage.getItem("lifehub-events") || "[]")
  );

  const addEvent = () => {
    if (!title.trim() || !date) return;

    const updated = [
      ...events,
      { id: Date.now(), title: title.trim(), date }
    ];

    setEvents(updated);
    localStorage.setItem("lifehub-events", JSON.stringify(updated));
    setTitle("");
    setDate("");
  };

  const deleteEvent = (id) => {
    const updated = events.filter(event => event.id !== id);
    setEvents(updated);
    localStorage.setItem("lifehub-events", JSON.stringify(updated));
  };

  const sortedEvents = [...events].sort(
    (a, b) => a.date.localeCompare(b.date)
  );

  return (
    <section id="calendar" className="calendar-section">
      <h2>Calendar & Reminders</h2>
      <p>Plan your important activities.</p>

      <div className="calendar-form">
        <input
          type="text"
          placeholder="Enter event or task"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />

        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
        />

        <button onClick={addEvent}>Add Event</button>
      </div>

      <h3>Upcoming Events</h3>

      {sortedEvents.length === 0 ? (
        <p>No events added yet.</p>
      ) : (
        sortedEvents.map(event => (
          <div className="calendar-event" key={event.id}>
            <div>
              <strong>{event.title}</strong>
              <p>{event.date}</p>
            </div>
            <button onClick={() => deleteEvent(event.id)}>
              Delete
            </button>
          </div>
        ))
      )}
    </section>
  );
}

export default Calendar;
