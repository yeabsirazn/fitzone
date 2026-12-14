
import { useEffect, useState } from 'react';
import { dashboardService } from '../services/dataService';

function Dashboard() {
  // Load dashboard data during initial state-free rendering.
  const [counts, setCounts] = useState({ members: 0, programs: 0, trainers: 0, messages: 0 });
  const [recentMembers, setRecentMembers] = useState([]);

  useEffect(() => {
    let active = true;
    Promise.all([dashboardService.stats(), dashboardService.recentMembers()])
      .then(([statsPayload, recentPayload]) => {
        if (!active) return;
        setCounts({
          members: statsPayload.data.members,
          programs: statsPayload.data.programs,
          trainers: statsPayload.data.trainers,
          messages: statsPayload.data.messages,
        });
        setRecentMembers(recentPayload.data);
      })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  // Sort members by join date, newest first.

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
                  <td>{member.fullName || member.name}</td>
                  <td>{member.membershipName || member.membership || '—'}</td>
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
