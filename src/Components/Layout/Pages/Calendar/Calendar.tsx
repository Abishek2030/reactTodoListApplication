import { useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
// import '@fullcalendar/daygrid/main.css';
import "./Calc.css";

function Calc() {
  const [events, setEvents] = useState([
    { id: "1", title: "Meeting", date: "2025-07-25" },
    { id: "2", title: "Code Review", date: "2025-07-27" },
  ]);

  const handleDateClick = (info: any) => {
    const title = prompt("Enter event title:");
    if (title) {
      const newEvent = {
        id: String(events.length + 1),
        title,
        date: info.dateStr,
      };
      setEvents([...events, newEvent]);
    }
  };

  const handleEventClick = (info: any) => {
    const confirmDelete = window.confirm(`Delete event '${info.event.title}'?`);
    if (confirmDelete) {
      setEvents(events.filter((event) => event.id !== info.event.id));
    }
  };

  return (
    <FullCalendar
      plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      events={events}
      dateClick={handleDateClick}
      eventClick={handleEventClick}
      headerToolbar={{
        start: "today,prev,next",
        center: "title",
        end: "dayGridMonth,timeGridWeek,timeGridDay",
      }}
      height={"90vh"}
    />
  );
}

export default Calc;
