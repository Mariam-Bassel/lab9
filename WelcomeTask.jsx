import { useState } from "react";

export default function WelcomeTask() {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="task-content">
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? "Hide text" : "Show text"}
      </button>
      <p aria-live="polite">
        {isVisible
          ? "Hello! This text is conditionally rendered."
          : "Hidden – click the button to show."}
      </p>
    </div>
  );
}