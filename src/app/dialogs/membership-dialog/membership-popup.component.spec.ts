import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembershipPopupComponent } from './membership-popup.component';

describe('MembershipPopupComponent', () => {
  let component: MembershipPopupComponent;
  let fixture: ComponentFixture<MembershipPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MembershipPopupComponent]
    });
    fixture = TestBed.createComponent(MembershipPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
