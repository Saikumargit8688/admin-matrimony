import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainuserCashbackDetailsComponent } from './mainuser-cashback-details.component';

describe('MainuserCashbackDetailsComponent', () => {
  let component: MainuserCashbackDetailsComponent;
  let fixture: ComponentFixture<MainuserCashbackDetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MainuserCashbackDetailsComponent]
    });
    fixture = TestBed.createComponent(MainuserCashbackDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
