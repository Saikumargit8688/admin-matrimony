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
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss'],
})
export class ReportsComponentModal {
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
  profileData: any;
  incentiveData: any;
  years: number[];

  constructor(
    private restapi: RestapiService,
    private sessionService: SessionService,
    private router: Router,
    public dialog: MatDialog,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    private snackbar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    console.log('data', this.data);
    this.payoutData = [];
    this.scheduledData = [];

    this.years = this.getDynamicYears();

    if (window.location.pathname == '/reports/weekly-sales-reports') {
      this.reportsWeekly = true;
      this.reportsSch = false;
      this.reportspayout = false;
    } else if (window.location.pathname == '/reports/scheduled-reports') {
      this.reportsSch = true;
      this.reportsWeekly = false;
      this.reportspayout = false;
    } else if (window.location.pathname == '/reports/payout-reports') {
      this.reportsSch = false;
      this.reportsWeekly = false;
      this.reportspayout = true;
    }
    this.reportsForm = this.fb.group({
      year: ['', [Validators.required]],
      week: ['', [Validators.required]],
    });

    this.WeeklyDataData = [
      // {
      //   firstName: "John",
      //   mobileNumber: "9876543210",
      //   email: "john.doe@example.com",
      //   referredBy: "Alice",
      //   created_at: "2023-09-15",
      //   amount: 1500.5,
      //   status: "Completed",
      // },
      // {
      //   firstName: "Emily",
      //   mobileNumber: "8765432109",
      //   email: "emily.smith@example.com",
      //   referredBy: "Bob",
      //   created_at: "2023-08-10",
      //   amount: 0.0,
      //   status: "Pending",
      // }
    ];

    this.allProfiles = this.sessionService.getItemFromLocal(
      Resources.SessionStorageKeys.allProfiles
    );
    console.log('dscdsc', this.allProfiles);
  }

  ngOnInit() {
    this.isLoading = true;
    this.getMemberData();

    this.getincentiveDetails();
  }

  getincentiveDetails() {
    const cPath = `admin/incentive_constants`;
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.incentiveData = data[0];
      },
      (err) => {
        console.error(err);
      }
    );
  }

  getMemberData() {
    const cPath = `customer/${this.data.customerId}/profile/${this.data.profileId}`;
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        console.log(data);
        this.profileData = data;
        this.isLoading = false;
        console.log('this.profileData', this.profileData);
        // this.referralId = data?.sponsorCode
      },
      (err) => {
        this.isLoading = false;
      }
    );
  }
  schSales() {
    this.router.navigate(['reports/scheduled-reports']);
  }

  weekSales() {
    this.router.navigate(['reports/weekly-sales-reports']);
  }

  onChangeYear(event) {
    this.selectedYear = event?.value;
    this.generateWeeksForYear(event.value);
  }

  onChangeWeek(event) {
    console.log('event', event);

    console.log('event', event.value);
    this.selectedWeek = event.value;
    this.isLoading = true;
    this.showWeeklyReports = false;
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
  //       betweenDates: `${startOfYear.getDate()} ${startOfYear.toLocaleString('default', { month: 'long' })} to ${partialWeekEnd.getDate()} ${partialWeekEnd.toLocaleString('default', { month: 'long' })}`,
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
  //       betweenDates: `${startOfYear.getDate()} ${startOfYear.toLocaleString('default', { month: 'long' })} to ${endOfWeek.getDate()} ${endOfWeek.toLocaleString('default', { month: 'long' })}`,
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
  
  //   const currentWeek = weeks.find(week => {
  //     return todayStr >= week.fromDate && todayStr <= week.toDate;
  //   });
  
  //   if (currentWeek) {
  //     this.selectedWeek = currentWeek; // store or bind this
  //     this.reportsForm.controls['week'].setValue(currentWeek.weekNumber); // if you're using Reactive Forms

  //     console.log('current week', currentWeek);
  //     // Call the function to set the selected week

  //     const weekValu = {
  //       value: currentWeek.weekNumber
  //     }
  //     this.onChangeWeek(weekValu)

  //     var weekJsonData = this.weeksJson.filter(data => data?.weekNumber === currentWeek.weekNumber)
  //     console.log(weekJsonData);
  //     this.onclickWeek(weekJsonData[0])
  //     this.selectedWeekData = weekJsonData[0];
  //   this.showWeeklyReports = true;
  //   }
  
  //   return weeks;
  // }

  // generateWeeksForYear(year) {
  //   console.log('Generating weeks for:', year);

  //   let startOfYear = new Date(year, 0, 1); // January 1st
  //   let endOfYear = new Date(year, 11, 31); // Default to December 31st

  //   let today = new Date(); // Current date
  //   let currentYear = today.getFullYear();

  //   // If generating weeks for the current year, limit to today's date
  //   if (year === currentYear) {
  //     endOfYear = today;
  //   }

  //   let weeks = [];
  //   let weekNumber = 1;

  //   // Handle the first partial week if Jan 1st is not a Monday
  //   if (startOfYear.getDay() !== 1) {
  //     let firstMonday = new Date(startOfYear);
  //     while (firstMonday.getDay() !== 1) {
  //       firstMonday.setDate(firstMonday.getDate() + 1);
  //     }

  //     let formattedStart = `${startOfYear.getDate()} ${startOfYear.toLocaleString(
  //       'default',
  //       { month: 'long' }
  //     )}`;
  //     let formattedEnd = `${
  //       firstMonday.getDate() - 1
  //     } ${firstMonday.toLocaleString('default', { month: 'long' })}`;

  //     weeks.push({
  //       year: year,
  //       weekNumber: weekNumber,
  //       betweenDates: `${formattedStart} to ${formattedEnd}`,
  //     });

  //     weekNumber++;
  //     startOfYear = firstMonday; // Move start to first Monday
  //   }

  //   // Generate full weeks
  //   while (startOfYear <= endOfYear) {
  //     let endOfWeek = new Date(startOfYear);
  //     endOfWeek.setDate(startOfYear.getDate() + 6); // Week ends on Sunday

  //     // If it's the current year, do not include future dates
  //     if (year === currentYear && endOfWeek > today) {
  //       endOfWeek = today;
  //     }

  //     let formattedStart = `${startOfYear.getDate()} ${startOfYear.toLocaleString(
  //       'default',
  //       { month: 'long' }
  //     )}`;
  //     let formattedEnd = `${endOfWeek.getDate()} ${endOfWeek.toLocaleString(
  //       'default',
  //       { month: 'long' }
  //     )}`;

  //     weeks.push({
  //       year: year,
  //       weekNumber: weekNumber,
  //       betweenDates: `${formattedStart} to ${formattedEnd}`,
  //     });

  //     startOfYear.setDate(startOfYear.getDate() + 7); // Move to next Monday
  //     weekNumber++;

  //     // Stop if we reach today's date in the current year
  //     if (year === currentYear && startOfYear > today) {
  //       break;
  //     }
  //   }
  //   // this.weeksJson = weeks;
  //   const currentYear1 = new Date().getFullYear();

  //   if (currentYear1 === year) {
  //     this.weeksJson = this.filterWeeksUpToCurrent(weeks, year);
  //   } else {
  //     this.weeksJson = weeks;
  //   }
  //   // this.weeksJson = this.filterWeeksUpToCurrent(weeks, year);

  //   // console.log(
  //   //   this.filterWeeksUpToCurrent(weeks, year)
  //   // );
  //   console.log(weeks);
  //   return weeks;
  // }

  // generateWeeksForYear(year) {
  //   console.log('Generating weeks for:', year);
  
  //   const formatDate = (date: Date): string => {
  //     const dd = String(date.getDate()).padStart(2, '0');
  //     const mm = String(date.getMonth() + 1).padStart(2, '0');
  //     const yyyy = date.getFullYear();
  //     return `${dd}/${mm}/${yyyy}`;
  //   };
  
  //   let startOfYear = new Date(year, 0, 1);
  //   let endOfYear = new Date(year, 11, 31);
  //   const today = new Date();
  //   const currentYear = today.getFullYear();
  
  //   if (year === currentYear) {
  //     endOfYear = today;
  //   }
  
  //   const weeks = [];
  //   let weekNumber = 1;
  
  //   let firstMonday = new Date(year, 0, 1);
  //   while (firstMonday.getDay() !== 1) {
  //     firstMonday.setDate(firstMonday.getDate() + 1);
  //   }
  
  //   if (startOfYear.getDay() !== 1) {
  //     let partialWeekEnd = new Date(firstMonday);
  //     partialWeekEnd.setDate(firstMonday.getDate() - 1);
  
  //     weeks.push({
  //       year,
  //       weekNumber,
  //       betweenDates: `${startOfYear.getDate()} ${startOfYear.toLocaleString('default', { month: 'long' })} to ${partialWeekEnd.getDate()} ${partialWeekEnd.toLocaleString('default', { month: 'long' })}`,
  //       fromDate: formatDate(startOfYear),
  //       toDate: formatDate(partialWeekEnd),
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
  //       year,
  //       weekNumber,
  //       betweenDates: `${startOfYear.getDate()} ${startOfYear.toLocaleString('default', { month: 'long' })} to ${endOfWeek.getDate()} ${endOfWeek.toLocaleString('default', { month: 'long' })}`,
  //       fromDate: formatDate(startOfYear),
  //       toDate: formatDate(endOfWeek),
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
  
  //   const todayStr = formatDate(today);
  
  //   const currentWeek = weeks.find(week => {
  //     const from = week.fromDate.split('/').reverse().join('/');
  //     const to = week.toDate.split('/').reverse().join('/');
  //     const todayIso = todayStr.split('/').reverse().join('/');
  //     return todayIso >= from && todayIso <= to;
  //   });
  
  //   if (currentWeek) {
  //     this.selectedWeek = currentWeek;
  //     this.reportsForm.controls['week'].setValue(currentWeek.weekNumber);
  
  //     const weekValu = { value: currentWeek.weekNumber };
  //     this.onChangeWeek(weekValu);
  
  //     const weekJsonData = this.weeksJson.filter(data => data?.weekNumber === currentWeek.weekNumber);
  //     this.onclickWeek(weekJsonData[0]);
  //     this.selectedWeekData = weekJsonData[0];
  //     this.showWeeklyReports = true;
  //   }
  
  //   return weeks;
  // }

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

  onclickWeek(item) {
    console.log(item);
    this.selectedWeekData = item;
    this.weeklyReportsAPI(item);

  }

  payout() {
    this.router.navigate(['reports/payout-reports']);
  }
  close() {
    this.dialogRef.close();
  }

  weeklyReportsAPI(data) {

    console.log('object', data);
    const cPath = `report?referralId=${this.profileData[0].sponsorCode}&fromDate=${data?.fromDate}&toDate=${data?.toDate}`;

    // const cPath = `report?referralId=${this.profileData[0].sponsorCode}&year=${this.selectedYear}&week=${this.selectedWeek}`;
    // const cPath = `reports?customer/${this.sessionService.getItemFromSession(
    //   Resources.SessionStorageKeys.CustomerId
    // )}&year=${this.selectedYear}&week=${this.selectedWeek}`;
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.showWeeklyReports = true;
        this.isLoading = false;
        console.log(data);
        this.WeeklyDataData = data.sort((a, b) => {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
      },
      (err) => {
        this.WeeklyDataData = [];

        this.isLoading = false;
        console.error(err);
        this.showWeeklyReports = false;
        Utils.showErrorSnackBar(
          this.snackbar,
          'No referral details found.',
          5000
        );
      }
    );
  }

  sceduledReports() {
    const cPath = `report?referralId=${this.profileData[0]?.sponsorCode}`;
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.isLoading = false;
        console.log(data);
        this.scheduledData = data.sort((a, b) => {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
      },
      (err) => {
        this.isLoading = false;
        console.error(err);
      }
    );
  }
  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString('en-IN', { month: 'short' }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }
  getpayoutInfoData() {
    // const cPath = `customer/payout-reports`;

    const cPath = `pay-out/report?customerId=${this.profileData[0]?.customerId}`;

    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.isLoading = false;
        console.log(data);
        this.payoutData = data.sort((a, b) => {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
      },
      (err) => {
        this.isLoading = false;
        console.error(err);
      }
    );
  }

  exportToExcel() {
    // Define the JSON data

    // Convert JSON data to a worksheet
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(
      this.WeeklyDataData
    );

    // Create a new workbook and append the worksheet
    const workbook: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Profiles');

    // Generate an Excel file
    const excelBuffer: any = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array',
    });

    // Save the Excel file
    this.saveAsExcelFile(excelBuffer, 'ProfilesData');
  }

  private saveAsExcelFile(buffer: any, fileName: string): void {
    const EXCEL_TYPE =
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';

    const data: Blob = new Blob([buffer], { type: EXCEL_TYPE });
    saveAs(data, `${fileName}_export_${new Date().getTime()}.xlsx`);
  }

  onTabChange(event: any): void {
    console.log(event);
    const tabLabel = event.tab.textLabel;
    console.log(tabLabel);

    if (tabLabel === 'Payout Reports') {
      this.getpayoutInfoData();
    } else if (tabLabel === 'Scheduled Reports') {
      this.sceduledReports();
    } else if (tabLabel === 'Weekly Reports') {
      // this.weeklyReportsAPI();
    }
  }
}
