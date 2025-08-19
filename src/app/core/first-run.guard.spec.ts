import { TestBed } from '@angular/core/testing';

import { FirstRunGuard } from './first-run.guard';

describe('FirstRunGuard', () => {
  let service: FirstRunGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FirstRunGuard);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
