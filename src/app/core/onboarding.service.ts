import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

const KEY = 'hasOnboarded';

@Injectable({
  providedIn: 'root'
})
export class OnboardingService {
  async hasOnboarded(): Promise<boolean> {
    const { value } = await Preferences.get({ key: KEY });
    return value === 'true';
  }
  async setOnboarded(): Promise<void> {
    await Preferences.set({ key: KEY, value: 'true'});
  }
  async reset(): Promise<void> {
    await Preferences.remove({ key: KEY });
  }
}
