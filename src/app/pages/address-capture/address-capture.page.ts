import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { IonSelect, IonSelectOption } from '@ionic/angular/standalone';
import { Address, CheckoutDraftService } from 'src/app/core/checkout-draft.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-address-capture',
  templateUrl: './address-capture.page.html',
  styleUrls: ['./address-capture.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class AddressCapturePage implements OnInit {
  model: Address = { line1: '', city: '', state: '', postalCode: '' };
  states = [
    'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
    'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
    'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'
  ];

  constructor(private draft: CheckoutDraftService, private router: Router) { }

  async ngOnInit() {
    const d = await this.draft.load();
    if (d.address) this.model = { ...d.address };
  }

  normalizeZip() {
    // Keep digits only and allow ZIP+4 as 12345 or 12345-6789
    const digits = this.model.postalCode.replace(/\D/g, '').slice(0, 9);
    this.model.postalCode = digits.length > 5 ? `${digits.slice(0,5)}-${digits.slice(5)}` : digits;
  }

  isValid(): boolean {
    return (
      !!this.model.line1 &&
      !!this.model.city &&
      !!this.model.state &&
      /^\d{5}(-\d{4})?$/.test(this.model.postalCode)
    );
  }
  
  async submit() {
    await this.draft.set({
      address: this.model
    });
    this.router.navigate(['/payment']);
  }
}
