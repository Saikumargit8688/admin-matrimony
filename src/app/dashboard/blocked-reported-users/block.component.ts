import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import Resources from '@constants/resourses';
import Utils from '@constants/utils';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
import { ViewMatchComponent } from 'src/app/dialogs/profile-view-dialog/view-match.component';

@Component({
  selector: 'app-block',
  templateUrl: './block.component.html',
  styleUrls: ['./block.component.scss']
})
export class BlockComponent {
  reportedProfiles: any;
  blockedProfiles: any;
  isLoading: boolean;
  showReportedProfiles: boolean = true;
  showNonBlockedProfiles: boolean;
  selectedprofiles: any;
  adminStatus: any;
  adminBlockeddata: any;
  startIndex: number;
  paginationWindowSize: number;
  adminBlockedData: any;
  blockedmessages: any;



  constructor(private sessionService: SessionService, private restapi: RestapiService, private snackbar: MatSnackBar, private dialog: MatDialog) {
    this.getAdminBlock();

    this.getBlockprofilesAPI();
    this.adminStatus = this.sessionService.getItemFromSession(
      Resources.SessionStorageKeys.Admin
    );
  }

  refreshAPI() {
    this.getBlockprofilesAPI()
    this.getAdminBlock();

  }

  getBlockprofilesAPI() {
    this.isLoading = true;
    const cPath = 'admin/block-report';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.isLoading = false;

        console.log(data);
        this.reportedProfiles = data.filter(item => item.reported === 'Y')
        // this.blockedProfiles = data.filter(item => item.blocked === 'Y')
        this.reportedProfiles = this.reportedProfiles.sort((a, b) => {
          return (
            new Date(b.reportedAt).getTime() - new Date(a.reportedAt).getTime()
          );
        });

        // this.blockedProfiles = this.blockedProfiles.sort((a, b) => {
        //   return (
        //     new Date(b.blockedAt).getTime() - new Date(a.blockedAt).getTime()
        //   );
        // });
        // this.getAdminBlock(this.blockedProfiles)
        // // this.selectedprofiles = this.reportedProfiles

        this.calculatePagination();

      },

      (err) => {
        this.blockedProfiles = [];
        // this.getAdminBlock(this.blockedProfiles)
        this.reportedProfiles = []
        this.isLoading = false;

      }
    );
  }


  getAdminBlock() {
    this.isLoading = true;
    const cPath = 'admin/block_unblock';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        data.forEach(user => {
          user.blockedAt = user?.updatedAt;
        });

        this.adminBlockedData = data
        // const mergedArray = [...this.adminBlockedData];
        this.blockedProfiles = this.adminBlockedData.sort((a, b) => {
          return (
            new Date(b.blockedAt).getTime() - new Date(a.blockedAt).getTime()
          );
        });
        this.blockedProfiles = this.blockedProfiles?.filter(item => item.profileId)
        this.calculatePaginationP();

      },

      (err) => {
        this.isLoading = false;
        this.adminBlockedData = []

        // const mergedArray = [...this.adminBlockedData];
        // this.blockedProfiles = mergedArray.sort((a, b) => {
        //   return (
        //     new Date(b.blockedAt).getTime() - new Date(a.blockedAt).getTime()
        //   );
        // });
        // this.blockedProfiles = this.blockedProfiles?.filter(item => item.profileId)
        // this.calculatePaginationP();
      }
    );
  }

  onTabChange(data) { }
  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString("en-IN", { month: "short" }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }

  getCustomerAPIUsingProfile(data1, target) {
    console.log(data1);
    this.blockedmessages = data1
    const cPath = `customer/profiles/${data1.profileId}`;
    this.restapi.getAPI(cPath).subscribe(
      (data) => {

        if (target === 'soft') {
          this.deleteprofile(data[0])
        } else if (target === 'hard') {
          this.deleteprofileHard(data[0])

        }
      },
      (err) => {
        this.isLoading = false

        if (err?.error?.description == "NO profile found with the provided data.") {
          Utils.showSuccessSnackBar(this.snackbar, "NO profile found with the provided data.", 5000);

        } else {

        }
      }
    );
  }

  deleteprofile(data) {
    console.log(data);
    const cPath = 'admin/delete-profile';
    const bodyObj = {
      "customerId": data?.customerId,
      "profileId": data?.profileId,
      "reason": `Deleted From Admin - Reason:  ${this.blockedmessages?.reportedReason || this.blockedmessages?.blockedReason || this.blockedmessages?.message}`
    }
    this.restapi.deleteAPI(cPath, bodyObj).subscribe(
      (data) => {
        Utils.showSuccessSnackBar(this.snackbar, "Profile deleted successfully.", 5000);
        this.getAdminBlock()

      },

      (err) => {
        this.isLoading = false;
        Utils.showSuccessSnackBar(this.snackbar, "Unable to fetch profile details.", 5000);

      }
    );
  }

  deleteprofileHard(data) {
    console.log(data);
    console.log(data);
    const cPath =
      "customer/" +
      data.customerId +
      "/profile/" +
      data.profileId +
      "/delete-profile";
    const bodyObj = {
      reason: `Permanent Delete from Admin - Deleted by ${this.sessionService.getItemFromSession(Resources.SessionStorageKeys.Email)}`,
      source: 'Admin Portal',
      partnerName: 'Test',
      marriageFixed: 'test',
      yourStory: 'test',
    };
    this.restapi.postAPI(cPath, bodyObj).subscribe(
      (data) => {
        Utils.showSuccessSnackBar(this.snackbar, "Profile deleted successfully.", 5000);
        this.getAdminBlock()

      },

      (err) => {
        this.isLoading = false;
        Utils.showSuccessSnackBar(this.snackbar, "Unable to fetch profile details.", 5000);

      }
    );
  }

  BlockedProfiles() {
    this.showReportedProfiles = false;
    this.showNonBlockedProfiles = true;
    this.selectedprofiles = this.blockedProfiles

  }

  reportedButton() {
    this.showReportedProfiles = true;
    this.showNonBlockedProfiles = false;
    this.selectedprofiles = this.reportedProfiles


  }

  openprofile(data) {
    console.log(data);
    const dialogRef = this.dialog.open(ViewMatchComponent, {
      // width: window.innerWidth <= 767 ? '95vw' : '600px',
      autoFocus: false,
      disableClose: false,
      data: data,
    });
    return;
  }

  // pagination

  // pagination data

  paginatedData: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;
  totalPagesArray: number[] = [];

  // ngOnInit(): void {
  // }

  calculatePagination(): void {
    this.totalPages = Math.ceil(this.reportedProfiles.length / this.itemsPerPage);

    // Define the number of pages to display in the pagination window
    this.paginationWindowSize = 5; // Number of page buttons visible at a time
    this.updatePageData();
  }

  getPaginatedPages(): number[] {
    const start = Math.max(
      1,
      this.currentPage - Math.floor(this.paginationWindowSize / 2)
    );
    const end = Math.min(
      this.totalPages,
      start + this.paginationWindowSize - 1
    );
    return Array.from({ length: end - start + 1 }, (_, i) => i + start);
  }

  updatePageData(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    this.startIndex = startIndex;
    const endIndex = startIndex + this.itemsPerPage;
    console.log(startIndex, endIndex);
    this.paginatedData = this.reportedProfiles.slice(startIndex, endIndex);
    console.log(this.paginatedData);
  }

  goToPage(page: number): void {
    this.currentPage = page;
    this.updatePageData();
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePageData();
    }
  }

  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePageData();
    }
  }


  // pagination data approvals

  paginatedDataP: any[] = [];
  currentPageP: number = 1;
  itemsPerPageP: number = 10;
  totalPagesP: number = 0;
  totalPagesArrayP: number[] = [];
  paginationWindowSizeP: any;
  startIndexP: any
  // ngOnInit(): void {
  // }

  calculatePaginationP(): void {
    this.totalPagesP = Math.ceil(this.blockedProfiles.length / this.itemsPerPageP);

    // Define the number of pages to display in the pagination window
    this.paginationWindowSize = 5; // Number of page buttons visible at a time
    this.updatePageDataP();
  }

  getPaginatedPagesP(): number[] {
    const start = Math.max(
      1,
      this.currentPageP - Math.floor(this.paginationWindowSize / 2)
    );
    const end = Math.min(
      this.totalPagesP,
      start + this.paginationWindowSize - 1
    );
    return Array.from({ length: end - start + 1 }, (_, i) => i + start);
  }

  updatePageDataP(): void {
    const startIndex = (this.currentPageP - 1) * this.itemsPerPageP;
    this.startIndexP = startIndex;
    const endIndex = startIndex + this.itemsPerPageP;
    console.log(startIndex, endIndex);
    this.paginatedDataP = this.blockedProfiles.slice(startIndex, endIndex);
    console.log(this.paginatedDataP);
    this.isLoading = false
  }

  goToPageP(page: number): void {
    this.currentPageP = page;
    this.updatePageDataP();
  }

  nextPageP(): void {
    if (this.currentPageP < this.totalPagesP) {
      this.currentPageP++;
      this.updatePageDataP();
    }
  }

  prevPageP(): void {
    if (this.currentPageP > 1) {
      this.currentPageP--;
      this.updatePageDataP();
    }
  }


  unblock(data){
    console.log('363', data);
    const cPath = 'admin/block_unblock';
          const bodyObj = {
            customerId: data.customerId,
            profileId: data.profileId,
            status: data,
            message: 'Un blocked from Admin',
          };
          this.restapi.postAPI(cPath, bodyObj).subscribe(
            (data) => {
              // this.earnings = data
              Utils.showSuccessSnackBar(
                this.snackbar,
                'Profile unblocked successfully.',
                5000
              );

              this.refreshAPI();
            },
            (err) => {
              Utils.showSuccessSnackBar(
                this.snackbar,
                'Technical error occured.',
                5000
              );
            }
          );
  }
}
