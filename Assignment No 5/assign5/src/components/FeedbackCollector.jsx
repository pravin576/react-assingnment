import { useState } from "react";

function FeedbackCollector() {
  const [feedback, setFeedback] = useState("");
  const [count, setCount] = useState(0);

  const handleFeedback = (type) => {
    setFeedback(type);
    setCount(count + 1);
  };

  return (
    <div className="container">
      <h1>Assignment 5: Feedback Collector</h1>

      <div className="buttons">
        <button onClick={() => handleFeedback("Good")}>😊 Good</button>

        <button onClick={() => handleFeedback("Average")}>
          😐 Average
        </button>

        <button onClick={() => handleFeedback("Poor")}>☹️ Poor</button>
      </div>

      <div className="result">
        <h2>Selected Feedback: {feedback}</h2>

        <h2>Total Feedback Given: {count}</h2>

        {feedback === "Good" && (
          <p className="message">
            Thank you for your positive feedback!
          </p>
        )}

        {feedback === "Average" && (
          <p className="message">
            We'll try to improve.
          </p>
        )}

        {feedback === "Poor" && (
          <p className="message">
            Sorry for the inconvenience.
          </p>
        )}
      </div>
    </div>
  );
}

export default FeedbackCollector;