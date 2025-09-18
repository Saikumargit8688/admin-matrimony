import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MainuserSponsordetailsComponent } from './mainuser-sponsordetails.component';

describe('MainuserSponsordetailsComponent', () => {
  let component: MainuserSponsordetailsComponent;
  let fixture: ComponentFixture<MainuserSponsordetailsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MainuserSponsordetailsComponent]
    });
    fixture = TestBed.createComponent(MainuserSponsordetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
