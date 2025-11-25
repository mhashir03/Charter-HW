import React from 'react';
import RewardsCalculator from './components/RewardsCalculator';
import './App.css';

/**
 * Main application component
 * 
 * Provides the application shell with header and main content area.
 * 
 * @component
 * @returns {JSX.Element} The rendered application
 */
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

App.propTypes = {};

export default App;

