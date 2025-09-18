import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import Utils from '@constants/utils';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
import { CoupensPopupComponent } from 'src/app/dialogs/coupens-dialog/coupens-popup.component';

@Component({
  selector: 'app-coupens',
  templateUrl: './coupens.component.html',
  styleUrls: ['./coupens.component.scss']
})
export class CoupensComponent {
  adminStatus: any;
  coupensList: any[];
  selectedData: any;
  addedCouped: any;
  isLoading: boolean;
  coupenSelected: any;
  constructor(private snackbar: MatSnackBar,private restapi: RestapiService,private router: Router, public dialog: MatDialog,private sessionService: SessionService) {
    this.adminStatus = this.sessionService.getItemFromSession(Resources.SessionStorageKeys.Admin)

    this.coupensList  = [
      // {
      //   name:'WEL10',
      //   offerPercent: '10',
      //   createdAt: new Date(),
      //   createdBy: this.adminStatus
      // },
      // {
      //   name:'WEL20',
      //   offerPercent: '20',
      //   createdAt: new Date(),
      //   createdBy: this.adminStatus
      // },
      // {
      //   name:'IW10',
      //   offerPercent: '10',
      //   createdAt: new Date(),
      //   createdBy: this.adminStatus
      // }
    ];

    this.getCoupens()
  }

  getCoupens(){
    this.isLoading  =true

    const cPath = 'vouchers';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.coupensList = data;
        this.coupensList = this.coupensList.filter(data => data.status != 'delete');

        this.isLoading  =false
      },
      (err) => {
        this.isLoading  =false
    
      }
    );
  }
  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString('en-IN', { month: 'short' }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }
  updateCoupenA(data){
    const cPath = 'vouchers';
    const bodyObj = {
      "voucherId" : this.coupenSelected?.voucherId,
      "voucherName": this.coupenSelected?.voucherName,
      "status": data
  }
    this.restapi.patchAPI(cPath, bodyObj).subscribe(
      (data) => {
        // this.coupensList = data;
        // this.isLoading  =false
    this.getCoupens()
    Utils.showSuccessSnackBar(
      this.snackbar,
      `Voucher Activated`,
      5000
    );

      },
      (err) => {
        this.isLoading  =false
    
      }
    );
  }

  updateCoupenIA(data){
    const cPath = 'vouchers';
    const bodyObj = {
      "voucherId" : this.coupenSelected?.voucherId,
      "voucherName": this.coupenSelected?.voucherName,
      "status": data
  }
    this.restapi.patchAPI(cPath, bodyObj).subscribe(
      (data) => {
        this.getCoupens()
        Utils.showSuccessSnackBar(
          this.snackbar,
          `Voucher Deactivated`,
          5000
        );
      },
      (err) => {
        this.isLoading  =false
    
      }
    );
  }

  openDialog() {
    const dialogRef = this.dialog.open(CoupensPopupComponent, {
      data: { name: 'coupens', message: '', dataList: '' },
      width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log(`Dialog result: ${result}`);
      if(result){
        this.addedCouped = result?.data
        // this.coupensList.push(result?.data)
        console.log(this.coupensList);
        this.addVoucher()
      }
      
    });
  }

  addVoucher(){
    const cPath = 'vouchers';
    const bodyObj = {
      voucherName: this.addedCouped.name,
      offerPercent: parseInt(this.addedCouped.percent),
    }
    this.restapi.postAPI(cPath, bodyObj).subscribe(
      (data) => {
        this.coupensList = data;
    this.getCoupens()

      },
      (err) => {
    
      }
    );
  }

  updateVoucher(data){
    const cPath = 'vouchers';
    const bodyObj = {
      status: 'delete',
      voucherName: data?.voucherName,
      voucherId : data?.voucherId 

    }
    this.restapi.patchAPI(cPath, bodyObj).subscribe(
      (data) => {
        // this.coupensList = data;
    this.getCoupens()

      },
      (err) => {
    
      }
    );
  }

  selectedCoupen(data){
    console.log(data);
    // this.showButton = true;
    this.coupenSelected = data
  }

  selectPlan(data) {
    console.log(data);
    this.selectedData = data
  }

  editPopup() {
    const dialogRef = this.dialog.open(CoupensPopupComponent, {
      data: { name: 'coupens', message: '', dataList: this.selectedData },
      width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe(result => {

      if(result){

        console.log(result);
        console.log(result.data);
  
  
        console.log('object', this.coupensList);
        const existingFormIndex = this.coupensList.findIndex(form => form.voucherId === result.data.voucherId);
        console.log(existingFormIndex);
  
        if (existingFormIndex !== -1) {
          // Update the existing form data
          this.coupensList[existingFormIndex] = {
            ...this.coupensList[existingFormIndex],
            name: result?.data?.name,
            percent: result?.data?.percent,
            createdAt: result?.data?.createdAt,
            createdBy: result?.data?.createdBy,
            voucherId: result?.data?.voucherId
          };

          const cPath = 'vouchers';
          const bodyObj = {
            voucherName: result?.data?.name,
            voucherId: parseInt(result?.data?.voucherId),
          };
          this.restapi.patchAPI(cPath, bodyObj).subscribe(
            (data) => {
              this.coupensList = data;
              this.getCoupens();
            },
            (err) => {}
          );
        } else {
          // Create a new form data entry
          result = {
            name: result?.data?.name,
            percent: result?.data?.percent,
            createdAt: result?.data?.createdAt,
            createdBy: result?.data?.createdBy,
            voucherId: result?.data?.voucherId
          };
          this.coupensList.push(result)
        console.log(this.coupensList);
        }
      }
      
      
      

    });
  }

  deletePlanById() {
    this.coupensList = this.coupensList.filter(plan => plan.id !== this.selectedData?.id);
  }
}
