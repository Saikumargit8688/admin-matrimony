// import { Component } from '@angular/core';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Route, Router } from '@angular/router';
import Resources from '@constants/resourses';
import { SessionService } from '@services/session.service';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import { RestapiService } from '@services/restapi.service';
import Utils from '@constants/utils';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { ReportsComponentModal } from 'src/app/dialogs/referral-reports-dialog/reports.component';
import { BankDetailsComponent } from 'src/app/dialogs/bank-details-dialog/bank-details.component';
import { ReferredMmbersComponent } from 'src/app/dialogs/referred-members-NA/referred-mmbers.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { concatMap, from } from 'rxjs';
@Component({
  selector: 'app-reports-payout',
  templateUrl: './reports-payout.component.html',
  styleUrls: ['./reports-payout.component.scss'],
})
export class ReportsPayoutComponent {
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
  tempProfiles: any;
  maskPageLoader: boolean;
  statusText: string;
  referralData: any;
  paginationWindowSize: number;
  startIndex: number;
  years: number[];
  weeklyPayoutUsers: any[];
  exportData: any[];
  currentYear = new Date().getFullYear();
  weeklyPayoutUsersMergedData: any[];

  // reportsForm: formgroup
  constructor(
    private restapi: RestapiService,
    private sessionService: SessionService,
    private router: Router,
    public dialog: MatDialog,
    private fb: FormBuilder,
    private snackbar: MatSnackBar
  ) {
    this.years = this.getDynamicYears();

    // form = this.fb.group({
    //   year: [this.currentYear]  // set current year as default
    // });
    this.reportsForm = this.fb.group({
      // year: [this.currentYear, [Validators.required]],
      year: [, [Validators.required]],
      week: ['', [Validators.required]],
    });

    this.allProfiles = this.sessionService.getItemFromLocal(
      Resources.SessionStorageKeys.allProfiles
    );
    console.log('dscdsc', this.allProfiles);
    // this.activemembersAPI();
  }
  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString('en-IN', { month: 'short' }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }
  // all active members api - not using
  activemembersAPI() {
    this.maskPageLoader = true;
    this.statusText = 'Loading Data. Please wait....';
    const cPath = 'admin/customer_details';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        const uniqueData = data.reduce((acc, current) => {
          const duplicate = acc.find(
            (item) => item.profileId === current.profileId
          );
          if (!duplicate) {
            acc.push(current);
          }
          return acc;
        }, []);

        this.referralData = uniqueData.sort((a, b) => {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
        this.maskPageLoader = false;
        this.calculatePagination();
      },
      (err) => {
        this.maskPageLoader = false;
      }
    );
  }

  exportToExcel() {
    // Convert JSON data to a worksheet
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.exportData);

    // Create a new workbook and append the worksheet
    const workbook: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Profiles');

    // Generate an Excel file
    const excelBuffer: any = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array',
    });

    // Save the Excel file
    this.saveAsExcelFile(
      excelBuffer,
      `${this.selectedWeekData?.betweenDates} ${this.selectedWeekData?.year} payout reports`
    );
  }

  private saveAsExcelFile(buffer: any, fileName: string): void {
    const EXCEL_TYPE =
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';

    const data: Blob = new Blob([buffer], { type: EXCEL_TYPE });
    saveAs(data, `${fileName}_export_${new Date().getTime()}.xlsx`);
  }

  // referral details

  viewReports(data) {
    console.log('data', data);
    const dialogRef = this.dialog.open(ReferredMmbersComponent, {
      data: data,
      width: window.innerWidth <= 767 ? '95vw' : '700px',
      autoFocus: false,
    });
  }

  confirmUpdate(data) {
    console.log('data', data);
    const dialogRef = this.dialog.open(ConfirmStatusUpdatePopupComponent, {
      data: data,
      width: window.innerWidth <= 767 ? '95vw' : '500px',
      autoFocus: false,
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result && data?.accountNumber === null) {
        Utils.showErrorSnackBar(
          this.snackbar,
          'Bank Account details are Requested',
          5000
        );
        this.requestbankDetails(data);
        return;
      } else {
        if (result) {
          this.statusSettled(data);
        } else {
        }
      }
    });
  }

  statusSettled(data) {
    if (!data || !data.incentivePaymentIds || !Array.isArray(data.incentivePaymentIds)) {
      return;
    }
    this.maskPageLoader = true;
    this.statusText = 'Loading Data. Please wait....';

    const basePath = `admin/incentive-payment-status?customerId=${data.customerId}`;
  
    from(data.incentivePaymentIds)
      .pipe(
        concatMap((incentivePaymentId) => {
          console.log('incentivePaymentId', incentivePaymentId);
          const fullPath = `${basePath}&incentivePaymentId=${incentivePaymentId}`;
          return this.restapi.patchAPI(fullPath, {});
        })
      )
      .subscribe({
        next: (res) => {
          console.log('Status updated for one ID');
        },
        error: (err) => {
          console.error('Error during status update:', err);
          Utils.showErrorSnackBar(this.snackbar, 'Some settlements failed.', 5000);
          this.maskPageLoader = false;
        },
        complete: () => {
          console.log('All incentive statuses updated.');
          Utils.showErrorSnackBar(this.snackbar, 'All settlements completed.', 5000);
          this.weeklyPayouts(this.selectedWeekData);
        }
      });
  }
  

  // statusSettled(data) {
  //   const cPath = `admin/incentive-payment-status?customerId=${data?.customerId}&incentivePaymentId=${data?.incentivePaymentId}`;

  //   const bodyObj = [];
  //   this.restapi.patchAPI(cPath, bodyObj).subscribe(
  //     (data) => {
  //       // Utils.showErrorSnackBar(this.snackbar, 'Bank details email sent', 5000);
  //       this.weeklyPayouts(this.selectedWeekData);
  //       Utils.showErrorSnackBar(
  //         this.snackbar,
  //         'Settlement Status Updated Succesfully.',
  //         5000
  //       );
  //     },
  //     (err) => {
  //       // this.weeklyPayoutUsers = [];
  //       this.maskPageLoader = false;
  //     }
  //   );
  // }

  revertUpdateSequential(data) {
    if (!data || !Array.isArray(data.incentivePaymentIds)) {
      return;
    }

    this.maskPageLoader = true;
    this.statusText = 'Loading Data. Please wait....';
  
    const basePath = `admin/incentive-payment-status?customerId=${data.customerId}`;
  
    from(data.incentivePaymentIds)
      .pipe(
        concatMap((incentivePaymentId) => {
          const fullPath = `${basePath}&incentivePaymentId=${incentivePaymentId}&status=unsettled`;
          return this.restapi.patchAPI(fullPath, {});
        })
      )
      .subscribe({
        next: () => {
          console.log('Reverted status for one ID');
        },
        error: (err) => {
          console.error('Error reverting settlement:', err);
          Utils.showErrorSnackBar(this.snackbar, 'Some reverts failed.', 5000);
          this.maskPageLoader = false;
        },
        complete: () => {
          console.log('All incentive statuses reverted.');
          Utils.showErrorSnackBar(this.snackbar, 'All settlements reverted.', 5000);
          this.weeklyPayouts(this.selectedWeekData);
        }
      });
  }
  

  // revertUpdate(data){
  //   const cPath = `admin/incentive-payment-status?customerId=${data?.customerId}&incentivePaymentId=${data?.incentivePaymentId}&status=unsettled`;

  //   const bodyObj = [];
  //   this.restapi.patchAPI(cPath, bodyObj).subscribe(
  //     (data) => {
  //       // Utils.showErrorSnackBar(this.snackbar, 'Bank details email sent', 5000);
  //       this.weeklyPayouts(this.selectedWeekData);
  //       Utils.showErrorSnackBar(
  //         this.snackbar,
  //         'Settlement Status Reverted Succesfully.',
  //         5000
  //       );
  //     },
  //     (err) => {
  //       // this.weeklyPayoutUsers = [];
  //       this.maskPageLoader = false;
  //     }
  //   );
  // }

  // pagination data

  paginatedData: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;
  totalPagesArray: number[] = [];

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

    const filtered = this.referralData.filter((profile) => {
      const fullName = (profile.name || '').toLowerCase(); // Ensure fallback for null/undefined
      const profileId = (profile.profileId || '').toLowerCase();
      const age = (profile.emailId || '').toString().toLowerCase();
      const city = (profile.customerId || '').toLowerCase();

      return (
        fullName.includes(query) ||
        profileId.includes(query) ||
        age.includes(query) ||
        city.includes(query)
      );
    });

    this.filteredProfiles = filtered; // Store the filtered data
    this.currentPage = 1; // Reset to the first page after filtering
    this.calculatePagination(); // Recalculate pagination
  }

  calculatePagination(): void {
    const dataToPaginate = this.filteredProfiles?.length
      ? this.filteredProfiles
      : this.referralData;

    this.totalPages = Math.ceil(dataToPaginate.length / this.itemsPerPage);

    // Define the number of pages to display in the pagination window
    this.paginationWindowSize = 5; // Number of page buttons visible at a time
    this.updatePageData();
  }

  updatePageData(): void {
    const dataToPaginate = this.filteredProfiles?.length
      ? this.filteredProfiles
      : this.referralData;

    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;

    this.startIndex = startIndex;
    this.paginatedData = dataToPaginate.slice(startIndex, endIndex);

    console.log('Paginated Data:', this.paginatedData);
  }

  onChangeYear(event) {
    this.selectedYear = event?.value;
    this.generateWeeksForYear(event.value);
  }

  onChangeWeek(event) {
    console.log('event', event.value);
    this.selectedWeek = event.value;
    this.isLoading = true;
    this.showWeeklyReports = false;
    // this.weeklyReportsAPI();
  }

  getISOWeekNumber(date, year) {
    const tempDate = new Date(date);
    tempDate.setFullYear(year); // Adjust to the selected year
    tempDate.setUTCHours(0, 0, 0, 0);
    tempDate.setDate(tempDate.getDate() + 3 - (tempDate.getDay() || 7));
    const firstThursday = new Date(year, 0, 4);

    return Math.ceil(
      ((+tempDate - +firstThursday) / 86400000 + firstThursday.getDay() - 1) / 7
    );
  }

  filterWeeksUpToCurrent(weeks, year) {
    const currentDate = new Date();
    const currentWeek = this.getISOWeekNumber(currentDate, year); // Pass selected year

    return weeks.filter(
      (week) => week.year === year && week.weekNumber <= currentWeek
    );
  }


  generateWeeksForYear(year) {
  // Helper function to format date in local timezone as YYYY-MM-DD
  function formatDateLocal(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  let startOfYear = new Date(year, 0, 1); // Jan 1st
  let endOfYear = new Date(year, 11, 31); // Dec 31st

  let today = new Date();
  let currentYear = today.getFullYear();

  if (year === currentYear) {
    endOfYear = today;
  }

  let weeks = [];
  let weekNumber = 1;

  // Find the first Monday of the year
  let firstMonday = new Date(year, 0, 1);
  while (firstMonday.getDay() !== 1) {
    firstMonday.setDate(firstMonday.getDate() + 1);
  }

  // Handle partial week at start
  if (startOfYear.getDay() !== 1) {
    let partialWeekEnd = new Date(firstMonday);
    partialWeekEnd.setDate(firstMonday.getDate() - 1);

    weeks.push({
      year: year,
      weekNumber: weekNumber,
      betweenDates: `${startOfYear.getDate()} ${startOfYear.toLocaleString('default', { month: 'long' })} to ${partialWeekEnd.getDate()} ${partialWeekEnd.toLocaleString('default', { month: 'long' })}`,
      fromDate: formatDateLocal(startOfYear),
      toDate: formatDateLocal(partialWeekEnd),
    });

    weekNumber++;
    startOfYear = firstMonday;
  }

  // Generate weeks
  while (startOfYear <= endOfYear) {
    let endOfWeek = new Date(startOfYear);
    endOfWeek.setDate(startOfYear.getDate() + 6);

    if (year === currentYear && endOfWeek > today) {
      endOfWeek = today;
    }

    weeks.push({
      year: year,
      weekNumber: weekNumber,
      betweenDates: `${startOfYear.getDate()} ${startOfYear.toLocaleString('default', { month: 'long' })} to ${endOfWeek.getDate()} ${endOfWeek.toLocaleString('default', { month: 'long' })}`,
      fromDate: formatDateLocal(startOfYear),
      toDate: formatDateLocal(endOfWeek),
    });

    startOfYear.setDate(startOfYear.getDate() + 7);
    weekNumber++;

    if (year === currentYear && startOfYear > today) {
      break;
    }
  }

  // Filter for current year
  if (year === currentYear) {
    this.weeksJson = this.filterWeeksUpToCurrent(weeks, year);
  } else {
    this.weeksJson = weeks;
  }

  // ✅ Detect current week correctly
  const todayStr = formatDateLocal(today);
  const currentWeek = weeks.find((week) => {
    return todayStr >= week.fromDate && todayStr <= week.toDate;
  });

  console.log('currentWeek', currentWeek);

  if (currentWeek) {
    this.selectedWeek = currentWeek;
    this.reportsForm.controls['week'].setValue(currentWeek.weekNumber);

    const weekValu = { value: currentWeek.weekNumber };
    this.onChangeWeek(weekValu);

    var weekJsonData = this.weeksJson.filter(
      (data) => data?.weekNumber === currentWeek.weekNumber
    );

    console.log('weekJsonData', weekJsonData);
    this.onclickWeek(weekJsonData[0]);
    this.selectedWeekData = weekJsonData[0];
    this.showWeeklyReports = true;
  }

  return weeks;
}
  // generateWeeksForYear(year) {
  //   console.log('Generating weeks for:', year);

  //   let startOfYear = new Date(year, 0, 1); // January 1st
  //   let endOfYear = new Date(year, 11, 31); // Default to December 31st

  //   let today = new Date();
  //   let currentYear = today.getFullYear();

  //   if (year === currentYear) {
  //     endOfYear = today;
  //   }

  //   let weeks = [];
  //   let weekNumber = 1;

  //   let firstMonday = new Date(year, 0, 1);
  //   while (firstMonday.getDay() !== 1) {
  //     firstMonday.setDate(firstMonday.getDate() + 1);
  //   }

  //   if (startOfYear.getDay() !== 1) {
  //     let partialWeekEnd = new Date(firstMonday);
  //     partialWeekEnd.setDate(firstMonday.getDate() - 1);

  //     weeks.push({
  //       year: year,
  //       weekNumber: weekNumber,
  //       betweenDates: `${startOfYear.getDate()} ${startOfYear.toLocaleString(
  //         'default',
  //         { month: 'long' }
  //       )} to ${partialWeekEnd.getDate()} ${partialWeekEnd.toLocaleString(
  //         'default',
  //         { month: 'long' }
  //       )}`,
  //       fromDate: startOfYear.toISOString().split('T')[0],
  //       toDate: partialWeekEnd.toISOString().split('T')[0],
  //     });

  //     weekNumber++;
  //     startOfYear = firstMonday;
  //   }

  //   while (startOfYear <= endOfYear) {
  //     let endOfWeek = new Date(startOfYear);
  //     endOfWeek.setDate(startOfYear.getDate() + 6);

  //     if (year === currentYear && endOfWeek > today) {
  //       endOfWeek = today;
  //     }

  //     weeks.push({
  //       year: year,
  //       weekNumber: weekNumber,
  //       betweenDates: `${startOfYear.getDate()} ${startOfYear.toLocaleString(
  //         'default',
  //         { month: 'long' }
  //       )} to ${endOfWeek.getDate()} ${endOfWeek.toLocaleString('default', {
  //         month: 'long',
  //       })}`,
  //       fromDate: new Date(startOfYear).toISOString().split('T')[0],
  //       toDate: new Date(endOfWeek).toISOString().split('T')[0],
  //     });

  //     startOfYear.setDate(startOfYear.getDate() + 7);
  //     weekNumber++;

  //     if (year === currentYear && startOfYear > today) {
  //       break;
  //     }
  //   }

  //   if (year === currentYear) {
  //     this.weeksJson = this.filterWeeksUpToCurrent(weeks, year);
  //   } else {
  //     this.weeksJson = weeks;
  //   }

  //   // ✅ Select current week by default
  //   const todayStr = today.toISOString().split('T')[0];

  //   const currentWeek = weeks.find((week) => {
  //     return todayStr >= week.fromDate && todayStr <= week.toDate;
  //   });

  //   if (currentWeek) {
  //     this.selectedWeek = currentWeek; // store or bind this
  //     this.reportsForm.controls['week'].setValue(currentWeek.weekNumber); // if you're using Reactive Forms

  //     console.log('current week', currentWeek);
  //     // Call the function to set the selected week

  //     const weekValu = {
  //       value: currentWeek.weekNumber,
  //     };
  //     this.onChangeWeek(weekValu);

  //     var weekJsonData = this.weeksJson.filter(
  //       (data) => data?.weekNumber === currentWeek.weekNumber
  //     );
  //     console.log(weekJsonData);
  //     this.onclickWeek(weekJsonData[0]);
  //     this.selectedWeekData = weekJsonData[0];
  //     this.showWeeklyReports = true;
  //   }

  //   return weeks;
  // }

  

  onclickWeek(item) {
    console.log(item);
    this.selectedWeekData = item || item[0];
    this.showWeeklyReports = true;
    this.weeklyPayouts(item);
  }

  getDynamicYears(): number[] {
    const startYear = 2024;
    const currentYear = new Date().getFullYear();
    const years: number[] = [];

    for (let year = startYear; year <= currentYear; year++) {
      // Only up to the current year
      years.push(year);
    }

    return years;
  }

  weeklyPayouts(data) {
    this.maskPageLoader = true;
    this.statusText = 'Loading Data. Please wait....';
    // const cPath = `admin/weekly-payment-report`;
    const cPath = `admin/weekly-payment-report?fromDate=${data?.fromDate}&toDate=${data?.toDate}`;
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.weeklyPayoutUsers = data;
        this.maskPageLoader = false;

        // this.weeklyPayoutUsers = data?.filter(
        //   (item) => item.grossAmount !== null
        // );

        const rawData = this.weeklyPayoutUsers;

        // const merged = Object.values(
        //   rawData.reduce((acc, item) => {
        //     const profileId = item.profileId;

        //     // Convert to number or default to 0
        //     const promotionEarnings = Number(item.promotionEarnings) || 0;
        //     const netAmount = Number(item.netAmount) || 0;
        //     const grossAmount = Number(item.grossAmount) || 0;
        //     const tds = Number(item.tds) || 0;
        //     const walletCharges = Number(item.walletCharges) || 0;



        //     if (!acc[profileId]) {
        //       // Store a copy with numeric promotionEarnings and netAmount
        //       acc[profileId] = {
        //         ...item,
        //         promotionEarnings,
        //         netAmount,
        //         grossAmount,
        //         tds,
        //         walletCharges
        //       };
        //     } else {
        //       // Merge and sum up numeric values
        //       acc[profileId].promotionEarnings += promotionEarnings;
        //       acc[profileId].netAmount += netAmount;
        //       acc[profileId].grossAmount += grossAmount;
        //       acc[profileId].tds += tds;
        //       acc[profileId].walletCharges += walletCharges;

        //     }

        //     return acc;
        //   }, {} as Record<string, any>)
        // );

        // console.log('Merged Data:', merged);
        this.weeklyPayoutUsersMergedData = this.weeklyPayoutUsers
        this.exportData = this.weeklyPayoutUsersMergedData.map((data) => ({
          "Name": data?.firstName, // `firstname` field does not exist, using `accountHolderName`
          // "First Name": data?.firstName,
          'Customer Id': data?.customerId,
          'Profile Id': data?.profileId,
          'Account Holder Name': data?.accountHolderName || "NA",
          'Account Number': data?.accountNumber || "NA",
          'IFSC Code': data?.ifscCode || "NA",
          'Bank Address': data?.bankAddress || "NA",
          'Bank Name': data?.bankName || "NA",
          'Branch Name': data?.branchName || "NA",
          'Gross Amount': data?.grossAmount || 0,
          'TDS': data?.tds || 0,
          'Wallet Charges': data?.walletCharges || 0,
          'Net Amount': data?.netamount || 0,
          'Promotion Amount': data?.promotionEarnings || 0,
          'Total Earnings (Net + Promotion)': (data?.totalAmount),

        }));
      },
      (err) => {
        this.weeklyPayoutUsers = [];
        this.maskPageLoader = false;

        this.weeklyPayoutUsersMergedData = []
      }
    );
  }

  // request bank details

  requestbankDetails(data) {
    const cPath = `admin/bank-account?customerId=${data?.customerId}`;
    const bodyObj = [];
    this.restapi.postAPI(cPath, bodyObj).subscribe(
      (data) => {
        Utils.showErrorSnackBar(
          this.snackbar,
          'Bank Account details are Requested',
          5000
        );
      },
      (err) => {
        // this.weeklyPayoutUsers = [];
        this.maskPageLoader = false;
      }
    );
  }
}

// import { Component, Inject } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { Route, Router } from '@angular/router';
// import Resources from '@constants/resourses';
// import { SessionService } from '@services/session.service';
// import * as XLSX from 'xlsx';
// import { saveAs } from 'file-saver';
// import { RestapiService } from '@services/restapi.service';
// import Utils from '@constants/utils';
// import {
//   MAT_DIALOG_DATA,
//   MatDialog,
//   MatDialogRef,
// } from '@angular/material/dialog';
// import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  // selector: 'app-reports',
  templateUrl: './confirm-status-update-popup.html',
  // styleUrls: ['./reports.component.scss'],
})
export class ConfirmStatusUpdatePopupComponent {
  constructor(
    private restapi: RestapiService,
    private sessionService: SessionService,
    private router: Router,
    public dialog: MatDialog,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    private snackbar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  onCancel() {
    this.dialogRef.close(false);
  }

  onConfirm() {
    this.dialogRef.close(true);
  }
}
