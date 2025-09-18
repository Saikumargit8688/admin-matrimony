import { HttpClient } from '@angular/common/http';
import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-support-popup',
  templateUrl: './support-popup.component.html',
  styleUrls: ['./support-popup.component.scss']
})
export class SupportPopupComponent {
  supportForm = {
    subject: '',
    priority: '',
    description: '',
    attach1: '',
    attach2: '',
    createdDate: null,
    tktnumber: '',
    status:''
  }
  attachment1: string | ArrayBuffer;
  attachment2: string | ArrayBuffer;
  constructor(private router: Router, private fb: FormBuilder, public dialogRef: MatDialogRef<any>, @Inject(MAT_DIALOG_DATA) public data: any, private http: HttpClient) {

  }
  onFileChangelogo(event: any): void {
    const files = event.target.files;
    for (const file of files) {
      this.readFilelogo(file);
    }
  }

  private validateFilelogo(file: File): boolean {
    return true;
  }


  private readFilelogo(file: File): void {
    if (this.validateFilelogo(file)) {
      const reader = new FileReader();
      reader.onload = (e) => {
        // this.imageUrls.push(e.target?.result);
        this.attachment1 = e.target?.result

        // this.scanForm.qr = this.qrImage 
      };
      reader.readAsDataURL(file);
    }
  }

  onFileChangeQR(event: any): void {
    const files = event.target.files;
    for (const file of files) {
      this.readFileQR(file);
    }
  }

  private validateFileQR(file: File): boolean {
    return true;
  }


  private readFileQR(file: File): void {
    if (this.validateFileQR(file)) {
      const reader = new FileReader();
      reader.onload = (e) => {
        // this.imageUrls.push(e.target?.result);
        this.attachment2 = e.target?.result

        // this.scanForm.qr = this.qrImage 
      };
      reader.readAsDataURL(file);
    }
  }

  close() {
    this.dialogRef.close()
  }


  save() {
    const arrayBufferToString = (buffer: ArrayBuffer): string => {
      return String.fromCharCode.apply(null, new Uint8Array(buffer) as unknown as number[]);
    };
    
      this.supportForm = {
        subject: this.supportForm?.subject,
        priority: this.supportForm.priority,
        description: this.supportForm.description,
        createdDate: new Date(),
        tktnumber: uuidv4(),
        status: 'Un Approved',
        attach1: typeof this.attachment1 === 'string' ? this.attachment1 : arrayBufferToString(this.attachment1),
        attach2: typeof this.attachment2 === 'string' ? this.attachment2 : arrayBufferToString(this.attachment2),
      }
      this.dialogRef.close({ name: 'addsupport', data: this.supportForm })
    
  }
}
