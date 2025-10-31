import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { TransactionTable } from './transaction-table';
import { BillingService } from '../../billing/billing.service';
import { Transaction } from '../../billing/models/transaction.model';

describe('TransactionTable', () => {
  let component: TransactionTable;
  let billingService: jest.Mocked<BillingService>;
  let router: jest.Mocked<Router>;

  const mockData: Transaction[] = [
    {
      id: '1',
      date: '2025-10-31',
      amount: 100,
      status: 'successful',
      description: 'Monthly Premium Subscription',
      category: 'Subscription',
      paymentMethod: 'Credit Card',
    },
    {
      id: '2',
      date: '2025-10-31',
      amount: 50,
      status: 'successful',
      description: 'Test',
      category: 'Subscription',
      paymentMethod: 'Pay Pal',
    },
  ] as const;

  beforeEach(() => {
    billingService = {
      getTransactions: jest.fn(),
    } as unknown as jest.Mocked<BillingService>;

    component = new TransactionTable(billingService, router);
    component.selectedStatus = 'Successful';
    component.selectedCategory = 'Subscription';
  });

  it('should fetch transactions successfully', () => {
    billingService.getTransactions.mockReturnValue(of(mockData));

    component.fetchTransactions();

    expect(component.loading).toBe(false);
    expect(component.transactions).toEqual(mockData);
    expect(billingService.getTransactions).toHaveBeenCalledWith({
      status: 'Successful',
      category: 'Subscription',
    });
  });

  it('should handle error when fetching transactions', () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});
    billingService.getTransactions.mockReturnValue(
      throwError(() => new Error('Network error'))
    );

    component.fetchTransactions();

    expect(component.loading).toBe(false);
    expect(alertSpy).toHaveBeenCalledWith('Error fetching transactions');
  });
});
