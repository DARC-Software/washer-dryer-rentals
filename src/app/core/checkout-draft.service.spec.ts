import { TestBed } from '@angular/core/testing';

import { CheckoutDraftService } from './checkout-draft.service';

describe('CheckoutDraft', () => {
  let service: CheckoutDraftService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CheckoutDraftService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
