import { useEffect, useState } from "react";
import api from "../services/api";

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [loading, setLoading] = useState(false);

  const loadTickets = async () => {
    try {
      const res = await api.get("/tickets");
      setTickets(res.data.tickets || []);
    } catch (err) {
      setTickets([]);
    }
  };

  useEffect(() => {
    // 🔐 Proteksi halaman
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/login";
      return;
    }
    loadTickets();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/tickets", {
        title,
        description,
        priority,
      });

      setTitle("");
      setDescription("");
      setPriority("medium");
      setShowForm(false);
      loadTickets();
    } catch (err) {
      alert("Gagal membuat ticket");
    } finally {
      setLoading(false);
    }
  };

  // 🔴 LOGOUT HANDLER
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <div style={{ padding: 24, maxWidth: 700, margin: "auto" }}>
      
      {/* HEADER */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20
      }}>
        <h2>🎫 Tickets</h2>
        <button
          onClick={logout}
          style={{
            background: "#e74c3c",
            color: "#fff",
            border: "none",
            padding: "12px 5px",
            borderRadius: 6,
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>

      <button
        onClick={() => setShowForm(!showForm)}
        style={{ marginBottom: 16 }}
      >
        {showForm ? "Cancel" : "+ Create Ticket"}
      </button>

      {showForm && (
        <form onSubmit={submit} style={{
          border: "1px solid #ddd",
          padding: 16,
          borderRadius: 8,
          marginBottom: 20
        }}>
          <h4>Create Ticket</h4>

          <input
            placeholder="Title"
            value={title}
            onChange={e => setTitle(e.target.value)}
            required
            style={{ width: "100%", marginBottom: 8 }}
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={e => setDescription(e.target.value)}
            required
            style={{ width: "100%", marginBottom: 8 }}
          />

          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
            style={{ marginBottom: 8 }}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <br />

          <button disabled={loading}>
            {loading ? "Saving..." : "Submit Ticket"}
          </button>
        </form>
      )}

      {tickets.length === 0 && <p>No tickets yet</p>}

      {tickets.map(t => (
        <div key={t.id} style={{
          border: "1px solid #eee",
          padding: 12,
          borderRadius: 6,
          marginBottom: 10
        }}>
          <b>{t.title}</b>
          <p>{t.description}</p>
          <small>
            Status: <b>{t.status}</b> | Priority: {t.priority}
          </small>
        </div>
      ))}
    </div>
  );
}
