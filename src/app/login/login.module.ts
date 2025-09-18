import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginRoutingModule } from './login-routing.module';
import { HomeComponent } from './home/home.component';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';
import {FormsModule , ReactiveFormsModule } from '@angular/forms';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { MatCardModule } from '@angular/material/card';
import { HttpClientModule } from '@angular/common/http';
import {MatRadioModule} from '@angular/material/radio';
import {MatIconModule} from '@angular/material/icon'
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { RECAPTCHA_SETTINGS, RecaptchaFormsModule, RecaptchaModule, RecaptchaSettings } from 'ng-recaptcha';
import { environment } from '@environments/environment';
import { ForgetPasswordPopupComponent } from '../dialogs/forget-password-popup/forget-password-popup.component';

@NgModule({
  declarations: [
    HomeComponent,
    ForgetPasswordPopupComponent
  ],
  imports: [
    CommonModule,
    LoginRoutingModule,
    MatSnackBarModule,
    MatDialogModule,
    MatInputModule,
    MatExpansionModule,
    FormsModule,
    MatCheckboxModule,
    MatCardModule,
    HttpClientModule,
    MatButtonModule,
    MatRadioModule,
    MatIconModule,
    ReactiveFormsModule,
    RecaptchaModule
  ],
  providers: [
    {
      provide: RECAPTCHA_SETTINGS,
      useValue: {
        siteKey: environment.capsitekey,
      } as RecaptchaSettings,
    },
  ],
})
export class LoginModule { }
