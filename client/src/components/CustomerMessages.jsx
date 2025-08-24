import React, { useEffect, useState } from 'react';
import axios from 'axios';

function CustomerMessages() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/admin/messages', {
      withCredentials: true,
    }).then(res => setMessages(res.data))
      .catch(err => console.error('Failed to fetch messages', err));
  }, []);

  return (
    <div className="messages-manager">
      <h3>Customer Messages</h3>
      <table className="messages-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>Message</th>
            <th>Submitted</th>
          </tr>
        </thead>
        <tbody>
          {messages.map(m => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.name}</td>
              <td>{m.email}</td>
              <td>{m.company || '-'}</td>
              <td>{m.message}</td>
              <td>{new Date(m.submitted_at).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CustomerMessages;
