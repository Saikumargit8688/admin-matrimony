import { Component } from '@angular/core';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import Utils from '@constants/utils';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
import { SuccessstoryPopupComponent } from 'src/app/dialogs/add-success-story-dialog/successstory-popup.component';

@Component({
  selector: 'app-success-stories',
  templateUrl: './success-stories.component.html',
  styleUrls: ['./success-stories.component.scss'],
})
export class SuccessStoriesComponent {
  storiesList: any[];
  selectedData: any;
  adminStatus: any;
  isLoading: boolean;

  constructor(
    private router: Router,
    public dialog: MatDialog,
    private sessionService: SessionService,
    private restapi: RestapiService,
    private snackbar: MatSnackBar
  ) {
    this.adminStatus = this.sessionService.getItemFromSession(
      Resources.SessionStorageKeys.Admin
    );

    this.storiesList = [
      // {"name": "test", image: "assets/images/1.jpeg", content: `Frequently asked questions - FAQ's adobe adobexd design faq figma frequently asked questions mobile`}
    ];

    this.storiesList =
      this.sessionService.getItemFromSession(
        Resources.SessionStorageKeys.SuccessStories
      ) || [];

    this.getSS();
  }

  frontend() {
    window.open('https://www.indiaweddings.in/', '_blank');
  }

  changePassword() {
    this.router.navigate(['/dashboard/settings']);
    // this.changePasswordS = true
  }
  settings() {
    this.router.navigate(['/dashboard/settings']);

    // this.stepSettings = true;
  }

  dashboard() {
    this.router.navigate(['dashboard']);
  }

  openDialog() {
    const dialogRef = this.dialog.open(SuccessstoryPopupComponent, {
      data: { name: 'membership', message: '', dataList: '' },
      width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
      if (result) {
        // this.storiesList.push(result?.data)
        // console.log(this.storiesList);
        // this.sessionService.setItemIntoSession(Resources.SessionStorageKeys.SuccessStories, this.storiesList)
        this.getSS();
      }
    });
  }

  selectPlan(event: MatCheckboxChange, data: any) {
    if (event.checked) {
      // Checkbox is checked
      this.selectedData = data;
    } else {
      // Checkbox is unchecked
      this.selectedData = null;
    }
    console.log(this.selectedData);
  }
  

  // editPopup() {
  //   const dialogRef = this.dialog.open(MembershippopupComponent, {
  //     data: { name: 'membership', message: '', dataList: this.selectedData },
  //     width: window.innerWidth <= 767 ? '95vw' : '750px',
  //     autoFocus: false,
  //   });

  //   dialogRef.afterClosed().subscribe(result => {

  //     if(result){

  //       console.log(result);
  //       console.log(result.data);

  //       const existingFormIndex = this.plansList.findIndex(form => form.id === result.data.id);
  //       console.log(existingFormIndex);

  //       if (existingFormIndex !== -1) {
  //         // Update the existing form data
  //         this.plansList[existingFormIndex] = {
  //           ...this.plansList[existingFormIndex],
  //           type: result?.data?.type,
  //           amountType: result?.data?.amountType,
  //           profile: result?.data?.profile,
  //           chat: result?.data?.chat,
  //           status: result?.data?.status,
  //           offers: result?.data?.offers,
  //           categoryName: result?.data?.categoryName,
  //           duration: result?.data?.duration,
  //           contacts: result?.data?.contacts,
  //           message: result?.data?.message,
  //           plan: result?.data?.plan,
  //           amount: result?.data?.amount,
  //           createdOn: new Date(),
  //           image: result?.data?.image
  //         };
  //       } else {
  //         // Create a new form data entry
  //         result = {
  //           type: result?.data?.type,
  //           amountType: result?.data?.amountType,
  //           profile: result?.data?.profile,
  //           chat: result?.data?.chat,
  //           status: result?.data?.status,
  //           offers: result?.data?.offers,
  //           categoryName: result?.data?.categoryName,
  //           duration: result?.data?.duration,
  //           contacts: result?.data?.contacts,
  //           message: result?.data?.message,
  //           plan: result?.data?.plan,
  //           amount: result?.data?.amount,
  //           createdOn: new Date(),
  //           image: result?.data?.image,
  //           id: result?.data?.id
  //         };
  //         this.plansList.push(result)
  //       console.log(this.plansList);
  //       }
  //     }

  //   });
  // }

  deletePlanById() {
    // this.storiesList = this.storiesList.filter(
    //   (plan) => plan.id !== this.selectedData?.id
    // );
    // this.sessionService.setItemIntoSession(
    //   Resources.SessionStorageKeys.SuccessStories,
    //   this.storiesList
    // );

    if(!this.selectedData){
      Utils.showErrorSnackBar(this.snackbar, 'Please select Story to Delete.', 5000);
        return;
    }
    const cPath = `admin/success-stories?customerId=${this.selectedData?.customerId}`;
    const bodyObj = {
      status: 'delete',
    };
    this.restapi.patchAPI(cPath, bodyObj).subscribe(
      (data) => {
        this.getSS();
        Utils.showErrorSnackBar(this.snackbar, 'Story deleted successfully.', 5000);

      },
      (err) => {
        this.isLoading = false;
        console.error(err);
      }
    );
  }

  getSS() {
    const cPath = 'admin/success-stories';

    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        console.log(data);
        this.storiesList = data?.sort((a, b) => {
          return (
            new Date(b.createdDate).getTime() -
            new Date(a.createdDate).getTime()
          );
        });

        this.storiesList = this.storiesList.filter(data => data.status !== 'deleted')
        this.isLoading = false;
        this.sessionService.setItemIntoSession(
          Resources.SessionStorageKeys.SuccessStories,
          this.storiesList
        );
      },
      (err) => {
        this.isLoading = false;
        console.error(err);
      }
    );
  }

  approveSuccessStory() {

    if(!this.selectedData){
      Utils.showErrorSnackBar(this.snackbar, 'Please select Story to Approve.', 5000);
        return;
    }
    const cPath = `admin/success-stories?customerId=${this.selectedData?.customerId}`;
    const bodyObj = {
      status: 'approved',
    };
    this.restapi.patchAPI(cPath, bodyObj).subscribe(
      (data) => {
        this.getSS();
        Utils.showErrorSnackBar(this.snackbar, 'Story approved successfully.', 5000);

      },
      (err) => {
        this.isLoading = false;
        console.error(err);
      }
    );
  }
}
