import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './dashboard-page/home.component';
import { AboutComponent } from './about-page/about.component';
import { SuccessStoriesComponent } from './success-stories/success-stories.component';
import { SupportticketsComponent } from './supporttickets/supporttickets.component';
import { FeedbackComponent } from './feedback-contactus-page/feedback.component';
import { ApprovalsComponent } from './doc-approvals-page/approvals.component';
import { SettingsComponent } from './settings-page/settings.component';
import { MembershipplansComponent } from './membership-plans-page/membershipplans.component';
import { PaymentplansComponent } from './paymentplans/paymentplans.component';
import { EarningsComponent } from './earnings-turnover-page/earnings.component';
import { AllprofilesComponent } from './profiles-page/allprofiles.component';
import { CoupensComponent } from './coupens-page/coupens.component';
// import { ReportsComponent } from './referralData/reports.component';
import { ReportsPayoutComponent } from './weekly-payout-reports/reports-payout.component';
import { ReportsComponent } from './referral-users-reports/reports.component';
import { BlockComponent } from './blocked-reported-users/block.component';
import { DeleteProfileComponent } from './deleted-profiles-page/delete-profile.component';

const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'about', component: AboutComponent},
  {path: 'admin-support', component: SupportticketsComponent},
  {path: 'approval', component: ApprovalsComponent},
  {path: 'feedback', component: FeedbackComponent},
  {path: 'membership', component: MembershipplansComponent},
  {path: 'payment-gateway', component: PaymentplansComponent},
  {path: 'earnings', component: EarningsComponent},
  {path: 'reports', component: ReportsComponent},
  {path: 'payout-reports', component: ReportsPayoutComponent},

  {path: 'delete-profiles', component: DeleteProfileComponent},

  
  
  {path: 'report-block', component: BlockComponent},

  {path: 'settings', component: SettingsComponent},
  {path: 'profiles', component: AllprofilesComponent},
  {path: 'success-stories', component: SuccessStoriesComponent},
  {path: 'coupens-and-offers', component: CoupensComponent}

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
