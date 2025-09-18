import { HttpClient } from '@angular/common/http';
import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-payment-popup',
  templateUrl: './payment-popup.component.html',
  styleUrls: ['./payment-popup.component.scss']
})
export class PaymentPopupComponent {
  imageUrls: any[] = [];
  qrcode = []
  offlineForm = {
    id: null,
    accountname: '',
    accountno: '',
    acconttype: '',
    accountifsc: '',
    status: '',
    bankimage: ''
  }

  scanForm = {
    id: null,
    upiid: '',
    logo: '',
    qr: '',
    status: ''
  }

  paymentGateway = {
    "logo": "",
        "name": "",
        "status": "",
        "email": "",
        "description": "",
        "key": "",
        "salt": "",
        id: ''
  }
  qrImage: string | ArrayBuffer;
  logo: string | ArrayBuffer;
  bankImage: string | ArrayBuffer;
paymentLogo : string | ArrayBuffer;

  constructor(private router: Router, private fb: FormBuilder, public dialogRef: MatDialogRef<any>, @Inject(MAT_DIALOG_DATA) public data: any, private http: HttpClient) {

  }


  ngOnInit() {

    console.log(this.data.dataList);

    if(this.data.name === 'addnewoffline'){
      this.offlineForm = {
    id: this.data.dataList.id,
        accountname: this.data.dataList.accountname,
        accountno: this.data.dataList.accountno,
        acconttype: this.data.dataList.acconttype,
        accountifsc: this.data.dataList.accountifsc,
        status: this.data.dataList.status,
        bankimage: this.data.dataList.bankimage,
      }

      this.bankImage = this.data.dataList.bankimage
    } else if(this.data.name === 'addall'){
      this.paymentGateway = {
        "logo": this.data.dataList.logo,
            "name": this.data.dataList.name,
            "status": this.data.dataList.status,
            "email": this.data.dataList.email,
            "description": this.data.dataList.description,
            "key": this.data.dataList.key,
            "salt": this.data.dataList.salt,
    id: this.data.dataList.id,

      }
      this.paymentLogo = this.data.dataList.logo
    } else {
      this.scanForm = {
        id: this.data.dataList.id,
        upiid: this.data.dataList.upiid,
        logo: this.data.dataList.logo,
        qr:this.data.dataList.qr,
        status: this.data.dataList.status,
      }

      this.logo = this.data.dataList.logo
      this.qrImage = this.data.dataList.qr

    }
    
  
   

  }

  onFileChangeUL(event: any): void {
    const files = event.target.files;
    for (const file of files) {
      this.readFile(file);
    }
  }

  private validateFile(file: File): boolean {
    return true;
  }


  private readFile(file: File): void {
    if (this.validateFile(file)) {
      const reader = new FileReader();
      reader.onload = (e) => {
        // this.imageUrls.push(e.target?.result);
        this.bankImage = e.target?.result
      };
      reader.readAsDataURL(file);
    }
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
        this.logo = e.target?.result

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
        this.qrImage = e.target?.result

        // this.scanForm.qr = this.qrImage 
      };
      reader.readAsDataURL(file);
    }
  }

  // all pay,ments

  onFileChangeAll(event: any): void {
    const files = event.target.files;
    for (const file of files) {
      this.readFileAll(file);
    }
  }

  private validateFileAll(file: File): boolean {
    return true;
  }


  private readFileAll(file: File): void {
    if (this.validateFileAll(file)) {
      const reader = new FileReader();
      reader.onload = (e) => {
        // this.imageUrls.push(e.target?.result);
        this.paymentLogo = e.target?.result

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
    if (this.data.name === 'addnewoffline') {
      this.offlineForm = {
        accountname: this.offlineForm.accountname,
        accountno: this.offlineForm.accountno,
        acconttype: this.offlineForm.acconttype,
        accountifsc: this.offlineForm.accountifsc,
        status: this.offlineForm.status,
        bankimage: typeof this.bankImage === 'string' ? this.bankImage : arrayBufferToString(this.bankImage),
        id:  !!this.data.dataList.id ? this.data.dataList.id : uuidv4(),
      }
      console.log(this.offlineForm);
      this.dialogRef.close({ name: 'offline', data: this.offlineForm })
    } else if(this.data.name === 'addall'){
      this.paymentGateway = {
        "logo": typeof this.paymentLogo === 'string' ? this.paymentLogo : arrayBufferToString(this.paymentLogo),
            "name": this.paymentGateway.name,
            "status": this.paymentGateway.status,
            "email": this.paymentGateway.email,
            "description": this.paymentGateway.description,
            "key": this.paymentGateway.key,
            "salt": this.paymentGateway.salt,
        id:  !!this.data.dataList.id ? this.data.dataList.id : uuidv4(),

      }
      this.dialogRef.close({ name: 'addall', data: this.paymentGateway })

      // this.paymentLogo = this.data.dataList.logo
    }else if (this.data.name === 'addnewscan') {
      console.log(this.scanForm);
      this.scanForm = {
        upiid: this.scanForm?.upiid,
        logo: typeof this.logo === 'string' ? this.logo : arrayBufferToString(this.logo),
        qr: typeof this.qrImage === 'string' ? this.qrImage : arrayBufferToString(this.qrImage),
        status: this.scanForm.status,
        id:  !!this.data.dataList.id ? this.data.dataList.id : uuidv4(),
      }
      this.dialogRef.close({ name: 'scan', data: this.scanForm })
    }
  }
}
