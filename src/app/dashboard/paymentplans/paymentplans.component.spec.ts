import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentplansComponent } from './paymentplans.component';

describe('PaymentplansComponent', () => {
  let component: PaymentplansComponent;
  let fixture: ComponentFixture<PaymentplansComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PaymentplansComponent]
    });
    fixture = TestBed.createComponent(PaymentplansComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
