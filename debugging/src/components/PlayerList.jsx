import React from "react";
import PlayerCard from "./PlayerCard";
import haland from "../photos/haland.jpg";
import vini from "../photos/vini.jpg";
import jude from "../photos/jude.jpg";

const players = [
  {
    name: "Erling Haaland",
    team: "Manchester City",
    nationality: "Norway",
    img: haland,
  },
  {
    name: "Vinícius Jr",
    team: "Real Madrid",
    nationality: "Brazil",
    img: vini,
  },
  {
    name: "Jude Bellingham",
    team: "Real Madrid",
    nationality: "England",
    img: jude,
  },
];

// FATIMA AKDILI AELA AESTHETIC KI DAYERRRRRRR
function PlayerList() {
  return (
    <div className="player-list">
      {players.map((player, index) => (
        <PlayerCard
          key={index}
          name={player.name}
          team={player.team}
          nationality={player.nationality}
          img={player.img}
        />
      ))}
    </div>
  );
}

export default PlayerList;
