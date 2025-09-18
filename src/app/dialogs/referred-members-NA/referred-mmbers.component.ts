import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';

@Component({
  selector: 'app-referred-mmbers',
  templateUrl: './referred-mmbers.component.html',
  styleUrls: ['./referred-mmbers.component.scss']
})
export class ReferredMmbersComponent {
  referralData: any;
  isLoading = false;
  constructor(
    private restapi: RestapiService,
    private sessionService: SessionService,
    private router: Router,
    public dialog: MatDialog,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    private snackbar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: any
  ){
    console.log(this.data?.referredMembers);

  }

  ngOnInit(){
    console.log(this.data);
  }

  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString("en-IN", { month: "short" }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }
}
