import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Utils from '@constants/utils';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';

@Component({
  selector: 'app-mainuser-sponsordetails',
  templateUrl: './mainuser-sponsordetails.component.html',
  styleUrls: ['./mainuser-sponsordetails.component.scss']
})
export class MainuserSponsordetailsComponent {
  sponsorDetails: FormGroup;
  hide: boolean = true
  sponsorData: any;
  constructor(
    private http: HttpClient,
    private router: Router,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    private snackbar: MatSnackBar,
    private sessionService: SessionService,
    private restapi: RestapiService
  ) {

    this.sponsorDetails = this.fb.group({
      Profile: ['', [Validators.required]],
      Sponsor: ['', [Validators.required]],

    });

    this.getHelpIds()

  }

  create() {

    if(this.sponsorDetails.valid){
      const cPath = 'admin/direct_customer/referr';

      const bodyObj = {
        profileId: this.sponsorDetails.value.Profile,
        sponsorCode: this.sponsorDetails.value.Sponsor,
       
      };
      this.restapi.postAPI(cPath, bodyObj).subscribe(
        (data) => {
          Utils.showSuccessSnackBar(
            this.snackbar,
            'Data Updated successfully!',
            5000
          );
  
          this.dialogRef.close();

          this.getHelpIds()
        },
        (err) => {}
      );
    } else {
      this.sponsorDetails.markAllAsTouched()
    }
    
  }

  getHelpIds(){
    const cPath = `admin/direct_customer/referr`;
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        console.log(data);
        this.sponsorData = data[0];
        this.sponsorDetails.patchValue({
          Profile: this.sponsorData?.profile_id, // Update 'profileId' with data.profileId or leave it undefined if data is null/undefined
          Sponsor: this.sponsorData?.sponsor_code  // Update 'Sponsor' with data.sponsorCode or leave it undefined if data is null/undefined
        });
        
      },
      (err) => {
        console.error(err);
      }
    );

    console.log("find duplicate mobile");
}

  close(){
    this.dialogRef.close();

  }
}
