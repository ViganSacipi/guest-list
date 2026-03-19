import { useState } from "react";

const guests = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "123-456-7890",
    bio: "Loves coding and coffee",
    job: "Software Engineer",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "555-111-2222",
    bio: "Traveler and designer",
    job: "UI Designer",
  },
];

export default function App() {
  const [selectedGuest, setSelectedGuest] = useState(null);

  if (selectedGuest) {
    return (
      <div className="container">
        <h2>{selectedGuest.name}</h2>
        <p>Email: {selectedGuest.email}</p>
        <p>Phone: {selectedGuest.phone}</p>
        <p>Bio: {selectedGuest.bio}</p>
        <p>Job: {selectedGuest.job}</p>

        <button onClick={() => setSelectedGuest(null)}>
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <h1 className="title">Guest List</h1>

      <div className="header-row">
        <span>Name</span>
        <span>Email</span>
        <span>Phone</span>
      </div>

      {guests.map((guest) => (
        <div
          key={guest.id}
          className="guest-row"
          onClick={() => setSelectedGuest(guest)}
        >
          <span>{guest.name}</span>
          <span>{guest.email}</span>
          <span>{guest.phone}</span>
        </div>
      ))} {/* ✅ THIS LINE IS IMPORTANT */}

      <p className="footer">Select a guest to see more details.</p>
    </div>
  );
}