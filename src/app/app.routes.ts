import { Routes } from '@angular/router';
import { blockWelcomeIfOnboardedGuard, firstRunRedirectGuard } from './core/first-run.guard';

export const routes: Routes = [
  {
    path: '',
    canActivate: [firstRunRedirectGuard],
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full'},
      {
        path: 'home',
        loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'login',
        loadComponent: () => import('./pages/login-passcode/login-passcode.page').then( m => m.LoginPasscodePage)
      },
      {
        path: 'delivery-slot',
        loadComponent: () => import('./pages/delivery-slot/delivery-slot.page').then( m => m.DeliverySlotPage)
      },
      {
        path: 'plan',
        loadComponent: () => import('./pages/plan-select/plan-select.page').then( m => m.PlanSelectPage)
      },
      {
        path: 'address',
        loadComponent: () => import('./pages/address-capture/address-capture.page').then( m => m.AddressCapturePage)
      },
      {
        path: 'payment',
        loadComponent: () => import('./pages/payment/payment.page').then( m => m.PaymentPage)
      },
    ]
  },
  {
    path: 'welcome',
    canActivate: [blockWelcomeIfOnboardedGuard],
    loadComponent: () => import('./pages/welcome/welcome.page').then( m => m.WelcomePage)
  },
  { path: '**', redirectTo: 'home' },
];
