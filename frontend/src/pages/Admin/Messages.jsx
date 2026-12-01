import { useEffect, useState } from "react";
import AdminLayout from "./AdminLayout.jsx";
import { handleAdminMessagesFunction } from "/src/api.js";

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadMessages = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await handleAdminMessagesFunction();
      setMessages(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load messages."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  return (
    <AdminLayout activePage="messages">
      <section className="admin-list-card">
        <div className="section-top">
          <div>
            <h2>Messages</h2>
            <p>Messages received through the Contact Us form.</p>
          </div>

          <button
            type="button"
            className="btn-admin btn-admin-outline"
            onClick={loadMessages}
            disabled={loading}
          >
            <i className="bi bi-arrow-clockwise"></i>
            Refresh
          </button>
        </div>

        {error && <p role="alert">{error}</p>}

        {loading ? (
          <p>Loading messages...</p>
        ) : messages.length === 0 ? (
          <p className="admin-table-empty">
            No messages received yet.
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Subject</th>
                  <th>Message</th>
                </tr>
              </thead>

              <tbody>
                {messages.map((message) => (
                  <tr key={message._id}>
                    <td>{message.fullName}</td>
                    <td>{message.email}</td>
                    <td>{message.subject}</td>
                    <td
                      style={{
                        whiteSpace: "normal",
                        minWidth: "250px",
                        maxWidth: "450px",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {message.message}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </AdminLayout>
  );
}