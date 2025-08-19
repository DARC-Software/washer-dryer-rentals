import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { CheckoutDraftService } from 'src/app/core/checkout-draft.service';
import { CheckoutService } from 'src/app/core/checkout.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.page.html',
  styleUrls: ['./payment.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class PaymentPage implements OnInit, OnDestroy {
  loading = false;
  summary: any;
  
  constructor(
    private draft: CheckoutDraftService,
    private checkout: CheckoutService,
    private router: Router,
    private toast: ToastController
  ) { }

  async ngOnInit() {
    const d = await this.draft.load();
    // Minimal plan labeling (same IDs we used earlier)
    const planMap: Record<string, string> = {
      'washer_dryer': 'Washer + Dryer',
      'washer_only': 'Washer Only',
      'dryer_only': 'Dryer Only',
    };

    const date = d.deliveryDate ? new Date(d.deliveryDate) : null;
    const deliveryDateReadable = date ? date.toLocaleDateString() : '';

    this.summary = d.planId && d.deliveryWindow && d.address ? {
      planLabel: planMap[d.planId] ?? d.planId,
      deliveryWindow: d.deliveryWindow,
      deliveryDateReadable,
      address: d.address
    } : null;

    if (!this.summary) {
      const t = await this.toast.create({ message: 'Missing info. Please pick a plan, slot, and address.', duration: 2500 });
      t.present();
      this.router.navigateByUrl('/rent', { replaceUrl: true });
    }
  }

  async pay() {
    this.loading = true;
    try {
      await this.checkout.startCheckout();
    } catch (e: any) {
      const t = await this.toast.create({ message: e.message ?? 'Failed to start checkout', duration: 2500, color: 'danger' });
      t.present();
      this.loading = false;
    }
  }

  back() {
    this.router.navigateByUrl('/address');
  }

  async ngOnDestroy() {
    // Ensure the Browser sheet is closed if user navigates away
    await this.checkout.closeCheckoutViewIfOpen();
  }
}
