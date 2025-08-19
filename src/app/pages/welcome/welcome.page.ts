import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { OnboardingService } from 'src/app/core/onboarding.service';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.page.html',
  styleUrls: ['./welcome.page.scss'],
  standalone: true,
  imports: [IonButton, IonContent, CommonModule, FormsModule]
})
export class WelcomePage {
  
  constructor(private router: Router, private onboarding: OnboardingService) { }

  async onRentNow() {
    await this.onboarding.setOnboarded();
    this.router.navigateByUrl('/plan', { replaceUrl: true });
  }

  async onLogin() {
    await this.onboarding.setOnboarded();
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }

}
