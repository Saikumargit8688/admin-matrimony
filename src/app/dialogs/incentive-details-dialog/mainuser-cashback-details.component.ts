import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Utils from '@constants/utils';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';

@Component({
  selector: 'app-mainuser-cashback-details',
  templateUrl: './mainuser-cashback-details.component.html',
  styleUrls: ['./mainuser-cashback-details.component.scss']
})
export class MainuserCashbackDetailsComponent {
  referralAmountspercents: FormGroup;
  hide: boolean = true
  sponsorData: any;
  referralAmounts: any;
  constructor(
    private http: HttpClient,
    private router: Router,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    private snackbar: MatSnackBar,
    private sessionService: SessionService,
    private restapi: RestapiService
  ) {

    this.referralAmountspercents = this.fb.group({
      // firstLevelPercentage: ['', [Validators.required]],
      tdsPercent: ['', [Validators.required]],
      firstTravelIncentive: ['', [Validators.required]],
      walletPercent: ['', [Validators.required]],
      firstLevelAmount: ['', [Validators.required]],
      promotionAmount: ['0', [Validators.required]],
      promotinCampaign: [false, [Validators.required]],


    });

    this.getHelpIds()

  }

  create() {

    if(this.referralAmountspercents.valid){
      const cPath = 'admin/incentive_constants';

      console.log(this.referralAmountspercents.value.promotinCampaign);

      const bodyObj = {
        "firstLevelPercentage" : 0,
        "tdsPercent": this.referralAmountspercents.value.tdsPercent,
        "firstTravelIncentive": this.referralAmountspercents.value.firstTravelIncentive,
        "walletPercent": this.referralAmountspercents.value.walletPercent,
        "firstLevelAmount": this.referralAmountspercents.value.firstLevelAmount,
        "promotionAmount": this.referralAmountspercents.value.promotionAmount,
        "promotionCampaign": this.referralAmountspercents.value.promotinCampaign,
        // promotionCampaign
        //   {
        //     "firstLevelPercentage": 0,
        //     "tdsPercent": "5",
        //     "firstTravelIncentive": "10",
        //     "walletPercent": "5",
        //     "firstLevelAmount": "200",
        //     "promotionAmount": "50",
        //     "promotionCampaign": true
        // }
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
      this.referralAmountspercents.markAllAsTouched()
    }
    
  }

  getHelpIds(){
    const cPath = `admin/incentive_constants`;
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        console.log(data);
        this.referralAmounts = data[0];
        this.referralAmountspercents.patchValue({
          firstLevelPercentage: 0, // Update 'profileId' with data.profileId or leave it undefined if data is null/undefined
          tdsPercent: this.referralAmounts?.tdspercent,  // Update 'Sponsor' with data.sponsorCode or leave it undefined if data is null/undefined
          firstTravelIncentive: this.referralAmounts?.firstTravelIncentive,  // Update 'Sponsor' with data.sponsorCode or leave it undefined if data is null/undefined
          walletPercent: this.referralAmounts?.walletPercent,  // Update 'Sponsor' with data.sponsorCode or leave it undefined if data is null/undefined
          firstLevelAmount: this.referralAmounts?.firstLevelAmount, // Update 'profileId' with data.profileId or leave it undefined if data is null/undefined
          promotionAmount: this.referralAmounts?.promotionAmount, // Update 'profileId' with data.profileId or leave it undefined if data is null/undefined
          promotinCampaign: this.referralAmounts?.promotionCampaign // Update 'profileId' with data.profileId or leave it undefined if data is null/undefined
       

        
       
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
