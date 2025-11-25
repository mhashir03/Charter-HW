import { describe, it, expect } from 'vitest';
import { calculatePoints, groupByCustomerAndMonth } from '../rewardsCalculator';

describe('calculatePoints', () => {
  it('should return 0 points for amounts $50 or less', () => {
    expect(calculatePoints(0)).toBe(0);
    expect(calculatePoints(25)).toBe(0);
    expect(calculatePoints(50)).toBe(0);
  });

  it('should return 1 point per dollar for amounts between $50 and $100', () => {
    expect(calculatePoints(51)).toBe(1);
    expect(calculatePoints(75)).toBe(25);
    expect(calculatePoints(100)).toBe(50);
  });

  it('should return correct points for amounts over $100', () => {
    // $120 = (120 - 100) * 2 + 50 = 40 + 50 = 90
    expect(calculatePoints(120)).toBe(90);
    // $150 = (150 - 100) * 2 + 50 = 100 + 50 = 150
    expect(calculatePoints(150)).toBe(150);
  });
});

describe('groupByCustomerAndMonth', () => {
  it('should return empty object for empty array', () => {
    expect(groupByCustomerAndMonth([])).toEqual({});
  });

  it('should group transactions by customer and month', () => {
    const transactions = [
      {
        id: 1,
        customerId: 1,
        customerName: 'John Doe',
        amount: 120,
        date: '2024-01-15',
      },
      {
        id: 2,
        customerId: 1,
        customerName: 'John Doe',
        amount: 75,
        date: '2024-01-22',
      },
      {
        id: 3,
        customerId: 2,
        customerName: 'Jane Smith',
        amount: 200,
        date: '2024-01-10',
      },
    ];

    const result = groupByCustomerAndMonth(transactions);

    expect(Object.keys(result)).toHaveLength(2);
    expect(result[1].customerId).toBe(1);
    expect(result[1].customerName).toBe('John Doe');
    expect(result[1].total).toBe(115); // 90 + 25
    expect(result[2].customerId).toBe(2);
    expect(result[2].customerName).toBe('Jane Smith');
  });
});
