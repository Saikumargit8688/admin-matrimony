import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import Utils from '@constants/utils';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';

@Component({
  selector: 'app-bank-details',
  templateUrl: './bank-details.component.html',
  styleUrls: ['./bank-details.component.scss']
})
export class BankDetailsComponent {
  bankDetails: any;
  adminStatus: any;
  constructor(
    private restapi: RestapiService,
    private sessionService: SessionService,
    private router: Router,
    public dialog: MatDialog,
    private fb: FormBuilder,
    private snackbar: MatSnackBar,
    public dialogRef: MatDialogRef<any>, @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.adminStatus = this.sessionService.getItemFromSession(Resources.SessionStorageKeys.Admin)

    console.log(this.data);
    this.getBankDetails();
  }


  close(){
    this.dialogRef.close()
  }
  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString('en-IN', { month: 'short' }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }

  getBankDetails(){
    const cPath = `admin/account-details?customer_id=${this.data?.customerId}`;
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.bankDetails = data;
      },
      (err) => {
      this.bankDetails = [];

      }

    );
  }


  approvebankAccount(data){
    const cPath = `admin/account-details?customerId=${data?.customerId}`;
    const bodyObj = {}
    this.restapi.patchAPI(cPath, bodyObj).subscribe(
      (data) => {
        this.getBankDetails();
        Utils.showSuccessSnackBar(this.snackbar, 'Bank account approved successfully', 5000);
      },
      (err) => {
        this.getBankDetails();

      }

    );
  }

  approvedbankAccount(item){
    if(item?.isActive === 'Y'){
      Utils.showSuccessSnackBar(this.snackbar, 'Bank account Already approved.', 5000);

    } else {
      this.approvebankAccount(item)
    }
  }
}
