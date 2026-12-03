import { useState } from "react";
import WelcomeTask from "./components/WelcomeTask.jsx";
import ControlledInputTask from "./components/ControlledInputTask.jsx";
import RegisterTask from "./components/RegisterTask.jsx";
import CounterButton from "./components/CounterButton.jsx";
import UserCardTask from "./components/UserCardTask.jsx";
import TodoListTask from "./components/TodoListTask.jsx";

export default function App() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount((previousCount) => previousCount + 1);
  }

  return (
    <main className="container">
      <header className="page-header">
        <p className="course">SW302 · UI DEVELOPMENT</p>
        <h1>Lab 9 — React State</h1>
        <p className="subtitle">
          Conditional rendering, controlled inputs, forms, component communication, and lists.
        </p>
      </header>

      <section className="task-card">
        <h2>Task 1 — Conditional Rendering</h2>
        <WelcomeTask />
      </section>

      <section className="task-card">
        <h2>Task 2 — Controlled Input</h2>
        <ControlledInputTask />
      </section>

      <section className="task-card">
        <h2>Task 3 — Form Handling &amp; Validation</h2>
        <RegisterTask />
      </section>

      <section className="task-card">
        <h2>Task 4 — Passing Functions (Child → Parent)</h2>
        <p className="count">Count: <strong>{count}</strong></p>
        <CounterButton increase={increase} />
      </section>

      <section className="task-card">
        <h2>Task 5 — Multiple State + Conditional Rendering</h2>
        <UserCardTask />
      </section>

      <section className="task-card">
        <h2>Task 6 — Rendering Lists using .map()</h2>
        <TodoListTask />
      </section>
      <footer>SW302 — Lab 9</footer>
    </main>
  );
}