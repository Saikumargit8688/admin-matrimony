import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { HomeComponent } from './dashboard-page/home.component';
import { CdkAccordionModule } from '@angular/cdk/accordion';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogModule } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import {MatMenuModule} from '@angular/material/menu';
import { SidenavComponent } from '../common/sidenav/sidenav.component';
import { CanvasJSAngularChartsModule } from '@canvasjs/angular-charts';
import { AboutComponent } from './about-page/about.component';
import { SuccessStoriesComponent } from './success-stories/success-stories.component';
import { SuccessstoryPopupComponent } from '../dialogs/add-success-story-dialog/successstory-popup.component';
import { SupportticketsComponent } from './supporttickets/supporttickets.component';
import { SupportPopupComponent } from '../dialogs/support-popup-NA/support-popup.component';
import { FeedbackComponent } from './feedback-contactus-page/feedback.component';
import { ApprovalsComponent } from './doc-approvals-page/approvals.component';
import { ImageViewComponent } from '../dialogs/approval-document-dialog/image-view.component';
import { SettingsComponent } from './settings-page/settings.component';
import { PaymentplansComponent } from './paymentplans/paymentplans.component';
import { MembershipplansComponent } from './membership-plans-page/membershipplans.component';
import { MembershipPopupComponent } from '../dialogs/membership-dialog/membership-popup.component';
import { PaymentPopupComponent } from '../dialogs/payment-dialog-NA/payment-popup.component';
import {MatSelectModule} from '@angular/material/select';
import {MatTabsModule} from '@angular/material/tabs';
import { AllprofilesComponent } from './profiles-page/allprofiles.component';
import { EarningsComponent } from './earnings-turnover-page/earnings.component';
import { ViewMatchComponent } from '../dialogs/profile-view-dialog/view-match.component';
import { HeaderComponent } from '../common/header/header.component';
import { CoupensComponent } from './coupens-page/coupens.component';
import { CoupensPopupComponent } from '../dialogs/coupens-dialog/coupens-popup.component';
// import { ReportsComponent } from './referralData/reports.component';
import { ReportsComponentModal } from '../dialogs/referral-reports-dialog/reports.component';
import { ReportsPayoutComponent } from './weekly-payout-reports/reports-payout.component';
import { BankDetailsComponent } from '../dialogs/bank-details-dialog/bank-details.component';
import { TransactionsComponent } from '../dialogs/payment-transactions-details-dialog/transactions.component';
import { ReportsComponent } from './referral-users-reports/reports.component';
import { BlockComponent } from './blocked-reported-users/block.component';
import { CreateUserComponent } from '../dialogs/create-admin-user-dialog/create-user.component';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { DeleteProfileComponent } from './deleted-profiles-page/delete-profile.component';
import { GenerateReportPopupComponent } from '../dialogs/generate-report-dialog/generate-report-popup.component';
import {MatTooltipModule} from '@angular/material/tooltip';


// import {MatButtonModule} from '@angular/material/button';
import {MatDatepickerModule} from '@angular/material/datepicker';
// import {MatInputModule} from '@angular/material/input';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MAT_DATE_LOCALE, NativeDateAdapter } from '@angular/material/core';
import { AdminUsersComponent } from '../common/admin-users/admin-users.component';
import { MainuserSponsordetailsComponent } from '../dialogs/sponsorcode-details-dialog/mainuser-sponsordetails.component';
import { MainuserCashbackDetailsComponent } from '../dialogs/incentive-details-dialog/mainuser-cashback-details.component';
import { RejectionMessageComponent } from '../dialogs/approval-rejection-dialog/rejection-message.component';
import { ReferredMmbersComponent } from '../dialogs/referred-members-NA/referred-mmbers.component';
import { ProfilesIncomeComponent } from '../dialogs/profiles-with-income-dialog/profiles-income.component';
import { CountDownComponent } from './count-down/count-down.component';

@NgModule({
  declarations: [
    CountDownComponent
,
    HomeComponent,
    SidenavComponent,
    AboutComponent,
    SuccessStoriesComponent,
    SuccessstoryPopupComponent,
    SupportticketsComponent,
    SupportPopupComponent,
    FeedbackComponent,ReferredMmbersComponent,
    ApprovalsComponent,MainuserSponsordetailsComponent,RejectionMessageComponent,
    ImageViewComponent,
    SettingsComponent,GenerateReportPopupComponent, MainuserCashbackDetailsComponent,
    PaymentplansComponent,PaymentPopupComponent,MembershipPopupComponent,
    MembershipplansComponent,BankDetailsComponent,
    AllprofilesComponent,TransactionsComponent,CreateUserComponent,AdminUsersComponent,ProfilesIncomeComponent,
    EarningsComponent,ViewMatchComponent,HeaderComponent, CoupensComponent,CoupensPopupComponent, ReportsComponent,ReportsComponentModal, ReportsPayoutComponent, BlockComponent, DeleteProfileComponent,
  ],
  imports: [
    CommonModule,MatSelectModule,MatFormFieldModule,MatDatepickerModule, 
    DashboardRoutingModule,
    MatExpansionModule,MatMenuModule,

    MatDialogModule,CdkAccordionModule,
    MatInputModule,
    MatCardModule,MatTabsModule,
    FormsModule,
    MatCheckboxModule,
    HttpClientModule,MatProgressBarModule,
    MatButtonModule,
    MatRadioModule,
    MatIconModule,MatTooltipModule,
    ReactiveFormsModule,CanvasJSAngularChartsModule
  ],
  // providers: [NativeDateAdapter,
  //   { provide: MAT_DATE_LOCALE, useValue: 'en-GB' }
  // ],

})
export class DashboardModule { }
