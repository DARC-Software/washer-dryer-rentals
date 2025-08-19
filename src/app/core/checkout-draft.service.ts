import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export interface CheckoutDraft {
  planId?: string;
  deliveryDate?: string;
  deliveryWindow?: string;
  address?: Address;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  notes?: string;
}

const KEY = 'checkoutDraft';

@Injectable({
  providedIn: 'root'
})
export class CheckoutDraftService {
  private draft: CheckoutDraft = {};

  async load() {
    const { value } = await Preferences.get({ key: KEY });
    this.draft = value ? JSON.parse(value) : {};
    return  this.draft;
  }

  get(): CheckoutDraft { return this.draft };

  async set(partial: Partial<CheckoutDraft>) {
    this.draft = { ...this.draft, ...partial };
    await Preferences.set({ key: KEY, value: JSON.stringify(this.draft) });
  }

  async reset() {
    this.draft = {};
    await Preferences.remove({ key: KEY });
  }
  
}
