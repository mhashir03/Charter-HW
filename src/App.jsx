import React from 'react';
import RewardsCalculator from './components/RewardsCalculator';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Customer Rewards Program</h1>
        <p>Calculate reward points for each customer</p>
      </header>
      <main>
        <RewardsCalculator />
      </main>
    </div>
  );
}

export default App;
