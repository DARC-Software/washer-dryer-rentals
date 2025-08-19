import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { OnboardingService } from './onboarding.service';

export const firstRunRedirectGuard: CanActivateFn = async () => {
  const onboarding = inject(OnboardingService);
  const router = inject(Router);
  const onboarded = await onboarding.hasOnboarded();
  if (!onboarded) {
    return router.createUrlTree(['/welcome']);
  }
  return true;
};

export const blockWelcomeIfOnboardedGuard: CanActivateFn = async () => {
  const onboarding = inject(OnboardingService);
  const router = inject(Router);
  const onboarded = await onboarding.hasOnboarded();
  if (onboarded) {
    return router.createUrlTree(['/home']);
  }
  return true;
};
