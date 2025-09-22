import React from "react";
import Header from "./components/Header";
import PlayerList from "./components/PlayerList";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Header title="Football Stars 2025" />
      <PlayerList />
    </div>
  );
}

export default App;
