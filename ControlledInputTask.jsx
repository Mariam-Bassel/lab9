import { useState } from "react";

export default function ControlledInputTask() {
  const [username, setUsername] = useState("");

  return (
    <div className="task-content">
      <label htmlFor="username">Username</label>
      <input
        id="username"
        type="text"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        placeholder="Enter your username"
      />
      <p>Current value: {username}</p>
    </div>
  );
}