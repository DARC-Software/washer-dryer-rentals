import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeliverySlotPage } from './delivery-slot.page';

describe('DeliverySlotPage', () => {
  let component: DeliverySlotPage;
  let fixture: ComponentFixture<DeliverySlotPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DeliverySlotPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
