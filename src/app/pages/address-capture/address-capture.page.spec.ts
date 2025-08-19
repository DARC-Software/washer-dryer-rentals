import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddressCapturePage } from './address-capture.page';

describe('AddressCapturePage', () => {
  let component: AddressCapturePage;
  let fixture: ComponentFixture<AddressCapturePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AddressCapturePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
