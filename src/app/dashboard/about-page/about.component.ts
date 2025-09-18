import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import Utils from '@constants/utils';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
})
export class AboutComponent {
  aboutUs =
    'IndiaWeddings - the pioneer in online matrimony, is the most trusted matrimony service for Millions of Indians worldwide. IndiaWeddings has been recognised as the most trusted online matrimony service by the Brand Trust Report. We have also been featured in Limca Book of records for most number of documented marriages online. Our purpose is to build a better Bharat through happy marriages.';
  adminStatus: any;

  constructor(
    private router: Router,
    private restapi: RestapiService,
    private sessionService: SessionService,
    private snackbar: MatSnackBar
  ) {
    this.adminStatus = this.sessionService.getItemFromSession(
      Resources.SessionStorageKeys.Admin
    );

    this.about();
  }

  about() {
    const cPath = 'admin/about';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.aboutUs = data?.about;
      },
      (err) => {
        this.aboutUs =
          'IndiaWeddings - the pioneer in online matrimony, is the most trusted matrimony service for Millions of Indians worldwide. IndiaWeddings has been recognised as the most trusted online matrimony service by the Brand Trust Report. We have also been featured in Limca Book of records for most number of documented marriages online. Our purpose is to build a better Bharat through happy marriages.';
      }
    );
  }

  postabout() {
    const cPath = 'admin/about';
    const bodyObj = {
      about: this.aboutUs,
    };
    this.restapi.postAPI(cPath, bodyObj).subscribe(
      (data) => {
        this.about();
        Utils.showSuccessSnackBar(
          this.snackbar,
          'Data updated succesfully!',
          5000
        );
      },
      (err) => {
        Utils.showSuccessSnackBar(
          this.snackbar,
          'Technical error occured!',
          5000
        );
        this.aboutUs =
          'IndiaWeddings - the pioneer in online matrimony, is the most trusted matrimony service for Millions of Indians worldwide. IndiaWeddings has been recognised as the most trusted online matrimony service by the Brand Trust Report. We have also been featured in Limca Book of records for most number of documented marriages online. Our purpose is to build a better Bharat through happy marriages.';
      }
    );
  }
}
