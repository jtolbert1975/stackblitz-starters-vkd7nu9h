import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { BillingService } from '../../billing/billing.service';
import { CommonModule } from '@angular/common';
import { Transaction } from '../../billing/models/transaction.model';

@Component({
  selector: 'app-transaction-table',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './transaction-table.html',
  styleUrls: ['./transaction-table.css'],
})
export class TransactionTable implements OnInit {
  private filterSubject = new Subject<{ status: string; category: string }>();
  searchControl = new FormControl('');
  allTransactions: Transaction[] = [];
  loading = false;
  transactions: Transaction[] = [];
  sortDirection: 'asc' | 'desc' = 'asc';
  statusOptions = ['Successful', 'Failed', 'Pending'];
  categoryOptions = [
    'Add-ons',
    'API',
    'Domain',
    'License',
    'Security',
    'Services',
    'Software',
    'Storage',
    'Subscription',
    'Support',
  ];

  selectedStatus: string = '';
  selectedCategory: string = '';

  constructor(private billingService: BillingService, private router: Router) {}

  ngOnInit(): void {
    this.fetchTransactions(); // initial load

    this.filterSubject
      .pipe(
        debounceTime(300) // wait 300ms after last change
      )
      .subscribe((filters) => {
        this.billingService.getTransactions(filters).subscribe((data) => {
          this.transactions = data;
        });
      });

    // Initial load
    this.filterSubject.next({ status: '', category: '' });

    // Debounced search
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300), // wait 300ms after user stops typing
        distinctUntilChanged(), // only emit if value changed
        switchMap((term) => this.billingService.searchTransactions(term || '')) // call your service
      )
      .subscribe((data) => {
        this.transactions = data;
      });
  }

  fetchTransactions(): void {
    this.loading = true;

    const filters = {
      status: this.selectedStatus.trim() || undefined,
      category: this.selectedCategory.trim() || undefined,
    };

    this.billingService.getTransactions(filters).subscribe(
      (data) => {
        this.transactions = data;
        this.loading = false;
        if (this.isFilterEmpty(filters)) {
          this.allTransactions = data;
        }
      },
      (error) => {
        console.error('Error fetching transactions:', error);
        this.loading = false;
      }
    );
  }

  sortByDate(): void {
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';

    this.transactions.sort((a, b) => {
      const dateA = new Date(a.date).getTime();
      const dateB = new Date(b.date).getTime();
      return this.sortDirection === 'asc' ? dateA - dateB : dateB - dateA;
    });
  }

  onFilterChange(): void {
    this.filterSubject.next({
      status: this.selectedStatus.trim(),
      category: this.selectedCategory.trim(),
    });
  }

  private isFilterEmpty(filters?: { status?: string; category?: string }): boolean {
    return !filters || (!filters.status?.trim() && !filters.category?.trim());
  }

  viewTransaction(id: string): void {
    this.router.navigate(['/transactions', id]);
  }
}
