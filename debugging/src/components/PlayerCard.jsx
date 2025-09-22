import React, { useState } from "react";

function PlayerCard({ name, team, nationality, img }) {
  const [likes, setLikes] = useState(0);

  return (
    <div className="card">
      {/* This is where the image shows */}
      <img src={img} alt={name} className="player-img" />

      <h3>{name}</h3>
      <p>
        <strong>Team:</strong> {team}
      </p>
      <p>
        <strong>Country:</strong> {nationality}
      </p>

      <button onClick={() => setLikes(likes + 1)}>❤️ {likes}</button>
    </div>
  );
}

export default PlayerCard;
