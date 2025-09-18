import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfilesIncomeComponent } from './profiles-income.component';

describe('ProfilesIncomeComponent', () => {
  let component: ProfilesIncomeComponent;
  let fixture: ComponentFixture<ProfilesIncomeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProfilesIncomeComponent]
    });
    fixture = TestBed.createComponent(ProfilesIncomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
