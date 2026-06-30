import { useState } from "react";

function CharacterCounter() {
  const [text, setText] = useState("");

  const characterCount = text.length;
  const wordCount =
    text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  return (
    <div className="container">
      <h1>Live Character Counter</h1>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows="5"
        placeholder="Type here..."
      />

      <h2>Characters: {characterCount}</h2>
      <h2>Words: {wordCount}</h2>
    </div>
  );
}

export default CharacterCounter;