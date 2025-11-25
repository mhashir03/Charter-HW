import { mockTransactions } from '../data/mockData';

/**
 * Simulates an API call to fetch transaction data
 * In a production environment, this would make an actual HTTP request
 * 
 * @returns {Promise<Array<Object>>} Promise that resolves to an array of transaction objects
 */
export const fetchTransactions = () => {
  return new Promise((resolve) => {
    // Simulate network delay
    setTimeout(() => {
      resolve(mockTransactions);
    }, 1000);
  });
};
