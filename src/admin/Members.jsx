
import { useState } from 'react';
import { useEffect } from 'react';
import { memberService } from '../services/dataService';

function Members() {
  const [members, setMembers] = useState([]);
  useEffect(() => {
    let active = true;
    memberService.list()
      .then((payload) => active && setMembers(payload.data.map((member) => ({
        ...member,
        name: member.fullName,
        membership: member.membershipName,
        joinDate: member.createdAt ? new Date(member.createdAt).toLocaleDateString() : '',
        status: member.status === 'ACTIVE' ? 'Active' : 'Inactive',
      }))))
      .catch(() => {});
    return () => { active = false; };
  }, []);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMembership, setFilterMembership] = useState('All');

  const handleStatusChange = async (id) => {
    const member = members.find((item) => item.id === id);
    if (!member) return;
    const status = member.status === 'Active' ? 'INACTIVE' : 'ACTIVE';
    try {
      const payload = await memberService.update(id, { status });
      setMembers((current) => current.map((item) => item.id === id
        ? { ...item, status: payload.data.status === 'ACTIVE' ? 'Active' : 'Inactive' }
        : item));
    } catch (error) {
      window.alert(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this member?')) {
      try {
        await memberService.archive(id);
        setMembers((current) => current.filter((member) => member.id !== id));
      } catch (error) {
        window.alert(error.message);
      }
    }
  };

  const filteredMembers = members.filter((member) => {
    const search = searchTerm.trim().toLowerCase();
    const name = String(member.name || '').toLowerCase();
    const email = String(member.email || '').toLowerCase();
    const phone = String(member.phone || '').toLowerCase();

    const matchesSearch =
      name.includes(search) ||
      email.includes(search) ||
      phone.includes(search);

    const matchesFilter =
      filterMembership === 'All' ||
      member.membership === filterMembership;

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
          aria-label="Search members by name or email"
        />

        <select
          value={filterMembership}
          onChange={(e) => setFilterMembership(e.target.value)}
          className="admin-select"
          aria-label="Filter members by membership"
        >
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
            {filteredMembers.map((member) => (
              <tr key={member.id}>
                <td>{member.name}</td>
                <td>{member.email}</td>
                <td>{member.phone}</td>
                <td>{member.membership}</td>

                <td>
                  <span
                    className={`status-badge status-${String(member.status || 'Inactive').toLowerCase()}`}
                  >
                    {member.status}
                  </span>
                </td>

                <td>{member.joinDate}</td>

                <td>
                  <button
                    className="btn-action toggle"
                    onClick={() => handleStatusChange(member.id)}
                  >
                    Toggle Status
                  </button>

                  <button
                    className="btn-action delete"
                    onClick={() => handleDelete(member.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredMembers.length === 0 && (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center' }}>
                  No members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Members;
