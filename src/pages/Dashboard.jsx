export default function Dashboard() {
  return (
    <main className="main">
      <header className="topbar">
        <h1><i className="fa-solid fa-gauge"></i> Dashboard</h1>
        <div className="topbar-actions">
          <div className="date-range">
            <input type="date" defaultValue="2025-09-04" />
            <span>→</span>
            <input type="date" defaultValue="2025-09-04" />
          </div>
          <div className="icons">
            <i className="fa-solid fa-phone"></i>
            <i className="fa-regular fa-bell"></i>
            <div className="profile"></div>
          </div>
        </div>
      </header>

      <section className="dashboard-content">
        <div className="tasks">
          <div className="tasks-header">
            <h2><i className="fa-solid fa-list-check"></i> Tasks</h2>
            <div className="filters">
              <select>
                <option>Pending</option>
                <option>Completed</option>
              </select>
              <select>
                <option>Due Date</option>
                <option>Priority</option>
              </select>
            </div>
          </div>

          <ul className="task-list">
            <li><strong>Development</strong><span>12/10/25</span></li>
            <li><strong>UX</strong><span>28/10/25</span></li>
            <li><strong>Partner</strong><span>12/01/26</span></li>
            <li><strong>Django</strong><span>17/12/25</span></li>
            <li><strong>Craft</strong><span>2/12/25</span></li>
          </ul>
        </div>

        <div className="todo">
          <div className="todo-header">
            <h2><i className="fa-regular fa-calendar-check"></i> To Do List</h2>
          </div>
          <ul className="todo-list">
            <li><input type="checkbox" /> Define features</li>
            <li><input type="checkbox" /> Version control</li>
            <li><input type="checkbox" /> Test UI</li>
            <li><input type="checkbox" /> Create database</li>
            <li><input type="checkbox" /> Fix bugs</li>
            <li><input type="checkbox" /> Write docs</li>
            <li><input type="checkbox" /> Set up Git</li>
          </ul>
        </div>
      </section>

      <section className="bottom-blocks">
        <div className="block">
          <h2><i className="fa-solid fa-clock-rotate-left"></i> Recent Activity</h2>
          <ul>
            <li>🕒 Project “Craft” updated.</li>
            <li>💬 New message from UX team.</li>
            <li>📅 Meeting scheduled for 15/12/25.</li>
          </ul>
        </div>

        <div className="block">
          <h2><i className="fa-solid fa-users"></i> Team Progress</h2>
          <p>Development: <strong>80%</strong></p>
          <p>UX Design: <strong>60%</strong></p>
          <p>Testing: <strong>45%</strong></p>
        </div>
      </section>
    </main>
  );
}