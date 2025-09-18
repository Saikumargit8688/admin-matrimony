import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import Utils from '@constants/utils';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.scss'],
})
export class FeedbackComponent {
  newUsers = [];
  norecords: boolean;
  feedback: boolean = true;
  contactus: boolean;
  feedbackData = [];
  // contactusData = [];
  adminStatus: any;
  isLoading1: boolean;
  isLoading: boolean;
  contactUsData1: any = [];
  paginationWindowSize: number;
  startIndex: number;

  constructor(
    private router: Router,
    private sessionService: SessionService,
    private restapi: RestapiService,
    private snackbar: MatSnackBar
  ) {
    this.feedbackdata();
    this.adminStatus = this.sessionService.getItemFromSession(
      Resources.SessionStorageKeys.Admin
    );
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
    if (data === 'feedback') {
      this.feedback = true;
      this.contactus = false;
      this.feedbackdata();
    } else if (data === 'contact') {
      this.feedback = false;
      this.contactus = true;
      this.contactUsData();
    }
  }

  refreshData(){
    this.feedbackdata();
    this.contactUsData();

    setTimeout(() => {
      Utils.showSuccessSnackBar(this.snackbar, 'Data refreshed succesfully', 5000);
    }, 3000);

  }

  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString("en-IN", { month: "short" }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }
  feedbackdata() {
    this.isLoading = true;
    const cPath = 'admin/feedback';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.feedbackData = data.sort((a, b) => {
          return (
            new Date(b.dateOfCreation).getTime() - new Date(a.dateOfCreation).getTime()
          );
        });;
        this.isLoading = false;
    this.calculatePagination();

      },
      (err) => {
        this.isLoading = false;
      }
    );
  }

  contactUsData() {
    this.isLoading1 = true;

    // const cPath = 'admin/contactUs?email=mahendra.rangani%40kriyaglobalitservices.com&status=OPEN';
    const cPath = 'admin/contactUs';

    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.contactUsData1 = data.sort((a, b) => {
          return (
            new Date(b.dateOfCreation).getTime() - new Date(a.dateOfCreation).getTime()
          );
        });
        this.isLoading1 = false;
    this.calculatePaginationP();

      },
      (err) => {
        this.isLoading1 = false;
      }
    );
  }

  onTabChange(event: any): void {
    console.log(event);
    const tabLabel = event.tab.textLabel;
    console.log(tabLabel);

    if(tabLabel === 'Feedback'){

      this.feedbackdata()
    } else if(tabLabel === 'Contact us'){
      this.contactUsData()

    }


  }


  // pagination data

  paginatedDataFeedback: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;
  totalPagesArray: number[] = [];

  // ngOnInit(): void {
  // }

  calculatePagination(): void {
    this.totalPages = Math.ceil(this.feedbackData.length / this.itemsPerPage);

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
    this.paginatedDataFeedback = this.feedbackData.slice(startIndex, endIndex);
    console.log(this.paginatedDataFeedback);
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

  paginatedDataContact: any[] = [];
  currentPageP: number = 1;
  itemsPerPageP: number = 10;
  totalPagesP: number = 0;
  totalPagesArrayP: number[] = [];
  paginationWindowSizeP: any;
  startIndexP: any
  // ngOnInit(): void {
  // }

  calculatePaginationP(): void {
    this.totalPagesP = Math.ceil(this.contactUsData1.length / this.itemsPerPageP);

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
    this.paginatedDataContact = this.contactUsData1.slice(startIndex, endIndex);
    console.log(this.paginatedDataContact);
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
}
