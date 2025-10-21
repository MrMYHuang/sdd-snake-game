import React, { useState } from 'react';
import GameBoard from './components/GameBoard';
import './styles/game.css';

function App() {
  return (
    <div className="app">
      <h1>Snake Game</h1>
      <GameBoard boardSize={8} blockSize={50} />
    </div>
  );
}

export default App;