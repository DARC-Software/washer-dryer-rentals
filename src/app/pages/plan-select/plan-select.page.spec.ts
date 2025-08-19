import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlanSelectPage } from './plan-select.page';

describe('PlanSelectPage', () => {
  let component: PlanSelectPage;
  let fixture: ComponentFixture<PlanSelectPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PlanSelectPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
