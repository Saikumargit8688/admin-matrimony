import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Utils from '@constants/utils';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';

@Component({
  selector: 'app-admin-users',
  templateUrl: './admin-users.component.html',
  styleUrls: ['./admin-users.component.scss'],
})
export class AdminUsersComponent {
  adminUsers: any[] = [];
  textToCopy: string;

  constructor(
    private http: HttpClient,
    private router: Router,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    private snackbar: MatSnackBar,
    private sessionService: SessionService,
    private restapi: RestapiService
  ) {
    this.getadminusers();
  }

  getadminusers() {
    const cPath = 'admin/users';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.adminUsers = data;
        console.log(this.adminUsers);
      },
      (err) => {}
    );
  }

  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString('en-IN', { month: 'short' }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }

  deleteAdminUsers(data) {
    const cPath = 'admin/delete';
    const bodyObj = {
      emailId: data?.emailId,
      adminType: data?.adminType,
    };
    this.restapi.deleteAPI(cPath, bodyObj).subscribe(
      (data) => {
        this.getadminusers();
        Utils.showErrorSnackBar(
          this.snackbar,
          'User deleted Successfully.',
          5000
        );
      },
      (err) => {}
    );
  }

  copyToClipboard(data) {
    Utils.showErrorSnackBar(this.snackbar, 'Copied to Clipboard!', 5000);
    this.textToCopy = `Please log in to the Admin Site using the credentials below:
    URL: https://admin.indiaweddings.in/

    Name: ${data?.name}
    Email: ${data?.emailId}
    Password: ${data?.password}
    Admin Type: ${data?.adminType}`;

    navigator.clipboard
      .writeText(this.textToCopy)
      .then(() => {
        // alert('Text copied to clipboard!');
        console.log('Text copied to clipboard! ');
      })
      .catch((err) => {
        console.error('Failed to copy text: ', err);
      });
  }
}
