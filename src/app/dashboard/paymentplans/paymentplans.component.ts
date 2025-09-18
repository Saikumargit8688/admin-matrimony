import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import { SessionService } from '@services/session.service';
import { PaymentPopupComponent } from 'src/app/dialogs/payment-dialog-NA/payment-popup.component';

@Component({
  selector: 'app-paymentplans',
  templateUrl: './paymentplans.component.html',
  styleUrls: ['./paymentplans.component.scss']
})
export class PaymentplansComponent {
  allpaymentsData = [];
  qrData = [];
  offlineData = [];
  allPayments: boolean;
  offlinepayments: boolean;
  scanpayments: boolean;
  selectedRows: any;
  selectedScan: any;
  selectedoffline: any;
  selectedall: any;
  adminStatus: any;
  constructor(private router: Router, public dialog: MatDialog, private sessionService: SessionService) {
    this.allPayments = true;
    this.allpaymentsData = [
      // {
      //   "logo": "assets/images/1.jpeg",
      //   "name": "RazorPay",
      //   "status": "Approved",
      //   "email": "M12345",
      //   "description": "johndoe@example.com",
      //   "key": "2024-06-06",
      //   "salt": "2024-06-06",
      // }
    ]
    this.adminStatus = this.sessionService.getItemFromSession(Resources.SessionStorageKeys.Admin)





  }

  frontend() {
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

  dashboard() {
    this.router.navigate(['dashboard'])
  }

  GetChildData(data) {

    if (data === 'allpayment') {
      this.allPayments = true;
      this.offlinepayments = false;
      this.scanpayments = false;

      this.allpaymentsData = [
        // {
        //   "logo": "assets/images/1.jpeg",
        //   "name": "RazorPay",
        //   "status": "Approved",
        //   "email": "M12345",
        //   "description": "johndoe@example.com",
        //   "key": "2024-06-06",
        //   "salt": "2024-06-06",
        // }
      ]
    } else if (data === 'offline') {
      this.offlinepayments = true;
      this.scanpayments = false;
      this.allPayments = false;

      this.offlineData = [
        // {
        //   "edit": "Approved",
        //   "status": "M12345",
        //   "accountno": "JohnDoe",
        //   "accountname": "johndoe@example.com",
        //   "type": "2024-06-06",
        //   "ifsc": "Test",
        //   "logo": ''
        // }
      ]
    } else if (data === 'scan') {
      this.scanpayments = true;
      this.offlinepayments = false;
      this.allPayments = false;

      this.qrData = [
        // {
        //   "Edit": "Approved",
        //   "status": "M12345",
        //   "upiid": "JohnDoe",
        //   "logo": "johndoe@example.com",
        //   "qrcode": "2024-06-06",
        //   // "image": "assets/images/2.jpeg"
        // }
      ]
    }
  }

  editscan(data) {
    const dialogRef = this.dialog.open(PaymentPopupComponent, {
      data: { name: 'addnewscan', message: '', dataList: data },
      width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);

      if (result?.name === 'scan') {
        const existingFormIndex = this.qrData.findIndex(form => form.id === result.data.id);
        console.log(existingFormIndex);
        if (existingFormIndex !== -1) {
          // Update the existing form data
          this.qrData[existingFormIndex] = {
            ...this.qrData[existingFormIndex],
            upiid: result?.data?.upiid,
            logo: result?.data?.logo,
            qr: result?.data?.qr,
            status: result?.data?.status,
            id: result?.data?.id,
          };
        } else {
          // Create a new form data entry
          result = {
            upiid: result?.data?.upiid,
            logo: result?.data?.logo,
            qr: result?.data?.qr,
            status: result?.data?.status,
            id: result?.data?.id,
          };
          this.qrData.push(result)
          console.log(this.qrData);
        }
        // this.qrData.push(result?.data)

        // console.log(this.offlineData);
      }

    });
  }

  editoffline(data) {
    const dialogRef = this.dialog.open(PaymentPopupComponent, {
      data: { name: 'addnewoffline', message: '', dataList: data },
      width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe(result => {
      // console.log(`Dialog result: ${result}`);

      console.log(result);
      if (result?.name === 'offline') {
        const existingFormIndex = this.offlineData.findIndex(form => form.id === result.data.id);
        console.log(existingFormIndex);
        if (existingFormIndex !== -1) {
          // Update the existing form data
          this.offlineData[existingFormIndex] = {
            ...this.offlineData[existingFormIndex],
            accountname: result?.data?.accountname,
            accountno: result?.data?.accountno,
            acconttype: result?.data?.acconttype,
            accountifsc: result?.data?.accountifsc,
            bankimage: result?.data?.bankimage,
            status: result?.data?.status,

            id: result?.data?.id,
          };
        } else {
          // Create a new form data entry
          result = {
            accountname: result?.data?.accountname,
            accountno: result?.data?.accountno,
            acconttype: result?.data?.acconttype,
            accountifsc: result?.data?.accountifsc,
            bankimage: result?.data?.bankimage,
            status: result?.data?.status,

            id: result?.data?.id,
          };
          this.offlineData.push(result)
          console.log(this.offlineData);
        }
        // this.offlineData.push(result?.data)

        // console.log(this.offlineData);
      }

    });
  }


  addnewOffline() {
    const dialogRef = this.dialog.open(PaymentPopupComponent, {
      data: { name: 'addnewoffline', message: '', dataList: '' },
      width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);

      if (result?.name === 'offline') {
        this.offlineData.push(result?.data)

        console.log(this.offlineData);
      }

    });
  }

  selectItemScan(data) {

    console.log(data);
    this.selectedScan = data
  }
  selectItemOffline(data) {

    console.log(data);
    this.selectedoffline = data
  }


  selectItemAll(data) {

    console.log(data);
    this.selectedall = data
  }

  removeSelectedItemScan() {
    // if (this.selectedScan !== null) {
    //   this.qrData.splice(this.selectedScan, 1);
    //   this.selectedScan = null;
    //   // this.clearForm();
    //   console.log('Item removed. Updated data:', this.offlineData);
    // } else {
    //   console.log('No item selected.');
    // }

    // deletePlanById() {
    // }
    this.qrData = this.qrData.filter(plan => plan.id !== this.selectedScan?.id);

  }

  removeSelectedItemOffline() {
    // if (this.selectedoffline !== null) {
    //   this.offlineData.splice(this.selectedoffline, 1);
    //   this.selectedoffline = null;
    //   // this.clearForm();
    //   console.log('Item removed. Updated data:', this.offlineData);
    // } else {
    //   console.log('No item selected.');
    // }
    this.offlineData = this.offlineData.filter(plan => plan.id !== this.selectedoffline?.id);


  }

  deleteAllPAyments(){
    this.allpaymentsData = this.allpaymentsData.filter(plan => plan.id !== this.selectedall?.id);

  }
  addnewscan() {
    const dialogRef = this.dialog.open(PaymentPopupComponent, {
      data: { name: 'addnewscan', message: '', dataList: '' },
      width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
      if (result?.name === 'scan') {
        this.qrData.push(result?.data)
      }

    });
  }
  addnewAll() {
    const dialogRef = this.dialog.open(PaymentPopupComponent, {
      data: { name: 'addall', message: '', dataList: '' },
      width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
      console.log(result);
      if (result?.name === 'addall') {
        this.allpaymentsData.push(result?.data)
      }
    });
  }

  deleteOffline() { }
  approveOffline() { }

  deletescan() { }
  approvescan() { }



  edit(data) {
    const dialogRef = this.dialog.open(PaymentPopupComponent, {
      data: { name: 'referralDetails', message: 'Please find the referral details in your matrimony account.', dataList: '' },
      width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);

    });
  }

}
