import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoupensPopupComponent } from './coupens-popup.component';

describe('CoupensPopupComponent', () => {
  let component: CoupensPopupComponent;
  let fixture: ComponentFixture<CoupensPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CoupensPopupComponent]
    });
    fixture = TestBed.createComponent(CoupensPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
