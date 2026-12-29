
function Dashboard() {
  return (
    <div className="dashboard">

      <div className="dashboard-header">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your academic overview.</p>
        </div>
      </div>

      <div className="stats-container">

        <div className="stat-card">
          <h3>Total Assignments</h3>
          <h2>12</h2>
          <p>All your assignments</p>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <h2>5</h2>
          <p>Successfully finished</p>
        </div>

        <div className="stat-card">
          <h3>Pending</h3>
          <h2>7</h2>
          <p>Waiting to be completed</p>
        </div>

        <div className="stat-card">
          <h3>Overdue</h3>
          <h2>0</h2>
          <p>Past deadline</p>
        </div>

      </div>

      <div className="dashboard-section">
        <h2>Academic Progress</h2>
        <p>Keep working towards your academic goals!</p>
      </div>

      <div className="dashboard-section">
        <h2>Upcoming Deadlines</h2>
        <p>Your upcoming assignments will appear here.</p>
      </div>

    </div>
  );
}

export default Dashboard;
