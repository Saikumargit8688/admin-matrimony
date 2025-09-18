import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReferredMmbersComponent } from './referred-mmbers.component';

describe('ReferredMmbersComponent', () => {
  let component: ReferredMmbersComponent;
  let fixture: ComponentFixture<ReferredMmbersComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReferredMmbersComponent]
    });
    fixture = TestBed.createComponent(ReferredMmbersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
