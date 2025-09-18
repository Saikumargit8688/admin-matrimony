import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';

@Component({
  selector: 'app-rejection-message',
  templateUrl: './rejection-message.component.html',
  styleUrls: ['./rejection-message.component.scss']
})
export class RejectionMessageComponent {
  rejectionReason: any;
  constructor(
    private restapi: RestapiService,
    private sessionService: SessionService,
    private router: Router,
    public dialog: MatDialog,
    private fb: FormBuilder,
    private snackbar: MatSnackBar,
    public dialogRef: MatDialogRef<any>, @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    // this.adminStatus = this.sessionService.getItemFromSession(Resources.SessionStorageKeys.Admin)

    console.log(this.data);
    // this.getBankDetails();
  }

  close(){
    this.dialogRef.close(false)
  }  
  save(){
    this.dialogRef.close({message: this.rejectionReason});

  }
}
