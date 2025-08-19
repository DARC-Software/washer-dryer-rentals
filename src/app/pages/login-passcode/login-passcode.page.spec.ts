import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginPasscodePage } from './login-passcode.page';

describe('LoginPasscodePage', () => {
  let component: LoginPasscodePage;
  let fixture: ComponentFixture<LoginPasscodePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginPasscodePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
