
import { useEffect, useState } from 'react';
import { messageService } from '../services/dataService';
import Modal from '../components/admin/Modal';

function Messages() {
  const [messages, setMessages] = useState([]);
  useEffect(() => {
    let active = true;
    messageService.list()
      .then((payload) => active && setMessages(payload.data.map((item) => ({
        ...item,
        date: item.createdAt,
        status: item.status === 'READ' ? 'Read' : 'Unread',
      }))))
      .catch(() => {});
    return () => { active = false; };
  }, []);
  const [viewMessage, setViewMessage] = useState(null);

  const toggleReadStatus = async (id) => {
    const message = messages.find((item) => item.id === id);
    if (!message) return;
    const status = message.status === 'Unread' ? 'READ' : 'UNREAD';
    try {
      await messageService.updateStatus(id, status);
      setMessages((current) => current.map((item) =>
        item.id === id ? { ...item, status: status === 'READ' ? 'Read' : 'Unread' } : item));
    } catch (error) { window.alert(error.message); }
  };

  const handleView = async (msg) => {
    setViewMessage(msg);

    if (msg.status === 'Unread') {
      try {
        await messageService.updateStatus(msg.id, 'READ');
        setMessages((current) => current.map((message) =>
          message.id === msg.id ? { ...message, status: 'Read' } : message));
      } catch (error) { window.alert(error.message); }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      try {
        await messageService.remove(id);
        setMessages((current) => current.filter((message) => message.id !== id));
        if (viewMessage?.id === id) setViewMessage(null);
      } catch (error) { window.alert(error.message); }
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Messages</h1>

      <div className="card admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {messages.map((msg) => (
              <tr
                key={msg.id}
                className={msg.status === 'Unread' ? 'unread-row' : ''}
              >
                <td>{msg.date ? new Date(msg.date).toLocaleDateString() : 'Unknown date'}</td>
                <td>{msg.name}</td>
                <td>{msg.email}</td>

                <td>
                  <span
                    className={`status-badge status-${String(msg.status || 'Unread').toLowerCase()}`}
                  >
                    {msg.status}
                  </span>
                </td>

                <td>
                  <button
                    className="btn-action edit"
                    onClick={() => handleView(msg)}
                  >
                    View
                  </button>
                  <button
                    className="btn-action toggle"
                    onClick={() => toggleReadStatus(msg.id)}
                    type="button"
                  >
                    Mark {msg.status === 'Unread' ? 'Read' : 'Unread'}
                  </button>

                  <button
                    className="btn-action delete"
                    onClick={() => handleDelete(msg.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {messages.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center' }}>
                  No messages found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={!!viewMessage}
        onClose={() => setViewMessage(null)}
        title="Message Details"
      >
        {viewMessage && (
          <div className="message-details">
            <p>
              <strong>From:</strong> {viewMessage.name} ({viewMessage.email})
            </p>

            <p>
              <strong>Phone:</strong> {viewMessage.phone || 'N/A'}
            </p>

            <p>
              <strong>Date:</strong>{' '}
              {viewMessage.date
                ? new Date(viewMessage.date).toLocaleString()
                : 'Unknown date'}
            </p>

            <hr
              style={{
                margin: '15px 0',
                borderColor: 'var(--border)',
              }}
            />

            <p style={{ whiteSpace: 'pre-wrap' }}>
              {viewMessage.message}
            </p>
          </div>
        )}
      </Modal>
    </div>
  );
}

export default Messages;
