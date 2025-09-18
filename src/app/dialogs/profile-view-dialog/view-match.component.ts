import { HttpClient } from '@angular/common/http';
import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import Utils from '@constants/utils';
import { environment } from '@environments/environment';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
import { clockwiseAngle } from 'ag-charts-community/dist/types/src/scene/util/sector';
import * as CryptoJS from 'crypto-js';

@Component({
  selector: 'app-view-match',
  templateUrl: './view-match.component.html',
  styleUrls: ['./view-match.component.scss'],
})
export class ViewMatchComponent {
  item: any;
  isLoading: boolean = true;
  adminStatus: any;
  decryptPassword: any;
  displayDev: any;
  isEdited: boolean = false;
  raasiList: Object;
  starList: Object;
  educationList: Object;
  countryCodes: Object;
  heights: { label: string; value: string }[] = [];
  religions: any[];
  castes: string[];

  CasteRelifgionData: any[];
  StateandCities: any;
  states: any;
  cities: any;
  martialStatus: string[];
  indianLanguages: string[];


  eatingHabits = [
    'Any', 'Eggetarain', 'Vegetarain', 'Non-Vegetarain','Not-Specified'
  ]
  smokingHabits = ['Doesn’t Matter', 'No', 'Smokes Occasionally', 'Yes'];
  drinkingHabits = [
    'Doesn’t Matter', 'Yes', 'No' , 'Drinking socially'
  ]

  doshas = ['Yes', 'No', "Doesn't Matter", 'Any',  "Mangal Dosham (Kuja Dosha)",
    "Sarp Dosham (Naga Dosha)",
    "Kalathra Dosham",
    "Pitra Dosham (Pitru Dosha)",
    "Shani Dosham (Saturn Dosha)",
    "Rahu-Ketu Dosham",
    "Chandra Dosham (Moon Dosha)",
    "Guru Dosham (Jupiter Dosha)",
    "Rahu Dosham",
    "Ketu Dosham",
    "Bhauma Dosham",
    "Kalasarpa Dosham"];

    familyStatus = [
      "Middle Class",
      "Upper middle class",
      "Rich",
      "Affluent",
    ];

    familyValues = ["Orthodox", "Traditional", "Moderate", "Liberal"];

    employedIn = [
      "Government/PSU",
      "Private",
      "Public",
      "Defence",
      "Self Employee",
      "Not working",
    ];

  familyType:string[]=['Joint','Nuclear','others'];

  constructor(
    private sessionService: SessionService,
    private snackbar: MatSnackBar,
    private restapi: RestapiService,
    private router: Router,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private http: HttpClient,
    public dialog: MatDialog,

  ) {
    console.log(data);
    this.adminStatus = this.sessionService.getItemFromSession(
      Resources.SessionStorageKeys.Admin
    );

    // this.http.get('assets/jsondata/hobbies.json').subscribe(data=>{
    //   this.hobbies=data;
    // })

    this.http.get('assets/jsondata/raasi.json').subscribe(data=>{
      this.raasiList=data;
    })

    this.http.get('assets/jsondata/stars.json').subscribe(data=>{
      this.starList=data;
    })

    // this.http.get('assets/jsondata/occupation.json').subscribe(data=>{
    //   this.occupation=data;
      
    // });

    this.http.get('assets/jsondata/education.json').subscribe(data => {
      this.educationList = data;
    });

    this.http.get('assets/jsondata/caste.json').subscribe(data => {

      this.CasteRelifgionData = data as []
      this.religions = this.CasteRelifgionData.map(item => item.name);
    
      const casteSet = new Set<string>();
      this.CasteRelifgionData.forEach(item => {
        item.castes.forEach(c => casteSet.add(c.name.trim()));
      });
    
      this.castes = Array.from(casteSet).sort();

      // console.log(this.castes);
      // console.log(this.religions);
    });


    this.http.get<{ [key: string]: string[] }>('assets/jsondata/cities.json').subscribe(data => {
      this.StateandCities = data;
    
      // Extract states (object keys)
      this.states = Object.keys(data);
    
      // Collect all cities from all states
      const citySet = new Set<string>();
      Object.values(data).forEach(cities => {
        cities.forEach(city => citySet.add(city.trim()));
      });
    
      // Convert Set to sorted array
      this.cities = Array.from(citySet).sort();
    
      console.log(this.states);
      console.log(this.cities);
    });
    
    
    this.martialStatus = [
      "Never Married",
      "Widowed",
      "Divorced",
      "Awaiting divorce",
      "Married",
      'Partially married'
      
    ];

    this.indianLanguages = [
      "Tamil",
      "Telugu",
      "Kannada",
      "Malayalam",
      "Odia",
      "Assamese",
      "Bengali",
      "Bodo",
      "Dogri",
      "English",
      "Gujarati",
      "Hindi",
      "Kashmiri",
      "Konkani",
      "Maithili",
      "Manipuri",
      "Marathi",
      "Nepali",
      "Punjabi",
      "Sanskrit",
      "Santali",
      "Sindhi",
      "Urdu",
      "Wagdi",
      "Others",
    ];

    

    this.http.get('assets/jsondata/countryCodes.json').subscribe(data => {
      this.countryCodes = data;
    });

    

    
  
    

  //   this.http.get('assets/jsondata/caste.json').subscribe(data=>{
  //     this.castes =data;
  //     this.religions =data;

  //     const casteBasedOnSelectedReligion = this.castes.find(item => item.name === this.data.userProfile.religion);
  //   if (casteBasedOnSelectedReligion) {
  //     this.casteBasedOnSelectedReligion = casteBasedOnSelectedReligion.castes;
  //   } else {
  //     this.casteBasedOnSelectedReligion = [];
  //   }

  // })

    this.displayDev = environment.environment;

    //  this.item = data
    this.getCustomerAPIUsingProfile();
    this.generateHeight();
  }

  ngOnInit() {
    // this.getCustomerAPIUsingProfile()
  }

  editInputs(){
    this.isEdited = true
  }

  SaveInputs(){
    this.updateDetailsAPI();
  }

  getCustomerAPIUsingProfile() {
    const cPath = `customer/profiles/${this.data.profileId}`;
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.getMemberData(data[0]);
      },
      (err) => {
        this.isLoading = false;
        if (
          err?.error?.description == 'NO profile found with the provided data.'
        ) {
          Utils.showSuccessSnackBar(
            this.snackbar,
            'NO profile found with the provided data.',
            5000
          );
        } else {
        }
        this.dialogRef.close();
      }
    );
  }

  getMemberData(item) {
    console.log(this.data);
    this.isLoading = true;
    const cPath = `customer/${item.customerId}/profile/${item.profileId}`;
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.isLoading = false;
        this.item = data[0];
        this.decryptPassword = CryptoJS.AES.decrypt(
          this.item.password,
          'SEC@MATRIMONY'
        ).toString(CryptoJS.enc.Utf8);
      },
      (err) => {
        this.isLoading = false;

        if (
          err?.error?.description == 'NO profile found with the provided data.'
        ) {
          Utils.showSuccessSnackBar(
            this.snackbar,
            'NO profile found with the provided data.',
            5000
          );
        } else {
        }
        this.dialogRef.close();
      }
    );
  }

  generateHeight(){
    for(let i=4;i<=7;i++){
      for(let j=1;j<12;j++){
        if(i==4){
          if(j>=3){
            const label = `${i}'${j}''`;
            const value = `${i}${j}`;
            this.heights.push({label,value})
          }
        }
        else if (i>=5 && i<7) {
          const label = `${i}'${j}''`;
          const value = `${i}${j}`;
          this.heights.push({label,value})
        }
        else if(i<=7){
          if(j<2){
            const label = `${i}'${j}''`;
          const value = `${i}${j}`;
          this.heights.push({label,value})
          }
        }
        
        
      }
    }
  };

  // block/unblock API
  blockapi(data) {
    if (data === 'disable') {
      const cPath = 'admin/block_unblock';
      const bodyObj = {
        customerId: this.data.customerId,
        profileId: this.data.profileId,
        status: data,
        message: `Blocked From Admin - Blocked by ${this.sessionService.getItemFromSession(
          Resources.SessionStorageKeys.Email
        )}`,
      };
      this.restapi.postAPI(cPath, bodyObj).subscribe(
        (data) => {
          // this.earnings = data
          Utils.showSuccessSnackBar(
            this.snackbar,
            'Profile blocked successfully.',
            5000
          );
    this.dialogRef.close(false);

        },
        (err) => {
          Utils.showSuccessSnackBar(
            this.snackbar,
            'Technical error occured.',
            5000
          );
        }
      );
    } else {
      const cPath = 'admin/block_unblock';
      const bodyObj = {
        customerId: this.data.customerId,
        profileId: this.data.profileId,
        status: data,
        message: 'Un blocked from Admin',
      };
      this.restapi.postAPI(cPath, bodyObj).subscribe(
        (data) => {
          // this.earnings = data
          Utils.showSuccessSnackBar(
            this.snackbar,
            'Profile unblocked successfully.',
            5000
          );
        },
        (err) => {
          Utils.showSuccessSnackBar(
            this.snackbar,
            'Technical error occured.',
            5000
          );
        }
      );
    }
  }

  // delete API
  delete() {
    const cPath =
      'customer/' +
      this.item.customerId +
      '/profile/' +
      this.item.profileId +
      '/delete-profile';
    const bodyObj = {
      reason: `Permanent Delete from Admin - Deleted by ${this.sessionService.getItemFromSession(
        Resources.SessionStorageKeys.Email
      )}`,
      source: 'Admin Portal',
      partnerName: 'Test',
      marriageFixed: 'test',
      yourStory: 'test',
    };
    this.restapi.postAPI(cPath, bodyObj).subscribe(
      (data) => {
        Utils.showSuccessSnackBar(
          this.snackbar,
          'Profile deleted successfully.',
          5000
        );
    this.dialogRef.close();

        // this.getAdminBlock()
      },

      (err) => {
        this.isLoading = false;
        Utils.showSuccessSnackBar(
          this.snackbar,
          'Unable to fetch profile details.',
          5000
        );
      }
    );
  }

   confirmDelete() {
        // console.log('data', data);
        const dialogRef = this.dialog.open(ConfirmDeletePopupComponent, {
          data: 'data',
          width: window.innerWidth <= 767 ? '95vw' : '500px',
          autoFocus: false,
        });
        dialogRef.afterClosed().subscribe((result) => {
          if (result) {
            this.delete();

            // Utils.showErrorSnackBar(
            //   this.snackbar,
            //   'Bank Account details are required',
            //   5000
            // );
            // this.requestbankDetails(data);
            return;
          } else {
          }
        });
      }

       // update api

  updateDetailsAPI() {
    const cPath =
      "customer/" + this.item?.customerId +
      "/registration";
  
    // const bodyObj = {
    //   // profileId: this.item?.profileId,
    //   // firstName: this.item?.firstName,
    //   // lastName: this.item?.lastName,
    //   // gender: this.item?.gender,
    //   // dateofbirth: this.item?.dob,
    //   // dob: this.item?.dob,
    //   // age: this.item?.age,
    //   // motherTongue: this.item?.motherTongue,
    //   // religion: this.item?.religion,
    //   // caste: this.item?.caste,
    //   // subCaste: this.item?.subCaste,
    //   // gothram: this.item?.gothram,
    //   // dosham: this.item?.dosham,
    //   // height: this.item?.height,
    //   // maritalStatus: this.item?.martialStatus,
    //   // familyStatus: this.item?.familyStatus,
    //   // familyType: this.item?.familyType,
    //   // familyValues: this.item?.familyValues,
    //   // disability: this.item?.disablity || this.item?.disability,
    //   // education: this.item?.education,
    //   // educationInDetail: this.item?.educationInDetail,
    //   // collegeInstitution: this.item?.collegeInstitution,
    //   // occupation: this.item?.occupation || this.item?.Occupation,
    //   // occupationInDetail: this.item?.occupationInDetail,
    //   // organization: this.item?.organization,
    //   // employedIn: this.item?.employedIn,
    //   // salary: this.item?.salary,
    //   // currency: this.item?.currency,
    //   // countryCode: this.item?.countryCode,
    //   // mobileNumber: this.item?.mobileNumber,
    //   // // email: this.item?.email,
    //   // emailId: this.item?.emailId,
    //   // // password: this.item?.password,
    //   // // confirmPassword: this.item?.confirmPassword,
    //   // country: this.item?.country,
    //   // state: this.item?.state,
    //   // city: this.item?.city,
    //   // profileFor: this.item?.profileFor,
    //   // // sponsorCode: this.item?.sponsorCode,
    //   // // terms: this.item?.terms,
    //   // // about: this.item?.about,
    //   // star: this.item?.star,
    //   // raasi: this.item?.rasi,
    //   // timeOfBirth: this.item?.timeOfBirth,
    //   // placeOfBirth: this.item?.placeOfBirth,
    //   // familyLocation: this.item?.familyLocation,
    //   // fatherOccupation: this.item?.fatherOccupation,
    //   // motherOccupation: this.item?.motherOccupation,
    //   // noOfBrothers: this.item?.noOfBrothers,
    //   // noOfSisters: this.item?.noOfSisters,
    //   // // aboutMyFamily: this.item?.aboutMyFamily,
    //   // hobbies: this.item?.hobbies,
    //   // bodyType: this.item?.bodyType,
    //   // weight: this.item?.weight,
    //   // eatingHabits: this.item?.eatingHabits,
    //   // drinkingHabits: this.item?.drinkingHabits,
    //   // smokingHabits: this.item?.smokingHabits,

    //   about: this.item.about,
    //   // aboutMyFamily: this.item.aboutMyFamily ?? "NA",
    //   age: this.item.age,
    //   amOrPm: this.item.amPm,
    //   bodyType: this.item.bodyType,
    //   caste: this.item.caste,
    //   city: this.item.city,
    //   collegeInstitution: this.item.collegeInstitution,
    //   // confirmPassword: "NA",
    //   country: this.item.country,
    //   countryCode: this.item.countryCode,
    //   currency: this.item.currency,
    //   dateofbirth: this.item.dob,
    //   disability: this.item.disability,
    //   dosham: this.item.dosham,
    //   drinkingHabits: this.item.drinkingHabits,
    //   eatingHabits: this.item.eatingHabits,
    //   education: this.item.education,
    //   educationInDetail: this.item.educationInDetail,
    //   edudoc: this.item.isEducationVerified,
    //   email: this.item.emailId,
    //   emailVerified: this.item.emailVerified ?? "NA",
    //   employedIn: this.item.employedIn,
    //   employmentLocation: this.item.employmentLocation,
    //   familyLocation: this.item.familyLocation,
    //   familyStatus: this.item.familyStatus,
    //   familyType: this.item.familyType,
    //   familyValues: this.item.family_values,
    //   fatherOccupation: this.item.fatherOccupation,
    //   firstName: this.item.firstName,
    //   gender: this.item.gender,
    //   gothram: this.item.gothram,
    //   height: this.item.height,
    //   hobbies: this.item.hobbies,
    //   iddoc: this.item.isIdVerified,
    //   isIdVerified: this.item.isIdVerified,
    //   isPaymentMade: this.item.paymentStatus,
    //   isPhotoVerified: this.item.isPhotoVerified,
    //   lastName: this.item.lastName ?? "NA",
    //   maritalStatus: this.item.maritalStatus,
    //   mobileNumber: this.item.mobileNumber,
    //   mobileNumberVerified: this.item.mobileNumberVerified ?? "NA",
    //   motherOccupation: this.item.motherOccupation,
    //   motherTongue: this.item.motherTongue,
    //   noOfBrothers: this.item.noOfBrothers,
    //   noOfSisters: this.item.noOfSisters,
    //   occupation: this.item.occupation,
    //   occupationInDetail: this.item.occupationInDetail,
    //   organization: this.item.organization,
    //   password: this.item.password,
    //   placeOfBirth: this.item.placeOfBirth,
    //   profileFor: this.item.profileFor,
    //   profileId: this.item.profileId,
    //   raasi: this.item.raasi,
    //   religion: this.item.religion,
    //   salary: this.item.salary,
    //   saldoc: this.item.isSalaryVerified,
    //   smokingHabits: this.item.smokingHabits,
    //   sponsorCode: this.item.sponsorCode,
    //   star: this.item.star,
    //   state: this.item.state,
    //   subcaste: "NA",
    //   terms: this.item.terms,
    //   timeOfBirth: this.item.tob,
    //   weight: this.item.weight

    // };
  

    const bodyObj = this.item
    console.log("bodyObj", bodyObj);

    bodyObj.hobbies = [bodyObj.hobbies]

    console.log("bodyObj", bodyObj);

  
    this.restapi.patchAPI(cPath, bodyObj).subscribe(
      (data) => {
        console.log(data);
    this.isEdited = false;
        
      },
      (err) => {
        console.error(err);
      }
    );
  }

  close(){
    this.dialogRef.close();
  }

  formatPassword(value: any, key: string): string {
    if (key === 'password' && typeof value === 'string') {
      try {
        const bytes = CryptoJS.AES.decrypt(value, environment.secret);
        const decrypted = bytes.toString(CryptoJS.enc.Utf8);
        return decrypted || 'NA';
      } catch {
        return '••••••'; // fallback mask on error
      }
    }

    if (value === null || value === '') {
      return 'NA';
    }
    if (Array.isArray(value)) {
      return value.length > 0 ? JSON.stringify(value) : 'NA';
    }
    return value;
  }


  save(key: string) {
    console.log(`Updated field "${key}":`, this.item[key]);
    this.editField = '';

    console.log(this.item);
    this.updateDetailsAPI();
  }
  


  editField: string = '';

  objectKeys(obj: any): string[] {
    return Object.keys(obj);
  }

  formatValue(value: any): string {
    if (value === null || value === '') return 'NA';
    if (Array.isArray(value)) return value.length > 0 ? JSON.stringify(value) : 'NA';
    return value;
  }

  nonEditableFields = [
    'customerId', 'profileId', 'password', 'lastLogin', 'isIdVerified',
    'isPaidMember', 'profileFor', 'planType', 'photoPrivacy', 'mobileNumberVerified',
    'emailVerified', 'paidAmount', 'sponsorCode', 'callPreference', 'createdAt', 'referralId','mobileNumber', 'emailId'
  ];
  
  isEditableField(key: string): boolean {
    const lowerKey = key.toLowerCase();
    const isImageField = lowerKey.includes('image') || lowerKey.includes('photo') || lowerKey.includes('avatar');
    return !this.nonEditableFields.includes(key) && !isImageField;
  }

}


@Component({
  // selector: 'app-reports',
  templateUrl: './confirm-delete-popup.html',
})
export class ConfirmDeletePopupComponent {
  constructor(
    private restapi: RestapiService,
    private sessionService: SessionService,
    private router: Router,
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<any>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  onCancel() {
    this.dialogRef.close(false);
  }

  onConfirm() {
    this.dialogRef.close(true);
  }

  
  
 
  
}