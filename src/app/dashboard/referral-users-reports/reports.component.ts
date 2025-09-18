import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Route, Router } from '@angular/router';
import Resources from '@constants/resourses';
import { SessionService } from '@services/session.service';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { RestapiService } from '@services/restapi.service';
import Utils from '@constants/utils';
import { MatDialog } from '@angular/material/dialog';
import { ReportsComponentModal } from 'src/app/dialogs/referral-reports-dialog/reports.component';
import { BankDetailsComponent } from 'src/app/dialogs/bank-details-dialog/bank-details.component';
// import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']
})
export class ReportsComponent {
  UserDetails: any;
  reportsWeekly: boolean;
  reportsSch: boolean;
  reportsForm: FormGroup;
  showWeeklyReports: boolean = false;
  profileId: any;
  WeeklyDataData: {
    firstName: string;
    mobileNumber: string;
    email: string;
    referredBy: string;
    created_at: string;
    amount: number;
    status: string;
  }[];
  selectedWeek: any;
  weeksJson: any[];
  selectedWeekData: any;
  reportspayout: boolean;
  selectedYear: any;
  isLoading: boolean;
  scheduledData: any[];
  payoutData: any[];
  allProfiles: any;
  activemembersList: any;
  WeddingProfiles: any;
  promotorProfiles: any;
  maskPageLoader: boolean;
  statusText: string;
  paginationWindowSize: number;
  startIndex: number;
  searchStarted: boolean;

  constructor(
    private restapi: RestapiService,
    private sessionService: SessionService,
    private router: Router,
    public dialog: MatDialog,
    private fb: FormBuilder,
    // private snackbar: MatSnackBar
  ) {
    
    

    this.allProfiles = this.sessionService.getItemFromLocal(Resources.SessionStorageKeys.allProfiles);
    console.log('dscdsc', this.allProfiles);
    this.activemembersAPI()
  }
  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString("en-IN", { month: "short" }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }
  // all active members api
  activemembersAPI(){
    this.maskPageLoader = true;
    this.statusText = 'Loading Data. Please wait....';
    const cPath = 'admin/active-member-list?limit=100000&offset=0';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        const uniqueData = data.reduce((acc, current) => {
          const duplicate = acc.find(item => item.profileId === current.profileId);
          if (!duplicate) {
              acc.push(current);
          }
          return acc;
      }, []);
        this.activemembersList = uniqueData.sort((a, b) => {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });

        this.calculatePagination();
        // this.nonTempUsersdata = this.generateMonthWiseNonTempData();
        // console.log('Month-wise count data non temp:', this.nonTempUsersdata.monthDataArray);
        // console.log('Separated users by month non temp:', this.nonTempUsersdata.separatedUsers);

        // this.tempUsersdata = this.generateMonthWiseData();
        // console.log('Month-wise count data:', this.tempUsersdata.monthDataArray);
        // console.log('Separated users by month:', this.tempUsersdata.separatedUsers);

        // this.WeddingProfiles = this.activemembersList.filter(item => item.status === 'active')
        this.WeddingProfiles = this.activemembersList.filter(item => item.isPromoter !== 'N')

        this.promotorProfiles = this.activemembersList.filter(item => item.isPromoter === 'N');

    this.maskPageLoader = false;

      },
      (err) => {
        this.maskPageLoader = false;
    
      }
    );
  }

  viewbankDetails(data){
    console.log('data', data);
    const dialogRef = this.dialog.open(BankDetailsComponent, {
      data: data,
      // width: window.innerWidth <= 767 ? '95vw' : '1000px',
      autoFocus: false,
    });
  }

  exportToExcel() {
    // Define the JSON data

    // Convert JSON data to a worksheet
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(
      this.allProfiles
    );

    // Create a new workbook and append the worksheet
    const workbook: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Profiles");

    // Generate an Excel file
    const excelBuffer: any = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });

    // Save the Excel file
    this.saveAsExcelFile(excelBuffer, "ProfilesData");
  }

  private saveAsExcelFile(buffer: any, fileName: string): void {
    const EXCEL_TYPE =
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";

    const data: Blob = new Blob([buffer], { type: EXCEL_TYPE });
    saveAs(data, `${fileName}_export_${new Date().getTime()}.xlsx`);
  }



 

  // referral details

  viewReports(data){
    console.log('data', data);
    const dialogRef = this.dialog.open(ReportsComponentModal, {
      data: data,
      width: window.innerWidth <= 767 ? '95vw' : '900px',
      autoFocus: false,
    });
  }
  onChangeFilter(event) {
    console.log(event);
    console.log(event.target.value);
    this.itemsPerPage = parseInt(event.target.value);
    // this.maskPageLoader = true;
    this.calculatePagination(); // Recalculate pagination
  }

  // pagination data

  paginatedData: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;
  totalPagesArray: number[] = [];

  // ngOnInit(): void {
  // }

  // calculatePagination(): void {
  //   this.totalPages = Math.ceil(this.activemembersList.length / this.itemsPerPage);
  
  //   // Define the number of pages to display in the pagination window
  //   this.paginationWindowSize = 5; // Number of page buttons visible at a time
  //   this.updatePageData();
  // }
  
  getPaginatedPages(): number[] {
    const start = Math.max(1, this.currentPage - Math.floor(this.paginationWindowSize / 2));
    const end = Math.min(this.totalPages, start + this.paginationWindowSize - 1);
    return Array.from({ length: end - start + 1 }, (_, i) => i + start);
  }

  // updatePageData(): void {
  //   const startIndex = (this.currentPage - 1) * this.itemsPerPage;
  //   this.startIndex = startIndex
  //   const endIndex = startIndex + this.itemsPerPage;
  //   console.log(startIndex, endIndex);
  //   this.paginatedData = this.activemembersList.slice(startIndex, endIndex);
  //   console.log(this.paginatedData);
  // }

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

  searchQuery = '';
  filteredProfiles: any;

  filterData(): void {
    const query = this.searchQuery.toLowerCase();
    this.searchStarted = true; // Set the flag to indicate that a search has started
    const filtered = this.activemembersList.filter((profile) => {
      const fullName = (profile.firstName + ' ' + profile.lastName).toLowerCase();
      const profileId = (profile.profileId || '').toLowerCase();
      const age = (profile.age || '').toString();
      const city = (profile.city || '').toLowerCase(); // Ensure lowercase for comparison
      const motherTongue = (profile.motherTongue || '').toLowerCase(); // Ensure lowercase for comparison
  
      return (
        fullName.includes(query) ||
        profileId.includes(query) ||
        age.includes(query) ||
        city.includes(query) ||
        motherTongue.includes(query)
      );
    });
  
    this.filteredProfiles = filtered; // Store the filtered data
    this.currentPage = 1; // Reset to the first page after filtering
    this.calculatePagination(); // Recalculate pagination
  }

  calculatePagination(): void {
    // const dataToPaginate = this.filteredProfiles?.length ? this.filteredProfiles : this.activemembersList;
    const dataToPaginate = this.searchStarted ? this.filteredProfiles : this.activemembersList;
  
    this.totalPages = Math.ceil(dataToPaginate.length / this.itemsPerPage);
  
    // Define the number of pages to display in the pagination window
    this.paginationWindowSize = 5; // Number of page buttons visible at a time
    this.updatePageData();
  }

  clearSearch(){
    this.searchQuery = '';
    this.searchStarted = false; // Reset the flag when clearing the search
    this.calculatePagination(); // Recalculate pagination to show all data
  }

  updatePageData(): void {
    // const dataToPaginate = this.filteredProfiles?.length ? this.filteredProfiles : this.activemembersList;
    const dataToPaginate = this.searchStarted ? this.filteredProfiles : this.activemembersList;
  
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
  
    this.startIndex = startIndex;
    this.paginatedData = dataToPaginate.slice(startIndex, endIndex);
  
    console.log('Paginated Data:', this.paginatedData);
  }
}
