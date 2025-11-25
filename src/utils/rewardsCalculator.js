/**
 * Calculate reward points for a transaction based on amount
 * 
 * @param {number} amount - Transaction amount in dollars
 * @returns {number} Total reward points earned
 * 
 * Rules:
 * - $0 - $50: 0 points
 * - $50.01 - $100: 1 point per dollar (e.g., $75 = 25 points)
 * - Over $100: 2 points per dollar over $100 + 50 points for the $50-$100 range
 */
export const calculatePoints = (amount) => {
  if (typeof amount !== 'number' || amount < 0) {
    return 0;
  }

  if (amount <= 50) {
    return 0;
  }
  
  if (amount <= 100) {
    // 1 point per dollar between $50 and $100
    return amount - 50;
  }
  
  // 2 points per dollar over $100 + 50 points for the $50-$100 range
  return (amount - 100) * 2 + 50;
};

/**
 * Group transactions by customer and month, calculating points for each transaction
 * 
 * @param {Array<Object>} transactions - Array of transaction objects
 * @param {number} transactions[].customerId - Customer identifier
 * @param {string} transactions[].customerName - Customer name
 * @param {number} transactions[].amount - Transaction amount
 * @param {string} transactions[].date - Transaction date (YYYY-MM-DD format)
 * @returns {Object} Object keyed by customerId with grouped monthly data and totals
 */
export const groupByCustomerAndMonth = (transactions) => {
  if (!Array.isArray(transactions)) {
    return {};
  }

  const grouped = {};
  
  transactions.forEach(transaction => {
    if (!transaction || !transaction.customerId || !transaction.date) {
      return; // Skip invalid transactions
    }

    const { customerId, customerName, amount, date } = transaction;
    const transactionDate = new Date(date);
    
    // Skip if date is invalid
    if (isNaN(transactionDate.getTime())) {
      return;
    }

    const month = transactionDate.toLocaleString('default', { month: 'long', year: 'numeric' });
    const monthKey = `${transactionDate.getFullYear()}-${String(transactionDate.getMonth() + 1).padStart(2, '0')}`;
    
    // Initialize customer if needed
    if (!grouped[customerId]) {
      grouped[customerId] = {
        customerId,
        customerName,
        months: {},
        total: 0
      };
    }
    
    // Initialize month if needed
    if (!grouped[customerId].months[monthKey]) {
      grouped[customerId].months[monthKey] = {
        monthName: month,
        transactions: [],
        points: 0
      };
    }
    
    // Calculate points and add transaction
    const points = calculatePoints(amount);
    grouped[customerId].months[monthKey].transactions.push({
      ...transaction,
      points
    });
    
    // Update totals
    grouped[customerId].months[monthKey].points += points;
    grouped[customerId].total += points;
  });
  
  return grouped;
};
