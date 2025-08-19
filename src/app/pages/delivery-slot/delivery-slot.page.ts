import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonBackButton, IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonLabel, IonDatetime, IonList, IonRadioGroup, IonRadio, IonButton, IonButtons } from '@ionic/angular/standalone';
import { ActivatedRoute, Router } from '@angular/router';
import { CheckoutDraftService } from 'src/app/core/checkout-draft.service';

interface TimeWindow {
  label: string;
  value: string;
}

@Component({
  selector: 'app-delivery-slot',
  templateUrl: './delivery-slot.page.html',
  styleUrls: ['./delivery-slot.page.scss'],
  standalone: true,
  imports: [IonButtons, IonButton, IonRadio, IonRadioGroup, IonDatetime, IonItem, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonLabel, IonList, IonBackButton]
})
export class DeliverySlotPage implements OnInit {
  planId = '';
  selectedDate: string | null = null;
  selectedTimeWindow: string | null = null;
  timeWindows: TimeWindow[] = [];

  constructor(private route: ActivatedRoute, private router: Router, private draft: CheckoutDraftService) {}

  async ngOnInit() {
    this.planId = this.route.snapshot.queryParamMap.get('planId') || '';
    await this.draft.load();
    if (this.planId) {
      await this.draft.set({ planId: this.planId });
    }
  }

  onDateChange() {
    // For now, mock 3 windows = later, fetch from API based on date
    this.timeWindows = [
      { label: '8:00 AM - 12:00 PM', value: '8-12' },
      { label: '12:00 PM - 4:00 PM', value: '12-4' },
      { label: '4:00 PM - 8:00 PM', value: '4-8' },
    ];
  }

  async continueToPayment() {
    await this.draft.set({
      deliveryDate: this.selectedDate || undefined,
      deliveryWindow: this.selectedTimeWindow || undefined,
    });

    this.router.navigate(['/address']);
  }





}
