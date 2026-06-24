import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [participants, setParticipants] = useState([]);
  const [message, setMessage] = useState("");

  const handleRegister = () => {
    if (name === "" || email === "") {
      setMessage("Please fill all fields");
      return;
    }

    const duplicate = participants.find(
      (person) => person.email === email
    );

    if (duplicate) {
      setMessage("Participant already registered!");
      return;
    }

    const newParticipant = {
      name,
      email,
    };

    setParticipants([...participants, newParticipant]);

    setMessage("Registration Successful!");

    setName("");
    setEmail("");
  };

  return (
    <div className="container">
      <h1>Workshop Registration</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={handleRegister}>
        Register
      </button>

      <h3>{message}</h3>

      <h2>Participant List</h2>

      {participants.length === 0 ? (
        <p>No Participants</p>
      ) : (
        <ul>
          {participants.map((person, index) => (
            <li key={index}>
              {person.name} - {person.email}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;