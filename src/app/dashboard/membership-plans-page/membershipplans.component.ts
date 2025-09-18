import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
import { MembershipPopupComponent } from 'src/app/dialogs/membership-dialog/membership-popup.component';

@Component({
  selector: 'app-membershipplans',
  templateUrl: './membershipplans.component.html',
  styleUrls: ['./membershipplans.component.scss'],
})
export class MembershipplansComponent {
  plans = [];
  plansList: any[];
  selectedData: any;
  adminStatus: any;
  isLoading: boolean;
  groupedPlans: any;
  plansListNew: { [key: string]: any[]; };

  constructor(
    private restapi: RestapiService,
    private router: Router,
    public dialog: MatDialog,
    private sessionService: SessionService
  ) {
    this.adminStatus = this.sessionService.getItemFromSession(
      Resources.SessionStorageKeys.Admin
    );

    this.plans = [
      // {
      //   "plan": "Free",
      //   "status": "APPROVED",
      //   "type": "SilverPlan",
      //   "amountType": "Rs",
      //   "categoryName": "Membership Plan",
      //   "duration": 90,
      //   "amount": 4000,
      //   "contacts": 0,
      //   "profile": 0,
      //   "message": 0,
      //   "chat": "No",
      //   "createdOn": new Date(),
      //   "offers": "No Offer",
      //   "image": 'assets/plans/free.png'
      // },
      // {
      //   "plan": "Silver",
      //   "status": "UNAPPROVED",
      //   "type": "SilverPlan",
      //   "amountType": "Rs",
      //   "categoryName": "Membership Plan",
      //   "duration": 90,
      //   "amount": 4000,
      //   "contacts": 0,
      //   "profile": 0,
      //   "message": 0,
      //   "chat": "No",
      //   "createdOn": new Date(),
      //   "offers": "No Offer",
      //   "image": 'assets/plans/free.png'
      // }
    ];

    this.plansList = this.plans;
    this.membershipplansAPI();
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

  GetChildData(data) {
    console.log(data);
    if (data === 'approvedplans') {
      this.plansList = this.plans.filter((item) => item.status === 'APPROVED');
    } else if (data === 'plans') {
      this.plansList = this.plans.filter((item) => item.status);
    }
  }

  openDialog() {
    const dialogRef = this.dialog.open(MembershipPopupComponent, {
      data: { name: 'membership', message: '', dataList: '' },
      width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
      if (result) {
        // this.plansList.push(result?.data)
        console.log(this.plansList);

        this.postPlansAPI(result?.data);
      }
    });
  }

  selectPlan(data) {
    console.log(data);
    this.selectedData = data;
  }

  editPopup() {
    const dialogRef = this.dialog.open(MembershipPopupComponent, {
      data: { name: 'membership', message: '', dataList: this.selectedData },
      width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        console.log(result);
        console.log(result.data);

        console.log(this.plansList);
        const existingFormIndex = this.plansList.findIndex(
          (form) => form.planId === parseInt(result.data.planId)
        );
        console.log(existingFormIndex);

        if (existingFormIndex !== -1) {
          // Update the existing form data
          this.plansList[existingFormIndex] = {
            ...this.plansList[existingFormIndex],
            planId: result?.data?.planId,
            planname: result?.data?.planname,
            plantype: result?.data?.plantype,
            planamount: result?.data?.planamount,
            plandicount: result?.data?.plandicount,
            plandiscountamount: result?.data?.plandiscountamount,
            // categoryName: result?.data?.categoryName,
            // duration: result?.data?.duration,
            // contacts: result?.data?.contacts,
            // message: result?.data?.message,
            // plan: result?.data?.plan,
            // amount: result?.data?.amount,
            // createdOn: new Date(),
            // image: result?.data?.image
          };
          this.patchPlansAPI(result?.data)
        }
        
        // else {
        //   // Create a new form data entry
        //   result = {
        //     planId: result?.data?.planId,
        //     planname: result?.data?.planname,
        //     plantype: result?.data?.plantype,
        //     planamount: result?.data?.planamount,
        //     plandiscount: result?.data?.plandiscount,
        //     plandiscountamount: result?.data?.plandiscountamount,
        //     // categoryName: result?.data?.categoryName,
        //     // duration: result?.data?.duration,
        //     // contacts: result?.data?.contacts,
        //     // message: result?.data?.message,
        //     // plan: result?.data?.plan,
        //     // amount: result?.data?.amount,
        //     // createdOn: new Date(),
        //     // image: result?.data?.image,
        //     // id: result?.data?.id
        //   };
        //   // this.plansList.push(result);
        //   // console.log(this.plansList);
        // }
      }
    });
  }

  deletePlanById() {
    this.plansList = this.plansList.filter(
      (plan) => plan.planId !== this.selectedData?.planId
    );
  }

  // new apis

  // membershipplans

  membershipplansAPI() {
    this.isLoading = true;
    const cPath = 'admin/plans';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.plansList = data;
        this.isLoading = false;

        // this.plansListNew =  this.groupPlansByDuration(this.plansList);
        // console.log(this.groupPlansByDuration(this.plansList));

        
      },
      (err) => {
        this.isLoading = false;
      }
    );
  }

  postPlansAPI(data) {
    const cPath = `admin/plans`;
    const bodyObj = {
      planId: data.planId,
      planName: data.planname,
      priceDetails: {
        price: data.planamount,
        discount: data.plandiscountamount,
        'discount%': data.plandiscount,
      },
      discountPercent: data.plandiscount,
      duration: data.plantype,
      startDate: new Date(),
      endDate: new Date(),
      defaultPlan: 'N',
      isActive: data?.isActive
    };
    this.restapi.postAPI(cPath, bodyObj).subscribe(
      (data) => {
        this.membershipplansAPI();
      },
      (err) => {}
    );
  }

  patchPlansAPI(data) {
    console.log('PatchAPi data', data);
    const cPath = `admin/plans/${parseInt(data.planId)}`;
    const bodyObj = {
      "planId": parseInt(data.planId),
      "planName": data.planname,
      // "planId": 2,
      // "planName":"Gold",
      
      "discountPercentage": data?.plandiscount,
      "duration": parseInt(data?.plantype),
      "price": data?.planamount,
      "discountPrice": data?.plandiscountamount,
      "isActive": data?.isActive
    };
    this.restapi.patchAPI(cPath, bodyObj).subscribe(
      (data) => {
        this.membershipplansAPI();
      },
      (err) => {}
    );
  }


  // groupPlansByDuration(plans: any[]): { [key: string]: any[] } {
  //   return plans.reduce((groupedPlans, plan) => {
  //     const duration = plan.duration; // Get the duration value
  //     if (!groupedPlans[duration]) {
  //       groupedPlans[duration] = []; // Initialize the array for this duration if it doesn't exist
  //     }
  //     groupedPlans[duration].push(plan); // Add the current plan to the corresponding duration array
  //     return groupedPlans;
  //   }, {});
  // }
  // getGroupedKeys(): string[] {
  //   return Object.keys(this.groupedPlans);
  // }

  
}
