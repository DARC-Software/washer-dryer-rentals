import { Injectable } from '@angular/core';
import { CheckoutDraftService } from './checkout-draft.service';
import { environment } from '../../environments/environment';
import { Browser } from '@capacitor/browser';

@Injectable({
  providedIn: 'root'
})
export class CheckoutService {
  constructor(private draft: CheckoutDraftService) {}

  /**
   * Creates a Stripe Checkout Session and opens it in the in-app browser.
   * Backend should return: { url: string } for the session.
   */
  async startCheckout() {
    const data = await this.draft.load();
    if (!data.planId || !data.deliveryDate || !data.deliveryWindow || !data.address) {
      throw new Error('Checkout info incomplete');
    }

    const res = await fetch(`${environment.apiBase}/checkout/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // Include any auth headers if user signed in already
      body: JSON.stringify({
        planId: data.planId,
        deliveryDate: data.deliveryDate,
        deliveryWindow: data.deliveryWindow,
        address: data.address,
        // Optionally include email/phone if you want Checkout to collect it:
        // customerEmail, customerPhone
        // Your backend will set success_url = "myapp://success?sid={CHECKOUT_SESSION_ID}"
        // and cancel_url = "myapp://cancel"
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`Failed to create checkout session: ${text}`);
    }

    const { url } = await res.json();
    await Browser.open({ url, presentationStyle: 'popover' }); // iOS shows a sheet; Android full-screen
  }

  async closeCheckoutViewIfOpen() {
    try {
      await Browser.close();
    } catch {
      /* Ignore */
    }
  }
  
}
