import { HttpClient, HttpEventType } from '@angular/common/http';
import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import Utils from '@constants/utils';
import { environment } from '@environments/environment';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss'],
})
export class SettingsComponent {
  imageUrls = [];
  imageUrlsFV = [];
  imageUrlsFL = [];
  basicDetails: boolean = true;
  iconDetails: any;
  emailDetails: any;
  changepass: any;
  socialLinks: any;
  images: any;
  basicDetailsData: any;
  selectedFileName: any;
  selectedFileNameUL: any;
  selectedFileNameFV: any;
  selectedFileNameFL: any;
  selectedFileNameMP: any;
  selectedFileNameFP: any;
  selectedFileNameLB: any;
  imageMP = [];
  imageUrlsFP = [];
  imageUrlsLB = [];
  adminStatus: any;
  currentPassword: any;
  newPassword: any;
  confirmPassword: any;
  settinsGet: any;
  fileData: any[] = [];
  maskPageLoader: boolean;
  statusText: string;
  contactNumber: string;
  constructor(private http: HttpClient,private router: Router, private sessionService: SessionService, private restapi: RestapiService, private snackbar: MatSnackBar) {
    this.adminStatus = this.sessionService.getItemFromSession(Resources.SessionStorageKeys.Admin)

    this.basicDetailsData = {
      webname: 'India Weddings',
      webfriendlyname: 'India Weddings',
      webTitle: 'India Weddings',
      webDes: 'N/A',
      footertext: 'N/A',
      successStoryText: 'N/A',
      contactNumber: 'India Weddings',
      wekeywords: 'N/A',
      fulladdress: 'N/A',
      mapaddress: 'N/A',
      country: 'India',
      fb: 'https://www.facebook.com/',
      twitter: 'https://www.x.com/',
      insta: 'https://www.instagram.com/',
      fromEmail: 'contact@indiaweddings.com',
      toEmail: 'support@indiaweddings.com',
    };

    this.getsettings();
  }

  GetChildData(data) {
    console.log(data);
    if (data === 'basic') {
      this.basicDetails = true;
      this.iconDetails = false;
      this.emailDetails = false;
      this.changepass = false;
      this.socialLinks = false;
      this.images = false;
    } else if (data === 'password') {
      this.basicDetails = false;
      this.iconDetails = false;
      this.emailDetails = false;
      this.changepass = true;
      this.socialLinks = false;
      this.images = false;
    } else if (data === 'logo') {
      this.basicDetails = false;
      this.iconDetails = true;
      this.emailDetails = false;
      this.changepass = false;
      this.socialLinks = false;
      this.images = false;
    } else if (data === 'images') {
      this.basicDetails = false;
      this.iconDetails = false;
      this.emailDetails = false;
      this.changepass = false;
      this.socialLinks = false;
      this.images = true;
    } else if (data === 'email') {
      this.basicDetails = false;
      this.iconDetails = false;
      this.emailDetails = true;
      this.changepass = false;
      this.socialLinks = false;
      this.images = false;
    } else if (data === 'socialmedia') {
      this.basicDetails = false;
      this.iconDetails = false;
      this.emailDetails = false;
      this.changepass = false;
      this.socialLinks = true;
      this.images = false;
    }
  }

  frontend() {
    window.open('https://www.indiaweddings.in/', '_blank');
  }
  // cleanContactNumber(): void {
  //   if (this.basicDetailsData && this.basicDetailsData.contactNumber) {
  //     // Clean the contact number to ensure only one "+91-"
  //     this.basicDetailsData.contactNumber = this.basicDetailsData.contactNumber.replace(/(\+91-\s*)+/g, "+91- ");
  //   }
  // }
  
  
  changePassword() {
    this.router.navigate(['/dashboard/settings']);
    // this.changePasswordS = true
    this.basicDetails = false;
    this.iconDetails = false;
    this.emailDetails = false;
    this.changepass = true;
    this.socialLinks = false;
    this.images = false;

    
  }

  savePassword(){

    if(this.currentPassword === '' || this.newPassword=== ''|| this.confirmPassword === ''){
      Utils.showSuccessSnackBar(
        this.snackbar,
        'Please provide all fields',
        5000
      );
    } else {
      const cPath = 'admin/change-password';
      const bodyObj = {
        name: this.sessionService.getItemFromSession(
          Resources.SessionStorageKeys.Admin
        ),
        emailId: this.sessionService.getItemFromSession(
          Resources.SessionStorageKeys.Email
        ),
        isResetPassword: true,
        currentPassword: this.currentPassword,
        newPassword: this.newPassword,
        confirmPassword: this.confirmPassword,
      };
  
      this.restapi.postAPI(cPath, bodyObj).subscribe(
        (data) => {
          this.currentPassword = '';
          this.newPassword = '';
          this.confirmPassword = '';
  
          Utils.showSuccessSnackBar(
            this.snackbar,
            'Password Changed succesfully',
            5000
          );
        },
        (err) => {}
      );
    }
    
  }
  settings() {
    this.router.navigate(['/dashboard/settings']);

    // this.stepSettings = true;
  }

  dashboard() {
    this.router.navigate(['dashboard']);
  }

  

  // // For Footer Icon Upload
  // onFileChangeFL(event: any): void {
  //   const file = event.target.files[0]; // Only handle the first file for a single upload
  //   if (file) {
  //     this.selectedFileNameFL = file.name;
  //     this.readFileFL(file);
  //   }
  // }

  // private readFileFL(file: File): void {
  //   if (this.validateFileFL(file)) {
  //     const reader = new FileReader();
  //     reader.onload = (e) => {
  //       this.imageUrlsFL = [e.target?.result]; // Replace the array with the new image URL
  //     };
  //     reader.readAsDataURL(file);
  //   }
  // }

  // private validateFileFL(file: File): boolean {
  //   return true;
  // }


//   // Function to handle file selection and update preview
// onFileChangeFL(event: any): void {
//   const file = event.target.files[0]; // Only handle the first file for a single upload
//   if (file) {
//     this.selectedFileNameFL = file.name;
//     this.readFileFL(file);
//     this.fileData.push(file);  }
// }

// // Function to read and preview the selected file
// private readFileFL(file: File): void {
//   if (this.validateFileFL(file)) {
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       this.imageUrlsFL = [e.target?.result]; // Set preview URL
//     };
//     reader.readAsDataURL(file);
//     this.saveLogo('footericon', this.imageUrlsFL)
//   }
// }

// // Function to validate the file (can be expanded with actual validation logic)
// private validateFileFL(file: File): boolean {
//   // Add validation logic here if needed (e.g., file type, size)
//   return true;
// }

// // For Logo Upload
// onFileChangeUL(event: any): void {
//   const file = event.target.files[0];
//   if (file) {
//     this.selectedFileNameUL = file.name;
//     this.readFileUL(file);
//      this.fileData.push(file); // Store the file for FormData
//   }
// }

// private readFileUL(file: File): void {
//   if (this.validateFileUL(file)) {
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       this.imageUrls = [e.target?.result];
//     };
//     reader.readAsDataURL(file);
//     this.saveLogo('logo', this.imageUrls)
//   }
// }

// // For Favicon Upload
// onFileChangeFV(event: any): void {
//   const file = event.target.files[0];
//   if (file) {
//     this.selectedFileNameFV = file.name;
//     this.readFileFV(file);
//      this.fileData.push(file);
//   }
// }

// private readFileFV(file: File): void {
//   if (this.validateFileFV(file)) {
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       this.imageUrlsFV = [e.target?.result];
//     };
//     reader.readAsDataURL(file);
//     this.saveLogo('facicon', this.imageUrlsFV)

//   }
// }

// // For Male Profile Photo Upload
// onFileChangeMP(event: any): void {
//   const file = event.target.files[0];
//   if (file) {
//     this.selectedFileNameMP = file.name;
//     this.readFileMP(file);
//      this.fileData.push(file);
//   }
// }

// private readFileMP(file: File): void {
//   if (this.validateFileMP(file)) {
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       this.imageMP = [e.target?.result];
//     };
//     reader.readAsDataURL(file);
//     this.saveLogo('malePlaceholder', this.imageMP)

//   }
// }

// // For Female Profile Photo Upload
// onFileChangeFP(event: any): void {
//   const file = event.target.files[0];
//   if (file) {
//     this.selectedFileNameFP = file.name;
//     this.readFileFP(file);
//      this.fileData.push(file);
//   }
// }

// private readFileFP(file: File): void {
//   if (this.validateFileFP(file)) {
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       this.imageUrlsFP = [e.target?.result];
//     };
//     reader.readAsDataURL(file);
//     this.saveLogo('femalePlaceholder', this.imageUrlsFP)

//   }
// }

// // For Footer Icon Upload
// onFileChangeLB(event: any): void {
//   const file = event.target.files[0];
//   if (file) {
//     this.selectedFileNameLB = file.name;
//     this.readFileLB(file);
//      this.fileData.push(file);
//   }
// }

// private readFileLB(file: File): void {
//   if (this.validateFileLB(file)) {
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       this.imageUrlsLB = [e.target?.result];
//     };
//     reader.readAsDataURL(file);
//     this.saveLogo('banner', this.imageUrlsLB)

//   }
// }



// // // For Logo Upload
// // onFileChangeUL(event: any): void {
// //   const file = event.target.files[0]; // Only handle the first file for a single upload
// //   if (file) {
// //     this.selectedFileNameUL = file.name;
// //     this.readFileUL(file);
// //   }
// // }

// // private readFileUL(file: File): void {
// //   if (this.validateFileUL(file)) {
// //     const reader = new FileReader();
// //     reader.onload = (e) => {
// //       this.imageUrls = [e.target?.result]; // Replace the array with the new image URL
// //     };
// //     reader.readAsDataURL(file);
// //   }
// // }

// private validateFileUL(file: File): boolean {
//   return true;
// }

// // // For Favicon Upload
// // onFileChangeFV(event: any): void {
// //   const file = event.target.files[0]; // Only handle the first file for a single upload
// //   if (file) {
// //     this.selectedFileNameFV = file.name;
// //     this.readFileFV(file);
// //   }
// // }

// // private readFileFV(file: File): void {
// //   if (this.validateFileFV(file)) {
// //     const reader = new FileReader();
// //     reader.onload = (e) => {
// //       this.imageUrlsFV = [e.target?.result]; // Replace the array with the new image URL
// //     };
// //     reader.readAsDataURL(file);
// //   }
// // }

// private validateFileFV(file: File): boolean {
//   return true;
// }

// //    // For Male ph
// //    onFileChangeMP(event: any): void {
// //     const file = event.target.files[0]; // Only handle the first file for a single upload
// //     if (file) {
// //       this.selectedFileNameMP = file.name;
// //       this.readFileMP(file);
// //     }
// //   }

// //   private readFileMP(file: File): void {
// //     if (this.validateFileMP(file)) {
// //       const reader = new FileReader();
// //       reader.onload = (e) => {
// //         this.imageMP = [e.target?.result]; // Replace the array with the new image URL
// //       };
// //       reader.readAsDataURL(file);
// //     }
// //   }

//   private validateFileMP(file: File): boolean {
//     return true;
//   }

// //   // For Favicon Upload
// //   onFileChangeFP(event: any): void {
// //     const file = event.target.files[0]; // Only handle the first file for a single upload
// //     if (file) {
// //       this.selectedFileNameFP = file.name;
// //       this.readFileFP(file);
// //     }
// //   }

// //   private readFileFP(file: File): void {
// //     if (this.validateFileFP(file)) {
// //       const reader = new FileReader();
// //       reader.onload = (e) => {
// //         this.imageUrlsFP = [e.target?.result]; // Replace the array with the new image URL
// //       };
// //       reader.readAsDataURL(file);
// //     }
// //   }

//   private validateFileFP(file: File): boolean {
//     return true;
//   }

// //   // For Footer Icon Upload
// //   onFileChangeLB(event: any): void {
// //     const file = event.target.files[0]; // Only handle the first file for a single upload
// //     if (file) {
// //       this.selectedFileNameLB = file.name;
// //       this.readFileLB(file);
// //     }
// //   }

// //   private readFileLB(file: File): void {
// //     if (this.validateFileLB(file)) {
// //       const reader = new FileReader();
// //       reader.onload = (e) => {
// //         this.imageUrlsLB = [e.target?.result]; // Replace the array with the new image URL
// //       };
// //       reader.readAsDataURL(file);
// //     }
// //   }

//   private validateFileLB(file: File): boolean {
//     return true;
//   }


  getsettings() {
    const cPath = 'admin/settings';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        // const reversedItems = data.reverse();
        this.settinsGet = data ? data[0]?.basicDetailsData : ''; 

        this.basicDetailsData = {
          webname: this.settinsGet?.webname,
          webfriendlyname: this.settinsGet?.webfriendlyname,
          webTitle:  this.settinsGet?.webTitle,
          webDes:  this.settinsGet?.webDes,
          footertext:  this.settinsGet?.footertext,
          successStoryText:  this.settinsGet?.successStoryText,
          contactNumber:  this.settinsGet?.contactNumber,
          wekeywords:  this.settinsGet?.wekeywords,
          fulladdress:  this.settinsGet?.fulladdress,
          mapaddress:  this.settinsGet?.mapaddress,
          country:  this.settinsGet?.country,
          fb:  this.settinsGet?.socialLinks?.facebook,
          twitter:  this.settinsGet?.socialLinks?.twitter,
          insta:  this.settinsGet?.socialLinks?.instagram,
          fromEmail:  this.settinsGet?.fromEmail,
          toEmail:  this.settinsGet?.toEmail,
          landingPagePopup : this.settinsGet?.landingPagePopup
        };

        this.contactNumber = this.cleanContactNumber(this.basicDetailsData?.contactNumber)

        // this.selectedFileNameUL = this.settinsGet?.uploadLogo.url;
        // this.selectedFileNameFV = this.settinsGet?.uploadFavicon.url;
        // this.selectedFileNameFL = this.settinsGet?.uploadFooterIcon.url;
        // this.selectedFileNameMP = this.settinsGet?.uploadMalePlaceholder.url;
        // this.selectedFileNameFP = this.settinsGet?.uploadFemalePlaceholder.url;
        // this.selectedFileNameLB = this.settinsGet?.uploadLogoPageBanner.url;


        this.imageUrls = [this.settinsGet?.uploadLogo.url]
        this.imageUrlsFV = [this.settinsGet?.uploadFavicon.url]
        this.imageUrlsFL = [this.settinsGet?.uploadFooterIcon.url]
        this.imageMP = [this.settinsGet?.uploadMalePlaceholder.url]
        this.imageUrlsFP = [this.settinsGet?.uploadFemalePlaceholder.url]
        this.imageUrlsLB = [this.settinsGet?.uploadLogoPageBanner.url]


      },
      (err) => {
       }
    );
  }


  postsettings() {

    // if(this.imageUrls.length === 0 || this.imageUrlsFV.length === 0 || this.imageUrlsFL.length === 0 || this.imageMP.length === 0 || this.imageUrlsFP.length === 0 || this.imageUrlsLB.length === 0){
    //   Utils.showSuccessSnackBar(this.snackbar, 'Please add Images to continue.', 5000);

    //   return
    // }
    // const cPath = `admin/settings?webname=${this.basicDetailsData?.webname}&webfriendlyname=${this.basicDetailsData?.webfriendlyname}&webTitle=${this.basicDetailsData?.webTitle}&webDes=${this.basicDetailsData?.webDes}&footertext=${this.basicDetailsData?.footertext}&successStoryText=${this.basicDetailsData?.successStoryText}&contactNumber=${this.basicDetailsData?.contactNumber}&wekeywords=${this.basicDetailsData?.wekeywords}&fulladdress=${this.basicDetailsData?.fulladdress}&mapaddress=${this.basicDetailsData?.mapaddress}&country=${this.basicDetailsData?.country}&fromEmail=${this.basicDetailsData?.fromEmail}&toEmail=${this.basicDetailsData?.toEmail}&facebook=${this.basicDetailsData?.fb}&twitter=${this.basicDetailsData?.twitter}&instagram=${this.basicDetailsData?.insta}`;

    // const bodyObj= {}
    // this.restapi.postAPI(cPath, bodyObj).subscribe(
    //   (data) => {
    //     // const reversedItems = data.reverse();
    //     this.settinsGet = data
    //     this.getsettings()
    //   },
    //   (err) => {
    //    }
    // );
    console.log(this.settinsGet?.contactNumber);

    console.log(this.basicDetailsData?.contactNumber);
    console.log(this.removeCountryCode(this.basicDetailsData?.contactNumber));

    console.log(this.cleanContactNumber(this.basicDetailsData?.contactNumber));

    let formData = new FormData();
    // Append each file once to FormData
  for (const file of this.fileData) {
    formData.append("files", file, file.name);
  }
    this.http.post(
        `${environment.api_url}admin/settings?webname=${this.basicDetailsData?.webname}&webfriendlyname=${this.basicDetailsData?.webfriendlyname}&webTitle=${this.basicDetailsData?.webTitle}&webDes=${this.basicDetailsData?.webDes}&footertext=${this.basicDetailsData?.footertext}&successStoryText=${this.basicDetailsData?.successStoryText}&contactNumber=${this.removeCountryCode(this.basicDetailsData?.contactNumber)}&wekeywords=${this.basicDetailsData?.wekeywords}&fulladdress=${this.basicDetailsData?.fulladdress}&mapaddress=${this.basicDetailsData?.mapaddress}&country=${this.basicDetailsData?.country}&fromEmail=${this.basicDetailsData?.fromEmail}&toEmail=${this.basicDetailsData?.toEmail}&facebook=${this.basicDetailsData?.fb}&twitter=${this.basicDetailsData?.twitter}&instagram=${this.basicDetailsData?.insta}&landingPagePopup=${this.basicDetailsData?.landingPagePopup}`,
        formData,
        {
          reportProgress: true,
          observe: "events",
        }
      )
      .subscribe(
        (event) => {
          if (event.type === HttpEventType.UploadProgress) {
            // console.log(`Upload progress: ${progress}%`);
          } else if (event.type === HttpEventType.Response) {
            console.log("Upload complete:", event.body);
            setTimeout(() => {
              // this.educationFiles = [];
            }, 500);
            // this.getSS();
        Utils.showSuccessSnackBar(this.snackbar, 'Settings Updated successfully', 5000);
            this.getsettings()
           
          }
        },
        (error) => {
          console.error("Upload failed:", error);
          // this.educationFiles = [];
          // this.getSS();

          if(error?.error?.error?.description === "Request needs valid input."){
            Utils.showSuccessSnackBar(this.snackbar, 'Please add Images to continue.', 5000);
          }
        }
      );
  }



  // changePassword(){
    
  // }

  removeCountryCode(contactNumber: string): string {
    // Remove the "+91-" prefix if it exists
    return contactNumber.replace(/^\+91-\s*/, '');
  }
  


  saveLogo(type: string, files: File[]): void {
    this.maskPageLoader = true;
    this.statusText = 'Uploading in progress...'
    const formData = new FormData();
    for (const file of files) {
      formData.append("files", file, file.name);
    }
  
    let cPath = '';
    switch (type) {
      case 'logo':
        cPath = 'admin/settings/logo';
        break;
      case 'favicon':
        cPath = 'admin/settings/favicon';
        break;
      case 'banner':
        cPath = 'admin/settings/logo_page_banner';
        break;
      case 'footericon':
        cPath = 'admin/settings/footer_icon';
        break;
      case 'malePlaceholder':
        cPath = 'admin/settings/male_placeholder';
        break;
      case 'femalePlaceholder':
        cPath = 'admin/settings/female_placeholder';
        break;
      default:
        console.error("Invalid type:", type);
        return;
    }
  
    // this.restapi.postAPI(cPath, formData).subscribe(
    //   (response) => {
    //     console.log(`${type} upload successful:`, response);
    //   },
    //   (error) => {
    //     console.error(`${type} upload error:`, error);
    //   }
    // );
    this.http
      .post(
        // `${ environment.api_url }${cPath})}`,
        `${environment.api_url}${cPath}`,

        formData,
        {
          reportProgress: true,
          observe: "events",
        }
      )
      .subscribe(
        (event) => {
          if (event.type === HttpEventType.UploadProgress) {
            const progress = Math.round((100 * event.loaded) / event.total);
            console.log(`Upload progress: ${progress}%`);
          } else if (event.type === HttpEventType.Response) {
            // this.sessionService.setItemIntoSession(Resources.SessionStorageKeys.Images, this.imageUrls)
            // this.router.navigate(['/profile/edit-profile'])
            console.log("Upload complete:", event.body);
            // this.statusText = "Uploading completed....";

            setTimeout(() => {
              // Handle successful upload
              // this.verifyDocsByCategory();
              // this.getDocStatus();
              // this.fetchDopcsbycategory();
          this.statusText = 'Image uploading completed.'
          this.maskPageLoader = false;

this.getsettings();
              // this.educationFiles = [];
            }, 500);
          }
        },
        (error) => {
          this.maskPageLoader = false;
          this.statusText = 'Image upload failed...'

          console.error("Upload failed:", error);
          // this.isgovIdUploaded = false;
          // this.isSalarySlipUploaded = false;
          // this.isEducationUploaded = false;
          // this.getDocStatus();
        }
      );
  }

  onFileChange(event: any, type: string): void {
    const file = event.target.files[0]; // Only handle the first file
    if (file) {
      const selectedFileName = file.name; // Save file name if needed
      this.previewFile(file, type);
    }
  }
  
  private previewFile(file: File, type: string): void {
    // Validate file if needed
    if (this.validateFile(file)) {
      const reader = new FileReader();
      reader.onload = (e) => {
        // You can store preview URLs if needed
        const previewUrl = e.target?.result;
        console.log("Preview URL:", previewUrl);
      };
      reader.readAsDataURL(file);
  
      // Pass the original file object to saveLogo
      this.saveLogo(type, [file]);
    }
  }
  
  private validateFile(file: File): boolean {
    // Add validation logic if needed, e.g., file size, type
    return true;
  }

  cleanContactNumber(contactNumber: string): string {
    // Replace all occurrences of "+91-" and ensure only one remains
    return contactNumber.replace(/(\+91-\s*)+/g, "+91- ");
  }
  
  
  
}
