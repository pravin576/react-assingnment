import { useState } from "react";

function UserProfile() {

  const [player, setPlayer] = useState({
    name: "Virat Kohli",
    role: "Batsman",
    country: "India",
  });

  return (
    <div className="container">

      <h1>Assignment 4: User Profile Card</h1>

      <div className="buttons">
        <button
          onClick={() =>
            setPlayer({
              name: "Virat Kohli",
              role: "Batsman",
              country: "India",
            })
          }
        >
          Virat Kohli
        </button>

        <button
          onClick={() =>
            setPlayer({
              name: "Rohit Sharma",
              role: "Batsman",
              country: "India",
            })
          }
        >
          Rohit Sharma
        </button>

        <button
          onClick={() =>
            setPlayer({
              name: "MS Dhoni",
              role: "Wicket Keeper",
              country: "India",
            })
          }
        >
          MS Dhoni
        </button>
      </div>

      <div className="card">
        <h2>Name: {player.name}</h2>

        <h2>Role: {player.role}</h2>

        <h2>Country: {player.country}</h2>
      </div>

    </div>
  );
}

export default UserProfile;