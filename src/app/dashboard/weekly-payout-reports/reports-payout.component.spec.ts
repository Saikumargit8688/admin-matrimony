import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportsPayoutComponent } from './reports-payout.component';

describe('ReportsPayoutComponent', () => {
  let component: ReportsPayoutComponent;
  let fixture: ComponentFixture<ReportsPayoutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReportsPayoutComponent]
    });
    fixture = TestBed.createComponent(ReportsPayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
