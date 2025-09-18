import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SuccessstoryPopupComponent } from './successstory-popup.component';

describe('SuccessstoryPopupComponent', () => {
  let component: SuccessstoryPopupComponent;
  let fixture: ComponentFixture<SuccessstoryPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SuccessstoryPopupComponent]
    });
    fixture = TestBed.createComponent(SuccessstoryPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
