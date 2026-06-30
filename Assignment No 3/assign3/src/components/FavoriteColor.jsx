import { useState } from "react";

function FavoriteColor() {
  const [color, setColor] = useState("White");

  return (
    <div className="container">
      <h1>Assignment 3: Favorite Color Picker</h1>

      <h2>Selected Color: {color}</h2>

      <div
        className="color-box"
        style={{ backgroundColor: color }}
      >
        {color}
      </div>

      <div className="buttons">
        <button onClick={() => setColor("Red")}>Red</button>

        <button onClick={() => setColor("Green")}>Green</button>

        <button onClick={() => setColor("Blue")}>Blue</button>

        <button onClick={() => setColor("Yellow")}>Yellow</button>
      </div>
    </div>
  );
}

export default FavoriteColor;