import { HttpClient } from '@angular/common/http';
import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import { SessionService } from '@services/session.service';
import { RejectionMessageComponent } from '../approval-rejection-dialog/rejection-message.component';

@Component({
  selector: 'app-image-view',
  templateUrl: './image-view.component.html',
  styleUrls: ['./image-view.component.scss'],
})
export class ImageViewComponent {
  imageError: boolean;
  adminStatus: any;
  constructor(
    private sessionService: SessionService,
    private router: Router,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private http: HttpClient,
    private dialog: MatDialog
  ) {
    this.adminStatus = this.sessionService.getItemFromSession(
      Resources.SessionStorageKeys.Admin
    );
    console.log('data', this.data);
  }

  reject() {
    const dialogRef = this.dialog.open(RejectionMessageComponent, {
      data: '',
      // width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
      if (result) {
        this.dialogRef.close({ status: 'UNAPPROVED', profile: this.data, reason: result?.message });
      } else {
      }
    });
  }

  onImageError(): void {
    this.imageError = true;
  }

  accept() {
    this.dialogRef.close({ status: 'APPROVED', profile: this.data });
  }

  close() {
    this.dialogRef.close({ status: 'CLOSE' });
  }
}
