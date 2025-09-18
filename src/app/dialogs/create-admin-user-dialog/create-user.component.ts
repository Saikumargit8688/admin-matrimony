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
  selector: 'app-create-user',
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.scss'],
})
export class CreateUserComponent {
  createuser: FormGroup;
  hide: boolean = true
  constructor(
    private http: HttpClient,
    private router: Router,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    private snackbar: MatSnackBar,
    private sessionService: SessionService,
    private restapi: RestapiService
  ) {
    const emailregex =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    this.createuser = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.pattern(emailregex)]],
      password: ['', [Validators.required]],
      mobile: ['', [Validators.required]],
      adminType: ['', [Validators.required]],
    });
  }

  create() {

    if(this.createuser.valid){
      const cPath = 'admin/create-user';

      const bodyObj = {
        userName: this.createuser.value.name,
        emailId: this.createuser.value.email,
        password: this.createuser.value.password,
        mobile: this.createuser.value.mobile,
        adminType: this.createuser.value.adminType,
      };
      this.restapi.postAPI(cPath, bodyObj).subscribe(
        (data) => {
          Utils.showSuccessSnackBar(
            this.snackbar,
            'User created successfully!',
            5000
          );
  
          this.dialogRef.close();
        },
        (err) => {}
      );
    } else {
      this.createuser.markAllAsTouched()
    }
    
  }

  close(){
    this.dialogRef.close();

  }
}
