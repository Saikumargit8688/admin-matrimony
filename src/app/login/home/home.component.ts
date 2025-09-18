import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import Utils from '@constants/utils';
import { SessionService } from '@services/session.service';
import jwtEncode from 'jwt-encode';
import { RestapiService } from '@services/restapi.service';
import { environment } from '@environments/environment';
import { MatDialog } from '@angular/material/dialog';
import { ForgetPasswordPopupComponent } from 'src/app/dialogs/forget-password-popup/forget-password-popup.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  loginForm: FormGroup;
  hide = true;
  private secretKey: string = 'Kriya$321';
  token: string | undefined;
  captchaResolved: string = '';
  captchaRequired: boolean;
  siteKey = environment.capsitekey;

  constructor(
    private http: HttpClient,
    private router: Router,
    private fb: FormBuilder,
    private snackbar: MatSnackBar,
    private sessionService: SessionService,
    private restapi: RestapiService,
    public dialog: MatDialog
  ) {
    this.token = undefined;
    const emailregex =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    this.loginForm = this.fb.group({
      email: [
        '',
        [Validators.required, Validators.pattern(emailregex)],
      ],
      password: ['', [Validators.required]],
    });

    this.sessionService.clearLocalStorage();
    this.sessionService.clearSessionStorage();

    
  }

  resolved(captchaResponse: string) {
    console.log(`Resolved captcha with response: ${captchaResponse}`);
    this.captchaRequired = false;

    this.captchaResolved = captchaResponse;
  }

  encode(payload: any): string {
    return jwtEncode(payload, this.secretKey);
  }

  ngOnInit() {
    const input = [];

    console.log(
      'this.encode({ customerId: input  })',
      this.encode({ customerId: input })
    );
    this.sessionService.setItemIntoSession(
      Resources.SessionStorageKeys.ApiAccessToken,
      this.encode({ customerId: input })
    );
    console.log(window);

    if(window.location.hostname === 'localhost'){
      this.loginForm.patchValue({
        email: 'contact@indiaweddings.in',
        password: 'Z@aq1111'
      })
       
      
    }
  }

  login() {
    if(environment.environment === 'Dev'){
      this.captchaResolved = 'development'
    }

    this.sessionService.setItemIntoSession(
      Resources.SessionStorageKeys.Email, this.loginForm.value.email)
    
    this.captchaRequired = false;

    if (this.loginForm.valid) {
      console.log(this.captchaResolved);

      if(this.captchaResolved === ''){
        this.captchaRequired = true;
        return
      }
      const cPath = 'admin/login';
      const bodyObj = {
        emailId: this.loginForm.value.email,
        password: this.loginForm.value.password,
      };
      this.restapi.postAPI(cPath, bodyObj).subscribe(
        (data) => {
          if (data?.isValidCustomer === 'true') {
            setTimeout(() => {
              this.sessionService.setItemIntoSession(
                Resources.SessionStorageKeys.AccessToken,
                true
              );
              this.sessionService.setItemIntoSession(
                Resources.SessionStorageKeys.Admin,
                data?.AdminType
              );
              this.sessionService.setItemIntoSession(
                Resources.SessionStorageKeys.Email,
                this.loginForm.value.email
              );
              Utils.showSuccessSnackBar(
                this.snackbar,
                'Authentication success!',
                5000
              );
              this.router.navigate(['dashboard']);
            });
          }
        },
        (err) => {
          Utils.showSuccessSnackBar(
            this.snackbar,
            'Authentication Failed!',
            5000
          );
        }
      );
    } else {
      this.loginForm.markAllAsTouched();
      this.captchaRequired = true;

    }
  }

  forgetPassword(){
    const dialogRef = this.dialog.open(ForgetPasswordPopupComponent, {
          width: window.innerWidth <= 767 ? '95vw' : '600px',
          autoFocus: false,
          disableClose: true,
          // data: { email: 'Profile report.csv', data: this.allProfiles }
        });
  }
}
