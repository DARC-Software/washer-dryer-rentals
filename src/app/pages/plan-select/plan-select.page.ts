import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButtons, IonBackButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { OnboardingService } from 'src/app/core/onboarding.service';

interface Plan {
  id: string;
  name: string;
  price: number;
  features: string[];
}

@Component({
  selector: 'app-plan-select',
  templateUrl: './plan-select.page.html',
  styleUrls: ['./plan-select.page.scss'],
  standalone: true,
  imports: [IonButtons, IonCardContent, IonCardSubtitle, IonCardTitle, IonCardHeader, IonCard, IonCol, IonRow, IonGrid, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonBackButton]
})
export class PlanSelectPage {
    plans: Plan[] = [
    {
      id: 'washer_dryer',
      name: 'Washer/Dryer',
      price: 65,
      features: [
        'Monthly rental',
        'Free delivery & installation',
        'Free pickup when done',
      ],
    },
    {
      id: 'washer_only',
      name: 'Washer',
      price: 35,
      features: [
        'Monthly rental',
        'Free delivery & installation',
        'Free pickup when done',
      ],
    },
    {
      id: 'dryer_only',
      name: 'Dryer',
      price: 35,
      features: [
        'Monthly rental',
        'Free delivery & installation',
        'Free pickup when done',
      ],
    },
  ];

  constructor(private router: Router, private onboarded: OnboardingService) {}

  async back() {
    await this.onboarded.reset();
  }

  selectPlan(plan: Plan) {
    // For now, just pass planId in query params to delivery slot page
    this.router.navigate(['/delivery-slot'], {
      queryParams: { planId: plan.id },
    });
  }
}
