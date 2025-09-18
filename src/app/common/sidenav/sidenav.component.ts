import { Component, EventEmitter, Output } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import Utils from '@constants/utils';
import { SessionService } from '@services/session.service';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.scss'],
})
export class SidenavComponent {
  stepSettings: any;
  settingslist: string;
  @Output() myOutput: EventEmitter<string> = new EventEmitter();
  stepabout: boolean;
  stepfeedback: boolean;
  stepmembership: boolean;
  stepsupport: boolean;
  steppayment: boolean;
  stepdashboard: boolean;
  stepapproval: boolean;
  stepStories: boolean;
  stepbackup: boolean
  stepearnings: boolean;
  stepprofiles: boolean;
  stepreports: boolean;

  adminStatus: any;
  stepCoupens: boolean;
  isLoading: boolean;
  stepreportspayout: boolean;
  stepreportsblock: boolean;
  stepdeleteProfiles: boolean;
  // @ViewChild('accordionItem6', { static: true }) accordionItem6: CdkAccordionItem;

  constructor(private router: Router, private sessionService: SessionService, private snackbar: MatSnackBar) {

    this.adminStatus = this.sessionService.getItemFromSession(Resources.SessionStorageKeys.Admin)
    console.log(window.location);
    if (window.location.pathname == '/dashboard/about') {
      this.stepabout = true;
    } else if (window.location.pathname == '/dashboard/settings') {
      this.stepSettings = true;
    } else if (window.location.pathname == '/dashboard') {
      this.stepdashboard = true;
    } else if (window.location.pathname == '/dashboard/payment-gateway') {
      this.steppayment = true;
    } else if (window.location.pathname == '/dashboard/admin-support') {
      this.stepsupport = true;
    } else if (window.location.pathname == '/dashboard/membership') {
      this.stepmembership = true;
    } else if (window.location.pathname == '/dashboard/feedback') {
      // this.accordionItem6.toggle();

      this.stepfeedback = true;
    } else if (window.location.pathname == '/dashboard/approval') {
      this.stepapproval = true;
    } else if (window.location.pathname == '/dashboard/success-stories') {
      this.stepStories = true;
    }else if (window.location.pathname == '/dashboard/earnings') {
      this.stepearnings = true;
    }else if (window.location.pathname == '/dashboard/profiles') {
      this.stepprofiles = true;
    }else if (window.location.pathname == '/dashboard/reports') {
      this.stepreports = true;
    }else if (window.location.pathname == '/dashboard/payout-reports') {
      this.stepreportspayout = true;
    }else if (window.location.pathname == '/dashboard/coupens-and-offers') {
      this.stepCoupens = true;
    }else if (window.location.pathname == '/dashboard/report-block') {
      this.stepreportsblock = true;
    }

    else if (window.location.pathname == '/dashboard/delete-profiles') {
      this.stepdeleteProfiles = true;
    }


  }

  reportBlock(){
    this.router.navigate(['dashboard/report-block']);

  }

  dashboard() {
    this.router.navigate(['dashboard']);
  }

  earnings(){
    this.router.navigate(['dashboard/earnings']);

    
  }


  profiles(){
    this.router.navigate(['dashboard/profiles']);

  }


  dbbackup(){
    this.isLoading = true;

    setTimeout(() => {
    this.isLoading = false;
        Utils.showSuccessSnackBar(this.snackbar, 'Database backup completed', 5000);
      
    }, 3000);
  }

  reports(){
    this.router.navigate(['dashboard/reports']);

  }

  reportsPayout(){
    this.router.navigate(['dashboard/payout-reports']);

  }
  about() {
    if (window.location.pathname == '/dashboard/about') {
      setTimeout(() => {
        this.stepabout = true;
      }, 500);
    }
    this.router.navigate(['dashboard/about']);
  }
  admin() {
    this.router.navigate(['dashboard/admin-support']);
  }

  stories() {
    this.router.navigate(['dashboard/success-stories']);
  }

  coupens(){
    this.router.navigate(['dashboard/coupens-and-offers']);

  }

  approval() {
    this.settingslist = 'photo';
    this.myOutput.emit(this.settingslist);
    this.router.navigate(['dashboard/approval']);
  }
  eduapp() {
    this.settingslist = 'edu';
    this.myOutput.emit(this.settingslist);
    this.router.navigate(['dashboard/approval']);
  }
  govapp() {
    this.settingslist = 'gov';
    this.myOutput.emit(this.settingslist);
    this.router.navigate(['dashboard/approval']);
  }
  ssapp() {
    this.settingslist = 'salary';
    this.myOutput.emit(this.settingslist);
    this.router.navigate(['dashboard/approval']);
  }

  feedback() {
    this.settingslist = 'feedback';
    this.myOutput.emit(this.settingslist);
    this.router.navigate(['dashboard/feedback']);
  }
  contactUs() {
    this.settingslist = 'contact';
    this.myOutput.emit(this.settingslist);
    this.router.navigate(['dashboard/feedback']);
  }

  membership() {
    this.settingslist = 'plans';
    this.myOutput.emit(this.settingslist);
    this.router.navigate(['dashboard/membership']);
  }
  promotionplan() {
    this.settingslist = 'approvedplans';
    this.myOutput.emit(this.settingslist);
    this.router.navigate(['dashboard/membership']);
  }

  payment() {
    this.settingslist = 'allpayment';
    this.myOutput.emit(this.settingslist);
    this.router.navigate(['dashboard/payment-gateway']);
  }

  offPayment() {
    this.settingslist = 'offline';
    this.myOutput.emit(this.settingslist);
    this.router.navigate(['dashboard/payment-gateway']);
  }
  scanPay() {
    this.settingslist = 'scan';
    this.myOutput.emit(this.settingslist);
    this.router.navigate(['dashboard/payment-gateway']);
  }

  settings() {
    this.settingslist = 'basic';
    this.myOutput.emit(this.settingslist);

    this.router.navigate(['dashboard/settings']);
  }
  logo() {
    setTimeout(() => {
      this.stepSettings = true;
    }, 500);
    this.settingslist = 'logo';
    this.myOutput.emit(this.settingslist);

    this.router.navigate(['dashboard/settings']);
  }
  changepass() {
    this.settingslist = 'password';
    this.myOutput.emit(this.settingslist);

    this.router.navigate(['dashboard/settings']);
  }
  images() {
    this.settingslist = 'images';
    this.myOutput.emit(this.settingslist);

    this.router.navigate(['dashboard/settings']);
  }
  emailsettings() {
    this.settingslist = 'email';
    this.myOutput.emit(this.settingslist);

    this.router.navigate(['dashboard/settings']);
  }
  socialmedia() {
    this.settingslist = 'socialmedia';
    this.myOutput.emit(this.settingslist);

    this.router.navigate(['dashboard/settings']);
  }

  deleteprofile(){
    this.router.navigate(['dashboard/delete-profiles']);

  }
}
