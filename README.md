# Customer Rewards Program Calculator

This is my submission for the Charter Communications AgentOS team homework assignment. I chose to complete the UI developer assignment and built a React application that calculates and displays customer reward points based on transaction history.

## About This Assignment

When I read the assignment instructions, I really appreciated the guidance about treating this like my first task at a new job. That mindset helped me focus on writing clean, maintainable code that I'd be proud to show to my future teammates. I kept things simple and straightforward - no over-engineering, just solid fundamentals that are easy to understand and explain.

## What This App Does

The application calculates reward points for customers based on their transaction amounts over a three-month period. It displays the results in a simple table format and shows detailed transaction breakdowns below.

### Reward Calculation Rules

The points work like this:
- **$0 - $50**: No points (0)
- **$50.01 - $100**: 1 point per dollar spent in this range
  - Example: $75 purchase = 25 points (75 - 50)
- **Over $100**: 2 points per dollar over $100, plus 50 points for the $50-$100 range
  - Example: $120 purchase = 90 points ((120 - 100) × 2 + 50)

## How to Run It

I used Vite for the build setup because it's fast and simple. Here's how to get it running:

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the dev server:**
   ```bash
   npm run dev
   ```

3. **Open your browser** to `http://localhost:5173`

The app will show a loading spinner for about a second (simulating an API call), then display the rewards table.

## Project Structure

I organized the code into a simple structure that separates concerns:

```
src/
├── components/
│   ├── RewardsCalculator.jsx    # Main component - handles UI and data fetching
│   └── RewardsCalculator.css    # Styles using Charter brand colors
├── utils/
│   └── rewardsCalculator.js    # Business logic - the calculation functions
├── services/
│   └── api.js                   # Simulated API call
├── data/
│   └── mockData.js              # Sample transaction data
└── App.jsx                      # Root component
```

I kept it simple - the main component uses `useEffect` to fetch data, the calculation logic is in a separate utility file (easy to test), and the API service simulates a real API call with a delay.

## My Approach

**Simplicity First**: I focused on making the code easy to read and understand. No unnecessary abstractions or over-engineering.

**Separation of Concerns**: Business logic is separate from the UI, which makes it easy to test and maintain.

**Error Handling**: Basic error handling with loading states and error messages.

**Testing**: I included unit tests for the core calculation logic to make sure it works correctly.

## Technologies Used

- **React 18** - For the UI
- **Vite** - For building and development
- **Vitest** - For testing
- Plain CSS - Simple styling with Charter brand colors

## Testing

You can run the tests with:
```bash
npm test
```

The tests cover the reward calculation logic with different transaction amounts to verify it works correctly.

## Build for Production

To create a production build:
```bash
npm run build
```

This creates optimized files in the `dist` folder that could be deployed to a web server.

## Final Thoughts

I really enjoyed working on this assignment. It gave me a chance to demonstrate how I approach coding keeping things simple, writing clear code, and making sure it works correctly. I'm excited about the possibility of joining the AgentOS team and contributing to the great work you all do.

If you have any questions about my implementation or approach, I'm happy to discuss it!
