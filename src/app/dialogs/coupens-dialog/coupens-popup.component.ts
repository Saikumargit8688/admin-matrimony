import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import { SessionService } from '@services/session.service';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-coupens-popup',
  templateUrl: './coupens-popup.component.html',
  styleUrls: ['./coupens-popup.component.scss']
})
export class CoupensPopupComponent {
  imageUrls: any[] = [];
  qrcode = []
  coupenForm = {
    name: '',
    percent: '',
    
    createdAt: null,
    createdBy: null,
    voucherId: null
  }
  planLogo: string | ArrayBuffer;
  // fileData: any;
  croppedImages = [];
  fileData: any[] = [];
  adminStatus: any;

  constructor(private sessionService: SessionService, private router: Router, private fb: FormBuilder, public dialogRef: MatDialogRef<any>, @Inject(MAT_DIALOG_DATA) public data: any, private http: HttpClient) {
    this.adminStatus = this.sessionService.getItemFromSession(Resources.SessionStorageKeys.Admin)
  
  }
  ngOnInit() {

    console.log(this.data.dataList);

    this.planLogo = this.data?.dataList?.image

   
  }

 

  close() {
    this.dialogRef.close(false)
  }

 
  save() {
    this.coupenForm = {
      name: this.coupenForm?.name,
      percent: this.coupenForm?.percent,
      
      createdAt: new Date(),
      createdBy: this.adminStatus,
      voucherId: this.data?.dataList?.voucherId
    }
      console.log(this.coupenForm);
      this.dialogRef.close({ name: 'coupens', data: this.coupenForm })
    
  }
}
