import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
// import { TimeoutService } from '@services/timeout.service';
import { CreateUserComponent } from 'src/app/dialogs/create-admin-user-dialog/create-user.component';
import { AdminUsersComponent } from '../admin-users/admin-users.component';
import { MainuserSponsordetailsComponent } from 'src/app/dialogs/sponsorcode-details-dialog/mainuser-sponsordetails.component';
import { MainuserCashbackDetailsComponent } from 'src/app/dialogs/incentive-details-dialog/mainuser-cashback-details.component';
import { environment } from '@environments/environment';
// import { SessionTimerService } from '@services/timeout.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  remainingTime: number = 0;
  adminStatus: any;
  showPopup = false;

  constructor(
    // private timeoutService: SessionTimerService, 
    public dialog: MatDialog,private router: Router, private restapi: RestapiService, private sessionService: SessionService) { 
    this.adminStatus = this.sessionService.getItemFromSession(Resources.SessionStorageKeys.Admin)

  }

  minutes = 0;
    seconds = 0;
    display = true;
    private sub!: Subscription;
  
    // constructor(private timeoutService: SessionTimerService) {}
  
    // ngOnInit(): void {
      
    // }
  
    


  ngOnInit(): void {


    // this.sub = this.timeoutService.timeLeft$.subscribe((t) => {
    //   this.minutes = Math.floor(t / 60);
    //   this.seconds = t % 60;
    // });

    // const wasRefreshed = !!performance.getEntriesByType('navigation')
    //   .find((nav: any) => nav.type === 'reload');

    // this.timeoutService.checkStoredTime();

    // if (wasRefreshed && sessionStorage.getItem('timeLeft')) {
    //   this.showPopup = true;
    // } else {
    //   this.timeoutService.startTimer();
    // }
    // this.timeoutService.startTimer();

  }

  // stay(): void {
  //   this.showPopup = false;
  //   this.timeoutService.startTimer();
  // }

  // logout(): void {
  //   this.timeoutService.logoutUser();
  // }


  openCreateuserPopup(){
    const dialogRef = this.dialog.open(CreateUserComponent, {
      width: window.innerWidth <= 767 ? '95vw' : '650px',
      autoFocus: false,
      disableClose: true,
    });
    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
      if(result){

      }
    });
  }

  openUserstable(){
    const dialogRef = this.dialog.open(AdminUsersComponent, {
      // width: window.innerWidth <= 767 ? '95vw' : '650px',
      autoFocus: false,
      disableClose: true,
    });
    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
      if(result){

      }
    });
  }

  openSponsorDetails(){
    const dialogRef = this.dialog.open(MainuserSponsordetailsComponent, {
      // width: window.innerWidth <= 767 ? '95vw' : '650px',
      autoFocus: false,
      disableClose: true,
    });
    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
      if(result){

      }
    });
  }

  openCashbackDetails(){
    const dialogRef = this.dialog.open(MainuserCashbackDetailsComponent, {
      width: window.innerWidth <= 767 ? '95vw' : '850px',
      height: window.innerWidth <= 767 ? '95vh' : '500px',
      autoFocus: false,
      disableClose: false,
    });
    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
      if(result){

      }
    });
  }

  frontend() {
    window.open(`${environment.ui}`, "_blank")
  }

  changePassword() {
    this.router.navigate(['/dashboard/settings'])
    // this.changePasswordS = true

  }
  settings() {
    this.router.navigate(['/dashboard/settings'])

    // this.stepSettings = true;
  }

  dashboard() {
    this.router.navigate(['dashboard'])
  }

  ngOnDestroy(): void {
    // this.sub.unsubscribe();
  }
}
