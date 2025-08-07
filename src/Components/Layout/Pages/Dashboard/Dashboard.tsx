import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];
function Dashboard() {
  const [value, onChange] = useState<Value>(new Date());
  return (
    <div>
      <div className="calendar">
        <Calendar onChange={onChange} value={value} />
      </div>
    </div>
  );
}

export default Dashboard;
