import { HttpClient } from '@angular/common/http';
import { Component, Inject } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import Utils from '@constants/utils';
import { environment } from '@environments/environment';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
import { clockwiseAngle } from 'ag-charts-community/dist/types/src/scene/util/sector';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-forget-password-popup',
  templateUrl: './forget-password-popup.component.html',
  styleUrls: ['./forget-password-popup.component.scss']
})
export class ForgetPasswordPopupComponent {
loginForm: FormGroup;
otpverify: FormGroup;
otpverify1: FormGroup;




  hide = true;
  hide1 = true;
  private secretKey: string = 'Kriya$321';
  token: string | undefined;
  captchaResolved: string = '';
  captchaRequired: boolean;
  siteKey = environment.capsitekey;

  isOTPSent: boolean = true;


  constructor(
    private http: HttpClient,
    private router: Router,
    private fb: FormBuilder,
    private snackbar: MatSnackBar,
    private sessionService: SessionService,
    private restapi: RestapiService,
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<any>,
    // private restapi: RestapiService,
  ) {
    this.token = undefined;
    const emailregex =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  
    this.loginForm = this.fb.group({
      password: ['', [Validators.required]],
      confirmPassword: ['', [Validators.required]],
    });
  
    this.otpverify = this.fb.group({
      email: [    this.sessionService.getItemFromSession(
            Resources.SessionStorageKeys.Email) || '', [Validators.required, Validators.pattern(emailregex)]],
    });
  
    this.otpverify1 = this.fb.group({
      otpverifyOTP: ['', [Validators.required]],
    });


    this.otpverify
      .get("email")
      ?.valueChanges.pipe(debounceTime(1000)) // Adjust the debounce time as needed
      .subscribe((value) => {
        this.sendOtpEmail();
      });
  }

  sendOtpEmail() {

    if (!this.otpverify.valid) {
      this.otpverify.markAllAsTouched();
      return;
    } else {
    // const cPath = `customer/registration/otp/email/${this.basicDetailsForm.value.email}`;
    const cPath = `admin/forgetPassword`;
    const bodyObj = {
      emailId: this.otpverify.value.email
    }
    this.restapi.postAPI(cPath, bodyObj).subscribe(
      (data) => {
        

        this.snackbar.open('OTP sent to EmailId Successfully', '', {
          duration: 5000,
          verticalPosition: 'top',
          horizontalPosition: 'center',
        });
      },
      (err) => {
        console.error(err);

        this.snackbar.open('Failed to send OTP.', '', {
          duration: 5000,
          verticalPosition: 'top',
          horizontalPosition: 'center',
        });
      }
    );
  }
  }
  

  otpVerified() {
    if (!this.otpverify.valid) {
      this.otpverify.markAllAsTouched();
      return;
    } else {
      if (!this.otpverify1.valid) {
        this.otpverify1.markAllAsTouched();
        return;
      } else {
        // Both forms are valid
        console.log(this.otpverify.value);
        console.log(this.otpverify1.value);

      //   const cPath = `customer/verify`;
      // const bodyObj = {
      //   emailId: this.otpverify1.value.otpverifyOTP
      // };
      // this.restapi.postAPI(cPath, bodyObj).subscribe(
      //   (data) => {
      //   this.isOTPSent = false;

      //     // Utils.showSuccessSnackBar(
      //     //   this.snackbar,
      //     //   "OTP sent to Email Successfully",
      //     //   5000
      //     // );

      //     this.snackbar.open('OTP sent to Email Successfully', '', {
      //       duration: 5000,
      //       verticalPosition: 'top',
      //       horizontalPosition: 'center',
      //     });
      //   },
      //   (err) => {
      //     console.error(err);
      //   }
      // );

      const cPath = `customer/registration/validate-otp`;
      const bodyObj = {
        otp: this.otpverify1.value.otpverifyOTP,
        emailId: this.otpverify.value.email
      };

  
      this.restapi.postAPI(cPath, bodyObj).subscribe(
        (data) => {
        this.isOTPSent = false;

          this.snackbar.open('OTP sent to Email Successfully', '', {
            duration: 5000,
            verticalPosition: 'top',
            horizontalPosition: 'center',
          });


        },
        (err) => {
          this.otpverify1.reset();
          this.otpverify1.markAllAsTouched();
          console.error(err);
          // this.snackbar.open('Invalid OTP', '', {
          //   duration: 5000,
          //   verticalPosition: 'top',
          //   horizontalPosition: 'center',
          // });
          Utils.showErrorSnackBar(this.snackbar, "Invalid OTP", 5000);
        }
      );
      }
    }
  
    
  
    
  }
  

  submit(){
    if(this.loginForm.valid){
      const cPath = 'admin/change-password';
            const bodyObj = {
              name: 'admin',
              emailId: this.otpverify.value.email,
              // currentPassword: this.currentPassword,
        isResetPassword: false,

              newPassword: this.loginForm.value.password,
              confirmPassword: this.loginForm.value.confirmPassword,
            };
        
            this.restapi.postAPI(cPath, bodyObj).subscribe(
              (data) => {
                this.isOTPSent = false;
                this.dialogRef.close();
                this.snackbar.open('Password Changed Successfully', '', {
                  duration: 5000,
                  verticalPosition: 'top',
                  horizontalPosition: 'center',
                });
              },
              (err) => {}
            );
    } else {
      this.loginForm.markAllAsTouched()
    }
  }

  close(){
    this.dialogRef.close();
  }
}
