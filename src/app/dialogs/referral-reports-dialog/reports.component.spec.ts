import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportsComponentModal } from './reports.component';

describe('ReportsComponentModal', () => {
  let component: ReportsComponentModal;
  let fixture: ComponentFixture<ReportsComponentModal>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReportsComponentModal]
    });
    fixture = TestBed.createComponent(ReportsComponentModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
