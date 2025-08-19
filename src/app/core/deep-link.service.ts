import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { CheckoutService } from './checkout.service';
import { App } from '@capacitor/app';

@Injectable({
  providedIn: 'root'
})
export class DeepLinkService {
  private started = false;

  constructor(private router: Router, private checkout: CheckoutService) {}

  start() {
    if (this.started) {
      return;
    } 

    this.started = true;

    App.addListener('appUrlOpen', async ({ url }) => {
      try {
        const u = new URL(url);
        if (u.protocol !== 'myapp:') {
          return;
        }

        // Always close the checkout sheet first
        await this.checkout.closeCheckoutViewIfOpen();

        if (u.host === 'success') {
          const sid = u.searchParams.get('sid');
          // TODO: exchange for tokens
        }
      } catch {
        // swallow
      }
    })
  }
  
}
