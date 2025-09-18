import { HttpClient } from '@angular/common/http';
import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-membership-popup',
  templateUrl: './membership-popup.component.html',
  styleUrls: ['./membership-popup.component.scss'],
})
export class MembershipPopupComponent {
  imageUrls: any[] = [];
  qrcode = [];
  membershipForm = {
    planname: '',
    planamount: '',
    plandiscount: '',
    plandiscountamount: '',
    plantype: '',
    planId: '',
    isActive: ''
    // id: '',
  };
  planLogo: string | ArrayBuffer;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private http: HttpClient
  ) {}
  ngOnInit() {
    console.log(this.data.dataList);

    this.planLogo = this.data?.dataList?.image;

    this.membershipForm = {
      planname: this.data?.dataList?.planName,
      planamount: this.data?.dataList?.priceDetails?.price,
      plandiscount: this.data?.dataList?.discountPercent,
      plandiscountamount: this.data?.dataList?.priceDetails?.discount,
      plantype: this.data?.dataList?.duration,
      planId: this.data?.dataList?.planId?.toString(),
      isActive: this.data?.dataList?.isActive

      // type: this.data?.dataList?.type,
      // amountType: this.data?.dataList?.type,
      // profile: this.data?.dataList?.profile,
      // chat: this.data?.dataList?.chat,
      // status: this.data?.dataList?.status,
      // offers: this.data?.dataList?.offers,
      // categoryName: this.data?.dataList?.categoryName,
      // duration: this.data?.dataList?.duration,
      // contacts: this.data?.dataList?.contacts,
      // message: this.data?.dataList?.message,
      // plan: this.data?.dataList?.plan,
      // amount: this.data?.dataList?.amount,
      // createdOn: new Date(),
      // image: this.data?.dataList?.image,
      // id: this.data?.dataList?.id,
    };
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
        this.planLogo = e.target?.result;
      };
      reader.readAsDataURL(file);
    }
  }

  close() {
    this.dialogRef.close(false);
  }

  save() {
    const arrayBufferToString = (buffer: ArrayBuffer): string => {
      return String.fromCharCode.apply(
        null,
        new Uint8Array(buffer) as unknown as number[]
      );
    };

    this.membershipForm = {
      planname: this.membershipForm?.planname,
      planamount: this.membershipForm?.planamount,
      plandiscount: this.membershipForm?.plandiscount,
      plandiscountamount: this.membershipForm?.plandiscountamount,
      plantype: this.membershipForm?.plantype,
      planId: this.membershipForm?.planId,
      isActive: this.membershipForm?.isActive

      // type: this.membershipForm?.type,
      // amountType: this.membershipForm?.type,
      // profile: this.membershipForm?.profile,
      // chat: this.membershipForm?.chat,
      // status: this.membershipForm?.status,
      // offers: this.membershipForm?.offers,
      // categoryName: this.membershipForm?.categoryName,
      // duration: this.membershipForm?.duration,
      // contacts: this.membershipForm?.contacts,
      // message: this.membershipForm?.message,
      // plan: this.membershipForm?.plan,
      // amount: this.membershipForm?.amount,
      // createdOn: new Date(),
      // image: this.planLogo,
      // id: !!this.membershipForm?.id ? this.membershipForm?.id : uuidv4(),
    };
    console.log(this.membershipForm);
    this.dialogRef.close({ name: 'offline', data: this.membershipForm });
  }

  // changePlanAmount() {
  //   const planAmount = this.membershipForm.planamount;
  //   const discountPercentage = this.membershipForm.plandiscount;

  //   // Calculate the discount amount
  //   const discountAmount = (parseInt(planAmount) * parseInt(discountPercentage)) / 100;

  //   const discountedAmount = parseInt(planAmount) - discountAmount

  //   // Set the discount amount in the form
  //   this.membershipForm.plandiscountamount = discountedAmount?.toString();
  // }

  changePlanAmount() {
    const planAmount = parseFloat(this.membershipForm.planamount);
    const discountPercentage = parseFloat(this.membershipForm.plandiscount);
  
    // Check if the inputs are valid numbers
    if (!isNaN(planAmount) && !isNaN(discountPercentage)) {
      // Calculate the discount amount
      const discountAmount = (planAmount * discountPercentage) / 100;
  
      // Calculate the discounted amount
      const discountedAmount = planAmount - discountAmount;
  
      // Set the discount amount in the form
      this.membershipForm.plandiscountamount = discountedAmount.toFixed(2); // Use .toFixed(2) for two decimal precision
    } else {
      // Handle invalid inputs
      console.error("Invalid plan amount or discount percentage");
    }
  }
  
}
