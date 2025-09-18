import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { HeaderComponent } from './common/header/header.component';
import { FooterComponent } from './common/footer/footer.component';
import { RestapiService } from '@services/restapi.service';
import { AppRoutingModule } from './app-routin.module';
import { HttpClientModule } from '@angular/common/http';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {NativeDateAdapter} from '@angular/material/core';
import { MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { SessionWarningComponent } from './dialogs/session-warning/session-warning.component';
import { MatDialogModule } from '@angular/material/dialog';

@NgModule({
  declarations: [
    AppComponent,
    FooterComponent, SessionWarningComponent
  ],
  imports: [
    AppRoutingModule,MatNativeDateModule,MatDatepickerModule,
    BrowserModule,
    NoopAnimationsModule,HttpClientModule,MatSnackBarModule,MatDialogModule
  ],
  providers: [RestapiService,NativeDateAdapter,
    { provide: MAT_DATE_LOCALE, useValue: 'en-GB' }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
