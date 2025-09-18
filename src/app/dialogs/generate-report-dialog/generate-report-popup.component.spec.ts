import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenerateReportPopupComponent } from './generate-report-popup.component';

describe('GenerateReportPopupComponent', () => {
  let component: GenerateReportPopupComponent;
  let fixture: ComponentFixture<GenerateReportPopupComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GenerateReportPopupComponent]
    });
    fixture = TestBed.createComponent(GenerateReportPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
