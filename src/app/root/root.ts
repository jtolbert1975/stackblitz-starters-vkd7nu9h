import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <h1 class="text-3xl font-bold underline">Billing History</h1>
    <div class="search-bar"></div>
    <div class="table-container overflow-x-auto">
      <router-outlet></router-outlet>
    </div>
  `,
})
export class RootComponent {}
