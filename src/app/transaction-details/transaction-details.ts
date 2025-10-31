import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BillingService } from '../../billing/billing.service';
import { Transaction } from '../../billing/models/transaction.model';

@Component({
  selector: 'app-transaction-details',
  imports: [CommonModule],
  templateUrl: './transaction-details.html',
  styleUrl: './transaction-details.css',
})
export class TransactionDetails implements OnInit {
  transaction: Transaction | null = null;
  loading = false;

  constructor(
    private billingService: BillingService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      try {
        this.loading = true;
        this.transaction = await this.billingService.getTransactionDetails(id);
        this.loading = this.transaction ? false : true;
      } catch (error) {
        console.error('Error loading transaction:', error);
        this.loading = false;
      }
    }
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}
