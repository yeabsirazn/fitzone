
import {
  getStoredMembers,
  getStoredPrograms,
  getStoredTrainers,
  getStoredMessages,
} from '../utils/storage';

function Dashboard() {
  // Load dashboard data during initial state-free rendering.
  const members = getStoredMembers();
  const programs = getStoredPrograms();
  const trainers = getStoredTrainers();
  const messages = getStoredMessages();

  // Sort members by join date, newest first.
  const recentMembers = [...members]
    .sort((a, b) => new Date(b.joinDate || 0) - new Date(a.joinDate || 0))
    .slice(0, 3);

  const counts = {
    members: members.length,
    programs: programs.length,
    trainers: trainers.length,
    messages: messages.length,
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Dashboard Overview</h1>

      <div className="admin-stats-grid">
        <div className="card admin-stat-card">
          <h3>{counts.members}</h3>
          <p>Total Members</p>
        </div>

        <div className="card admin-stat-card">
          <h3>{counts.programs}</h3>
          <p>Active Programs</p>
        </div>

        <div className="card admin-stat-card">
          <h3>{counts.trainers}</h3>
          <p>Trainers</p>
        </div>

        <div className="card admin-stat-card">
          <h3>{counts.messages}</h3>
          <p>Messages</p>
        </div>
      </div>

      <div className="card" style={{ marginTop: '30px', padding: '20px' }}>
        <h2 style={{ marginBottom: '15px' }}>Recent Members</h2>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Plan</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentMembers.map((member) => (
                <tr key={member.id}>
                  <td>{member.name}</td>
                  <td>{member.membership}</td>
                  <td>
                    <span
                      className={`status-badge status-${String(member.status || 'Inactive').toLowerCase()}`}
                    >
                      {member.status}
                    </span>
                  </td>
                </tr>
              ))}

              {recentMembers.length === 0 && (
                <tr>
                  <td colSpan="3" style={{ textAlign: 'center' }}>
                    No members found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
