import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import { SessionService } from '@services/session.service';
import { SupportPopupComponent } from 'src/app/dialogs/support-popup-NA/support-popup.component';

@Component({
  selector: 'app-supporttickets',
  templateUrl: './supporttickets.component.html',
  styleUrls: ['./supporttickets.component.scss']
})
export class SupportticketsComponent {
  supportList = [];
  adminStatus: any;

  constructor(private router: Router, public dialog: MatDialog, private sessionService: SessionService) {
    this.adminStatus = this.sessionService.getItemFromSession(Resources.SessionStorageKeys.Admin)

  }
  
  frontend(){
    window.open('https://www.indiaweddings.in/', "_blank")
  }

  changePassword() {
    this.router.navigate(['/dashboard/settings'])
    // this.changePasswordS = true

  }
  settings() {
    this.router.navigate(['/dashboard/settings'])

    // this.stepSettings = true;
  }

  dashboard(){
    this.router.navigate(['dashboard'])
  }

  addnewTicket(){
    const dialogRef = this.dialog.open(SupportPopupComponent, {
      data: { name: 'addsupport', message: '', dataList: '' },
      width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);

      if(result){
        this.supportList.push(result?.data)
      }

    });
  }
}
