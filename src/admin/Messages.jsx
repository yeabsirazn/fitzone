
import { useState } from 'react';
import { getStoredMessages, setStoredMessages } from '../utils/storage';
import Modal from '../components/admin/Modal';

function Messages() {
  const [messages, setMessages] = useState(() => getStoredMessages());
  const [viewMessage, setViewMessage] = useState(null);

  const toggleReadStatus = (id) => {
    const updated = messages.map((message) =>
      message.id === id
        ? { ...message, status: message.status === 'Unread' ? 'Read' : 'Unread' }
        : message
    );
    setMessages(updated);
    setStoredMessages(updated);
  };

  const handleView = (msg) => {
    setViewMessage(msg);

    if (msg.status === 'Unread') {
      const updated = messages.map((message) =>
        message.id === msg.id
          ? { ...message, status: 'Read' }
          : message
      );

      setMessages(updated);
      setStoredMessages(updated);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this message?')) {
      const updated = messages.filter((message) => message.id !== id);

      setMessages(updated);
      setStoredMessages(updated);

      if (viewMessage?.id === id) {
        setViewMessage(null);
      }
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
