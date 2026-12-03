import { useState } from "react";

export default function UserCardTask() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [show, setShow] = useState(false);

  return (
    <div className="task-content">
      <label htmlFor="user-name">Name</label>
      <input
        id="user-name"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Enter your name"
      />

      <label htmlFor="user-age">Age</label>
      <input
        id="user-age"
        type="number"
        min="0"
        value={age}
        onChange={(event) => setAge(event.target.value)}
        placeholder="Enter your age"
      />

      <button onClick={() => setShow(!show)}>Toggle Info</button>

      {show && (
        <p className="info">
          {name || "Name"} is {age || "—"} years old.
        </p>
      )}
    </div>
  );
}