import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonItem, IonInput, IonButton } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-passcode',
  templateUrl: './login-passcode.page.html',
  styleUrls: ['./login-passcode.page.scss'],
  standalone: true,
  imports: [IonInput, IonItem, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule, IonButton]
})
export class LoginPasscodePage {
  code = '';

  constructor(private router: Router) { }
  
  onInput() {
    // keep only digits
    this.code = this.code.replace(/\D/g, '').slice(0, 6);
  }

  submit() {
    // TODO: replace with real API verification
    // For now, accept any 6 digits and route to home
    this.router.navigateByUrl('/home', { replaceUrl: true });
  }
  
  forgot() {
    // TODO: route to email/phone recovery in later step
    // Temporarily just go back to welcome
    this.router.navigateByUrl('/welcome');
  }
}
