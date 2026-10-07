import { useState, useEffect } from 'react';
import { getStoredMembers, setStoredMembers } from '../utils/storage';

function Members() {
  const [members, setMembers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMembership, setFilterMembership] = useState('All');

  useEffect(() => {
    setMembers(getStoredMembers());
  }, []);

  const handleStatusChange = (id) => {
    const updated = members.map(m => {
      if (m.id === id) {
        return { ...m, status: m.status === 'Active' ? 'Inactive' : 'Active' };
      }
      return m;
    });
    setMembers(updated);
    setStoredMembers(updated);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      const updated = members.filter(m => m.id !== id);
      setMembers(updated);
      setStoredMembers(updated);
    }
  };

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || m.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterMembership === 'All' || m.membership === filterMembership;
    return matchesSearch && matchesFilter;
  });

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Manage Members</h1>

      <div className="admin-filters">
        <input 
          type="text" 
          placeholder="Search by name or email..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="admin-search"
        />
        <select value={filterMembership} onChange={(e) => setFilterMembership(e.target.value)} className="admin-select">
          <option value="All">All Memberships</option>
          <option value="Basic">Basic</option>
          <option value="Standard">Standard</option>
          <option value="Premium">Premium</option>
        </select>
      </div>

      <div className="card admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Membership</th>
              <th>Status</th>
              <th>Join Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredMembers.map(member => (
              <tr key={member.id}>
                <td>{member.name}</td>
                <td>{member.email}</td>
                <td>{member.phone}</td>
                <td>{member.membership}</td>
                <td>
                  <span className={`status-badge status-${member.status.toLowerCase()}`}>
                    {member.status}
                  </span>
                </td>
                <td>{member.joinDate}</td>
                <td>
                  <button className="btn-action toggle" onClick={() => handleStatusChange(member.id)}>Toggle Status</button>
                  <button className="btn-action delete" onClick={() => handleDelete(member.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {filteredMembers.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center' }}>No members found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Members;
