import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembershipplansComponent } from './membershipplans.component';

describe('MembershipplansComponent', () => {
  let component: MembershipplansComponent;
  let fixture: ComponentFixture<MembershipplansComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MembershipplansComponent]
    });
    fixture = TestBed.createComponent(MembershipplansComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
