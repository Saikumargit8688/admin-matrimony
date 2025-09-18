import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import Resources from '@constants/resourses';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
import { IdleService } from '@services/timeout.service';
import jwtEncode from 'jwt-encode';
import { SessionWarningComponent } from './dialogs/session-warning/session-warning.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'matrimonyAdmin';

  private secretKey: string = 'Kriya$321';
  // restapi: any;
  paymentDue: boolean;
  duedate: any;

  constructor(private dialog: MatDialog,private sessionService: SessionService, private restapi: RestapiService, private idleService: IdleService){
    const input = []
    // this.getStatusAPI();
  
  console.log('this.encode({ customerId: input  })',this.encode({ customerId: input  }));
  this.sessionService.setItemIntoSession(Resources.SessionStorageKeys.ApiAccessToken, this.encode({ customerId: input  }))
  }

  ngOnInit() {
  //   this.idleService.idleTimeout$.subscribe(() => {
  //   const dialogRef = this.dialog.open(SessionWarningComponent, {
  //     width: '400px',
  //     disableClose: true
  //   });

  //   dialogRef.afterClosed().subscribe(result => {
  //     if (result === 'stay') {
  //       this.idleService.resetTimer();
  //     } else if (result === 'leave') {
  //       this.logout();
  //     }
  //   });
  // });

  }

  encode(payload: any): string {
    return jwtEncode(payload, this.secretKey);
  }

  getStatusAPI() {
    const cPath = "collect/logs";
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        console.log(data);

        if (data?.data === "IWA") {
          if (data?.id === "true") {
            this.paymentDue = true;
            this.duedate = data;
          } else {
            this.paymentDue = false;
          }
        }
      },
      (err) => {
        console.error(err);
        this.paymentDue = false;

        // setTimeout(() => {
        //   this.paymentDue = true;
        // }, 5000);
      }
    );
  }


  

  logout() {
    // Your logout logic here
    console.log('User logged out');
  }

}
