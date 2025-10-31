import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';
import { catchError, map, switchMap, tap } from 'rxjs/operators';
import { Transaction } from './models/transaction.model';
import { mockTransactions } from './models/MOCK_DATA';

@Injectable({ providedIn: 'root' })
export class BillingService {
  private mockTransactions: Transaction[];

  constructor() {
    this.mockTransactions = mockTransactions;
  }

  /**
   * Returns all transactions with optional filtering
   * @param filters Optional filters to apply
   * @returns Observable of filtered transactions
   */
  public getTransactions(filters?: {
    status?: string;
    category?: string;
  }): Observable<Transaction[]> {
    return of(this.mockTransactions).pipe(
      delay(500), // Artificial delay (e.g., 500ms)
      map((transactions) => {
        if (!filters || (!filters.status && !filters.category)) {
          return transactions;
        }

        return transactions.filter((tx) => {
          const statusMatch = filters.status?.trim()
            ? tx.status.toLowerCase() === filters.status.toLowerCase()
            : true;

          const categoryMatch = filters.category?.trim()
            ? tx.category.toLowerCase() === filters.category.toLowerCase()
            : true;

          return statusMatch && categoryMatch;
        });
      })
    );
  }

  /**
   * Fetches details for a specific transaction
   * @param id Transaction ID
   * @returns Promise with transaction details
   */
  public getTransactionDetails(id: string): Promise<Transaction> {
    return new Promise((resolve, reject) => {
      const tx = this.mockTransactions.find((t) => t.id === id);
      tx ? resolve(tx) : reject(`Transaction with ID ${id} not found`);
    });
  }

  /**
   * Searches transactions by description
   * @param query Search query
   * @returns Observable of matching transactions
   */
  public searchTransactions(query: string): Observable<Transaction[]> {
    const normalizedTerm = query.trim().toLowerCase();

    return this.getTransactions().pipe(
      map((transactions) =>
        transactions.filter((tx) => tx.description.toLowerCase().includes(normalizedTerm))
      )
    );
  }

  getFilteredTransactions(
    filters$: Observable<{
      search?: string;
      status?: string;
      category?: string;
    }>
  ): Observable<Transaction[]> {
    return filters$.pipe(
      tap(() => console.log('Fetching with filters...')),
      switchMap((filters) =>
        this.getTransactions(filters).pipe(
          catchError(() => {
            alert('Error fetching transactions');
            return of([]);
          })
        )
      )
    );
  }
}
