import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [participants, setParticipants] = useState([]);
  const [message, setMessage] = useState("");

  const registerParticipant = (e) => {
    e.preventDefault();

    const duplicate = participants.find(
      (p) => p.email.toLowerCase() === email.toLowerCase()
    );

    if (duplicate) {
      setMessage("❌ Participant already registered!");
      return;
    }

    const newParticipant = {
      id: Date.now(),
      name,
      email,
    };

    setParticipants([...participants, newParticipant]);

    setMessage(`✅ Registration Confirmed for ${name}`);

    setName("");
    setEmail("");
  };

  return (
    <div className="container">
      <h1>🎓 Workshop Registration Portal</h1>

      <div className="card">
        <h2>Register Here</h2>

        <form onSubmit={registerParticipant}>
          <input
            type="text"
            placeholder="Participant Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button type="submit">
            Register Now
          </button>
        </form>

        {message && <p className="message">{message}</p>}
      </div>

      <div className="list-card">
        <h2>Registered Participants</h2>

        {participants.length === 0 ? (
          <p>No registrations yet.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>S.No</th>
                <th>Name</th>
                <th>Email</th>
              </tr>
            </thead>

            <tbody>
              {participants.map((p, index) => (
                <tr key={p.id}>
                  <td>{index + 1}</td>
                  <td>{p.name}</td>
                  <td>{p.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;