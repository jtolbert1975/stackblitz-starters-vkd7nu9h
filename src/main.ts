import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { RootComponent } from './app/root/root';
import { TransactionTable } from './app/transaction-table/transaction-table';
import { TransactionDetails } from './app/transaction-details/transaction-details';

bootstrapApplication(RootComponent, {
  providers: [
    provideRouter([
      { path: '', component: TransactionTable },
      { path: 'transactions/:id', component: TransactionDetails }
    ])
  ]
});
