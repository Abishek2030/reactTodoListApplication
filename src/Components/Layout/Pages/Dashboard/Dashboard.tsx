import "./Dashboard.css";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Completed", value: 12 },
  { name: "Pending", value: 5 },
  { name: "In Progress", value: 3 },
];

const COLORS = ["#22c55e", "#f59e0b", "#3b82f6"];

function Dashboard() {
  return (
    <div className="dashboard">
      <header className="topbar">
        <h1>To-Do Dashboard</h1>
        <div className="user-info">👤 User</div>
      </header>

      <div className="stats-grid">
        <div className="stat-card green">
          <h3>Completed</h3>
          <p>12</p>
        </div>
        <div className="stat-card yellow">
          <h3>Pending</h3>
          <p>5</p>
        </div>
        <div className="stat-card blue">
          <h3>In Progress</h3>
          <p>3</p>
        </div>
      </div>

      <div className="content-grid">
        <div className="chart-card">
          <h2>Task Completion</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="recent-card">
          <h2>Recent Tasks</h2>
          <ul>
            <li>🟢 Finish React assignment</li>
            <li>🟡 Prepare meeting notes</li>
            <li>🔵 Start API integration</li>
            <li>🟢 Update project docs</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
