import React from "react";

// Placeholder data for SMS threads
const threads = [
  {
    id: 1,
    patient: "John Doe",
    phone: "555-123-4567",
    lastMessage: "Can I reschedule?",
    time: "09:15 AM",
    unread: true,
  },
  {
    id: 2,
    patient: "Jane Smith",
    phone: "555-987-6543",
    lastMessage: "Thank you!",
    time: "08:40 AM",
    unread: false,
  },
];

export default function InboxPage() {
  return (
    <div>
      <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 20 }}>Inbox</h1>
      <div style={{ background: '#fff', borderRadius: 8, boxShadow: '0 1px 6px #0001', padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ background: '#f6f8fa' }}>
            <tr>
              <th style={{ textAlign: 'left', padding: 12 }}>Patient</th>
              <th style={{ textAlign: 'left', padding: 12 }}>Phone</th>
              <th style={{ textAlign: 'left', padding: 12 }}>Last Message</th>
              <th style={{ textAlign: 'left', padding: 12 }}>Time</th>
              <th style={{ textAlign: 'left', padding: 12 }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {threads.map((thread) => (
              <tr key={thread.id} style={{ borderBottom: '1px solid #f0f0f0', background: thread.unread ? '#e3f0ff' : '#fff' }}>
                <td style={{ padding: 12 }}>{thread.patient}</td>
                <td style={{ padding: 12 }}>{thread.phone}</td>
                <td style={{ padding: 12 }}>{thread.lastMessage}</td>
                <td style={{ padding: 12 }}>{thread.time}</td>
                <td style={{ padding: 12, color: thread.unread ? '#0070f3' : '#888', fontWeight: thread.unread ? 700 : 400 }}>
                  {thread.unread ? 'Unread' : 'Read'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
