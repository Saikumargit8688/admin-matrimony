import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupportticketsComponent } from './supporttickets.component';

describe('SupportticketsComponent', () => {
  let component: SupportticketsComponent;
  let fixture: ComponentFixture<SupportticketsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SupportticketsComponent]
    });
    fixture = TestBed.createComponent(SupportticketsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
