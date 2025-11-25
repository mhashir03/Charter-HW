import React, { useState, useEffect } from 'react';
import { fetchTransactions } from '../services/api';
import { groupByCustomerAndMonth } from '../utils/rewardsCalculator';
import './RewardsCalculator.css';

/**
 * Main component for displaying customer reward points
 * Fetches transaction data, calculates rewards, and displays results in a table format
 */
const RewardsCalculator = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [customerData, setCustomerData] = useState({});

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const transactions = await fetchTransactions();
      const grouped = groupByCustomerAndMonth(transactions);
      setCustomerData(grouped);
    } catch (err) {
      setError('Failed to load transaction data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading transaction data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p className="error-message">{error}</p>
        <button onClick={loadData} className="retry-button">
          Retry
        </button>
      </div>
    );
  }

  const customers = Object.values(customerData);
  const monthKeys = ['2024-01', '2024-02', '2024-03'];
  const monthNames = ['January 2024', 'February 2024', 'March 2024'];

  return (
    <div className="rewards-calculator">
      <h2>Reward Points Summary</h2>
      <div className="info-box">
        <p><strong>Reward Points Calculation:</strong></p>
        <ul>
          <li>2 points per dollar spent over $100</li>
          <li>1 point per dollar spent between $50 and $100</li>
        </ul>
      </div>

      <div className="table-container">
        <table className="rewards-table">
          <thead>
            <tr>
              <th>Customer</th>
              {monthNames.map((month, index) => (
                <th key={monthKeys[index]}>{month}</th>
              ))}
              <th className="total-column">Total</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.customerId}>
                <td className="customer-name">{customer.customerName}</td>
                {monthKeys.map((monthKey) => {
                  const monthData = customer.months[monthKey];
                  return (
                    <td key={monthKey} className="points-cell">
                      {monthData ? monthData.points.toLocaleString() : '0'}
                    </td>
                  );
                })}
                <td className="total-column points-cell">
                  {customer.total.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="details-section">
        <h3>Transaction Details</h3>
        {customers.map((customer) => (
          <div key={customer.customerId} className="customer-details">
            <h4>{customer.customerName}</h4>
            {monthKeys.map((monthKey) => {
              const monthData = customer.months[monthKey];
              if (!monthData || monthData.transactions.length === 0) {
                return null;
              }
              return (
                <div key={monthKey} className="month-details">
                  <h5>{monthData.monthName}</h5>
                  <ul>
                    {monthData.transactions.map((transaction) => (
                      <li key={transaction.id}>
                        ${transaction.amount.toFixed(2)} - {transaction.points} points
                        <span className="transaction-date">
                          ({new Date(transaction.date).toLocaleDateString()})
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="month-total">
                    <strong>Month Total: {monthData.points} points</strong>
                  </p>
                </div>
              );
            })}
            <div className="customer-total">
              <strong>Customer Total: {customer.total} points</strong>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RewardsCalculator;
