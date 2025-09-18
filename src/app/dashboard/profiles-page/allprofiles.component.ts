import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
import { GenerateReportPopupComponent } from 'src/app/dialogs/generate-report-dialog/generate-report-popup.component';
import { ProfilesIncomeComponent } from 'src/app/dialogs/profiles-with-income-dialog/profiles-income.component';
import { ViewMatchComponent } from 'src/app/dialogs/profile-view-dialog/view-match.component';
import Utils from '@constants/utils';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Form, FormBuilder, FormGroup } from '@angular/forms';
import * as CryptoJS from 'crypto-js';
@Component({
  selector: 'app-allprofiles',
  templateUrl: './allprofiles.component.html',
  styleUrls: ['./allprofiles.component.scss'],
})
export class AllprofilesComponent {
  allProfiles: any[];
  chartOptions: any;
  chartOptionsTemp: any;
  ProfilesCount: any;
  maleProfiles: any;
  femaleprofiles: any;
  adminStatus: any;
  maleCount: any;
  femaleCount: any;
  activeProfiles: any[];
  promotorProfiles: any[];
  showActiveProfiles: boolean = true;
  showNonActiveProfiles: boolean;
  referralCount: { label: string; y: any }[];
  downloadingReport: boolean;
  malePromotor: any[];
  femalePromotor: any[];
  malePromotorCount: any;
  femaleCountPromotor: any;
  maskPageLoader: boolean;
  statusText: string;
  paginationWindowSize: number;
  startIndex: number;
  selectedIndex = 0;
  selectedUser: any;
  searchStarted: boolean = false;
  dateRangeFormW: FormGroup;
  dateRangeFormP: FormGroup;
  dateRangeFormPAM: FormGroup;

  paymentAttemptedmembers: any;



  constructor(
    public dialog: MatDialog,
    private router: Router,
    private restapi: RestapiService,
    private sessionService: SessionService,
    public snackbar: MatSnackBar,
        private fb: FormBuilder
    
  ) {


    console.log('Decpass',
      CryptoJS.AES.decrypt(
                'U2FsdGVkX18ahCchg7syiB1sfRAkzivN0GJ1l1ZaGZE=',
                'SEC@MATRIMONY'
              ).toString(CryptoJS.enc.Utf8)
    )

    this.dateRangeFormW = this.fb.group({
      range: this.fb.group({
        start: [null],
        end: [null],
      }),
    });

    this.dateRangeFormP = this.fb.group({
      rangep: this.fb.group({
        startp: [null],
        endp: [null],
      }),
    });


    this.dateRangeFormPAM = this.fb.group({
      rangepam: this.fb.group({
        startpam: [null],
        endpam: [null],
      }),
    });


    this.adminStatus = this.sessionService.getItemFromSession(
      Resources.SessionStorageKeys.Admin
    );

    this.selectedUser = this.sessionService.getItemFromSession(
      Resources.SessionStorageKeys.SelectedUserType
    );

    if (this.selectedUser === 'promotor') {
      this.selectedIndex = 1;

      setTimeout(() => {
        this.sessionService.removeItemFromSession(
          Resources.SessionStorageKeys.SelectedUserType
        );
      }, 3000);
    }

    this.allProfiles = this.sessionService.getItemFromLocal(
      Resources.SessionStorageKeys.allProfiles
    );
    console.log('dcfdc', this.allProfiles);

    if (!!this.allProfiles) {
      console.log('dcfdc', this.allProfiles);
      this.allProfiles = this.allProfiles?.sort((a, b) => {
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });
    }

    this.ProfilesCount = this.sessionService.getItemFromSession(
      Resources.SessionStorageKeys.profileCounts
    );
    this.chartOptions = {
      animationEnabled: true,
      // title:{
      // 	text: "Average Monthly Rainfall"
      // },
      axisX: {
        title: 'Months',
      },
      axisY: {
        title: 'Total members',
      },
      toolTip: {
        shared: true,
      },
      legend: {
        cursor: 'pointer',
        itemclick: function (e: any) {
          if (
            typeof e.dataSeries.visible === 'undefined' ||
            e.dataSeries.visible
          ) {
            e.dataSeries.visible = false;
          } else {
            e.dataSeries.visible = true;
          }
          e.chart.render();
        },
      },
      data: [
        {
          type: 'spline',
          showInLegend: true,
          name: 'Male',
          dataPoints: this.ProfilesCount?.maleCount,
        },
        {
          type: 'spline',
          showInLegend: true,
          name: 'Female',
          color: '#4caf50',
          dataPoints: this.ProfilesCount?.femaleCount,
        },
      ],
    };
    // this.chartOptionsTemp = {
    //   animationEnabled: true,
    //   // title:{
    //   // 	text: "Average Monthly Rainfall"
    //   // },
    //   axisX: {
    //     title: 'Months',
    //   },
    //   axisY: {
    //     title: 'Total members',
    //   },
    //   toolTip: {
    //     shared: true,
    //   },
    //   legend: {
    //     cursor: 'pointer',
    //     itemclick: function (e: any) {
    //       if (
    //         typeof e.dataSeries.visible === 'undefined' ||
    //         e.dataSeries.visible
    //       ) {
    //         e.dataSeries.visible = false;
    //       } else {
    //         e.dataSeries.visible = true;
    //       }
    //       e.chart.render();
    //     },
    //   },
    //   data: [
    //     {
    //       type: 'spline',
    //       showInLegend: true,
    //       name: 'Male',
    //       dataPoints: [],
    //     },
    //     {
    //       type: 'spline',
    //       showInLegend: true,
    //       name: 'Female',
    //       color: '#4caf50',
    //       dataPoints: [],
    //     },
    //   ],
    // };
  }
  ngOnInit() {
    this.allProfiles = this.sessionService.getItemFromLocal(
      Resources.SessionStorageKeys.allProfiles
    );
    this.activemembersAPI();
  }

  refreshProfiles() {
    this.activemembersAPI();
  }

  downloadReport() {
    const dialogRef = this.dialog.open(GenerateReportPopupComponent, {
      width: window.innerWidth <= 767 ? '95vw' : '600px',
      autoFocus: false,
      // disableClose: true,
      data: {
        name: this.showActiveProfiles
          ? 'Wedding Users Report.csv'
          : 'Promotor Users Report.csv',
        data: this.showActiveProfiles
          ? this.activeProfiles
          : this.promotorProfiles,
      },
    });
  }

  generateReport() {
    this.downloadingReport = true;
    setTimeout(() => {
      this.downloadingReport = false;
    }, 3000);
    // Convert JSON data to CSV format
    const csvRows = [];

    // Extract headers
    const headers = Object.keys(
      this.showNonActiveProfiles
        ? this.promotorProfiles[0]
        : this.activeProfiles[0]
    );
    csvRows.push(headers.join(','));

    // Loop through the data to create CSV rows
    for (const row of this.allProfiles) {
      const values = headers.map((header) => {
        const escaped = ('' + row[header]).replace(/"/g, '\\"'); // Escape double quotes
        return `"${escaped}"`;
      });
      csvRows.push(values.join(','));
    }

    // Create a CSV string
    const csvString = csvRows.join('\n');

    // Create a Blob from the CSV string
    const blob = new Blob([csvString], { type: 'text/csv' });

    // Create a link to download the file
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute(
      'download',
      this.showNonActiveProfiles
        ? 'Temperory Profile Report.csv'
        : 'Active Profile Report.csv'
    );
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString('en-IN', { month: 'short' }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }

  activemembersAPI() {
    this.maskPageLoader = true;
    this.statusText = 'Loading Data. Please wait....';

    const cPath = 'admin/active-member-list?limit=1000000&offset=0';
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
        console.log(uniqueData);

        this.allProfiles = uniqueData || [];
        this.allProfiles = this.allProfiles.sort((a, b) => {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
        console.log(this.allProfiles);

        this.sessionService.setItemIntoLocal(
          Resources.SessionStorageKeys.allProfiles,
          this.allProfiles
        );

        // this.activeProfiles = this.allProfiles.filter(
        //   (item) => item.status === 'active'
        // );
        this.activeProfiles = this.allProfiles.filter(
          (item) => item.isPromoter === 'N'
        );
        console.log(this.activeProfiles);

        this.calculatePagination();
        this.promotorProfiles = this.allProfiles.filter(
          (item) => item.isPromoter === 'Y'
        );

        this.calculatePaginationP();
        // this.promotorProfiles = this.allProfiles.filter(
        //   (item) => item.status === 'temp'
        // );


        this.paymentAttemptedmembers = this.allProfiles.filter(
          (item) => item.isPaidMember === 'no' && item.planType !== 'FREE'
        );
        console.log('Payment Attempted Members:', this.paymentAttemptedmembers);

        this.calculatePaginationPAM();

        this.maleProfiles = this.activeProfiles.filter(
          (item) => item.gender === 'Male'
        );
        this.femaleprofiles = this.activeProfiles.filter(
          (item) => item.gender === 'Female'
        );

        this.malePromotor = this.promotorProfiles.filter(
          (item) => item.gender === 'Male'
        );
        this.femalePromotor = this.promotorProfiles.filter(
          (item) => item.gender === 'Female'
        );
        // female profiles
        // this.femaleprofiles = this.activeProfiles?.filter((item) => item.gender === 'Female');
        // this.sessionService.setItemIntoLocal(
        //   Resources.SessionStorageKeys.FProfiles,
        //   this.femaleprofiles
        // );

        // Male profiles

        // this.maleProfiles = this.activeProfiles?.filter((item) => item.gender === 'Male');
        this.sessionService.setItemIntoLocal(
          Resources.SessionStorageKeys.MProfiles,
          this.maleProfiles
        );
        this.maskPageLoader = false;

        // load charts data
        this.loadCharts();

        // // Store data into session
        // this.profileDataStoring();
      },
      (err) => {
        this.maskPageLoader = false;
        this.allProfiles = [];
        // this.dataLoading = true;
      }
    );
  }

  onTabChange(event) {
    this.loadCharts();
  }
  loadCharts() {
    // // male count
    // // Initialize an object to count profiles per month
    // const monthlyCounts = {};
    // // Loop through the data to count profiles by month
    // this.maleProfiles.forEach((profile) => {
    //   if (profile.createdAt) {
    //     // Extract the month from the createdAt date
    //     const month = new Date(profile.createdAt).toLocaleString('default', {
    //       month: 'short',
    //     });
    //     // Initialize the count for the month if it doesn't exist
    //     if (!monthlyCounts[month]) {
    //       monthlyCounts[month] = 0;
    //     }
    //     // Increment the count for the month
    //     monthlyCounts[month]++;
    //   }
    // });
    // // Transform the count object into the desired output format
    // const result = Object.keys(monthlyCounts).map((month) => {
    //   return { label: month, y: monthlyCounts[month] };
    // });
    // this.maleCount = result;
    // console.log('result', result);
    // // Female count
    // // Initialize an object to count profiles per month
    // const monthlyCounts1 = {};
    // // Loop through the data to count profiles by month
    // this.femaleprofiles.forEach((profile) => {
    //   if (profile.createdAt) {
    //     // Extract the month from the createdAt date
    //     const month = new Date(profile.createdAt).toLocaleString('default', {
    //       month: 'short',
    //     });
    //     // Initialize the count for the month if it doesn't exist
    //     if (!monthlyCounts1[month]) {
    //       monthlyCounts1[month] = 0;
    //     }
    //     // Increment the count for the month
    //     monthlyCounts1[month]++;
    //   }
    // });
    // // Transform the count object into the desired output format
    // const result1 = Object.keys(monthlyCounts1).map((month) => {
    //   return { label: month, y: monthlyCounts1[month] };
    // });
    // this.femaleCount = result1;
    // console.log('result', result);
    const getSortedUniqueMonths = (profiles: any[]) => {
      const months = new Set<string>();
      profiles.forEach((profile) => {
        if (profile.createdAt) {
          const month = new Date(profile.createdAt).toLocaleString('default', {
            month: 'short',
          });
          months.add(month);
        }
      });

      // Convert the set to an array and sort based on chronological order
      const allMonths = [
        'Jan',
        'Feb',
        'Mar',
        'Apr',
        'May',
        'Jun',
        'Jul',
        'Aug',
        'Sep',
        'Oct',
        'Nov',
        'Dec',
      ];
      return Array.from(months).sort(
        (a, b) => allMonths.indexOf(a) - allMonths.indexOf(b)
      );
    };

    // Collect all unique months from both male and female profiles
    const uniqueMonths = getSortedUniqueMonths([
      ...this.maleProfiles,
      ...this.femaleprofiles,
    ]);

    // Male count
    const maleCounts = {};
    this.maleProfiles.forEach((profile) => {
      if (profile.createdAt) {
        const month = new Date(profile.createdAt).toLocaleString('default', {
          month: 'short',
        });
        maleCounts[month] = (maleCounts[month] || 0) + 1;
      }
    });

    // Create male result dynamically
    const maleResult = uniqueMonths.map((month) => ({
      label: month,
      y: maleCounts[month] || 0,
    }));
    this.maleCount = maleResult;
    console.log('Male Result:', maleResult);

    // Female count
    const femaleCounts = {};
    this.femaleprofiles.forEach((profile) => {
      if (profile.createdAt) {
        const month = new Date(profile.createdAt).toLocaleString('default', {
          month: 'short',
        });
        femaleCounts[month] = (femaleCounts[month] || 0) + 1;
      }
    });

    // Create female result dynamically
    const femaleResult = uniqueMonths.map((month) => ({
      label: month,
      y: femaleCounts[month] || 0,
    }));
    this.femaleCount = femaleResult;
    console.log('Female Result:', femaleResult);

    // line chart
    this.chartOptions = {
      animationEnabled: true,
      axisX: {
        title: 'Months',
      },
      axisY: {
        title: 'Total members',
      },
      toolTip: {
        shared: true,
      },
      legend: {
        cursor: 'pointer',
        itemclick: function (e: any) {
          if (
            typeof e.dataSeries.visible === 'undefined' ||
            e.dataSeries.visible
          ) {
            e.dataSeries.visible = false;
          } else {
            e.dataSeries.visible = true;
          }
          e.chart.render();
        },
      },
      data: [
        {
          type: 'spline',
          showInLegend: true,
          name: 'Male',
          dataPoints: this.maleCount,
        },
        {
          type: 'spline',
          showInLegend: true,
          name: 'Female',
          color: '#4caf50',
          dataPoints: this.femaleCount,
        },
      ],
    };

    // Promotot data
    // Initialize an object to count profiles per month
    const monthlyCountsP = {};
    // Loop through the data to count profiles by month
    this.malePromotor.forEach((profile) => {
      if (profile.createdAt) {
        // Extract the month from the createdAt date
        const month = new Date(profile.createdAt).toLocaleString('default', {
          month: 'short',
        });
        // Initialize the count for the month if it doesn't exist
        if (!monthlyCountsP[month]) {
          monthlyCountsP[month] = 0;
        }
        // Increment the count for the month
        monthlyCountsP[month]++;
      }
    });
    // Transform the count object into the desired output format
    const result2 = Object.keys(monthlyCountsP).map((month) => {
      return { label: month, y: monthlyCountsP[month] };
    });
    this.malePromotorCount = result2;
    console.log('result', result2);
    // Female count
    // Initialize an object to count profiles per month
    const monthlyCountsP1 = {};
    // Loop through the data to count profiles by month
    this.femalePromotor.forEach((profile) => {
      if (profile.createdAt) {
        // Extract the month from the createdAt date
        const month = new Date(profile.createdAt).toLocaleString('default', {
          month: 'short',
        });
        // Initialize the count for the month if it doesn't exist
        if (!monthlyCountsP1[month]) {
          monthlyCountsP1[month] = 0;
        }
        // Increment the count for the month
        monthlyCountsP1[month]++;
      }
    });
    // Transform the count object into the desired output format
    const result3 = Object.keys(monthlyCountsP1).map((month) => {
      return { label: month, y: monthlyCountsP1[month] };
    });
    this.femaleCountPromotor = result3;
    console.log('result3', result3);
    // console.log('result2', result2);
    this.chartOptionsTemp = {
      animationEnabled: true,
      axisX: {
        title: 'Months',
      },
      axisY: {
        title: 'Total members',
      },
      toolTip: {
        shared: true,
      },
      legend: {
        cursor: 'pointer',
        itemclick: function (e: any) {
          if (
            typeof e.dataSeries.visible === 'undefined' ||
            e.dataSeries.visible
          ) {
            e.dataSeries.visible = false;
          } else {
            e.dataSeries.visible = true;
          }
          e.chart.render();
        },
      },
      data: [
        {
          type: 'spline',
          showInLegend: true,
          name: 'Male',
          dataPoints: this.malePromotorCount || [],
        },
        {
          type: 'spline',
          showInLegend: true,
          name: 'Female',
          color: '#4caf50',
          dataPoints: this.femaleCountPromotor || [],
        },
      ],
    };
  }

  viewprofile(data) {
    const dialogRef = this.dialog.open(ViewMatchComponent, {
      width: window.innerWidth <= 767 ? '95vw' : '800px',
      autoFocus: false,
      disableClose: false,
      data: data,
    });
    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);
      this.activemembersAPI();
    });
    // return;
  }

  activeProfilesButton() {
    console.log('act');
    this.showActiveProfiles = true;
    this.showNonActiveProfiles = false;
    // Initialize an object to count profiles per month
    const monthlyCounts = {};
    // Loop through the data to count profiles by month
    this.maleProfiles.forEach((profile) => {
      if (profile.createdAt) {
        // Extract the month from the createdAt date
        const month = new Date(profile.createdAt).toLocaleString('default', {
          month: 'short',
        });
        // Initialize the count for the month if it doesn't exist
        if (!monthlyCounts[month]) {
          monthlyCounts[month] = 0;
        }
        // Increment the count for the month
        monthlyCounts[month]++;
      }
    });
    // Transform the count object into the desired output format
    const result = Object.keys(monthlyCounts).map((month) => {
      return { label: month, y: monthlyCounts[month] };
    });
    this.maleCount = result;
    console.log('result', result);
    // Female count
    // Initialize an object to count profiles per month
    const monthlyCounts1 = {};
    // Loop through the data to count profiles by month
    this.femaleprofiles.forEach((profile) => {
      if (profile.createdAt) {
        // Extract the month from the createdAt date
        const month = new Date(profile.createdAt).toLocaleString('default', {
          month: 'short',
        });
        // Initialize the count for the month if it doesn't exist
        if (!monthlyCounts1[month]) {
          monthlyCounts1[month] = 0;
        }
        // Increment the count for the month
        monthlyCounts1[month]++;
      }
    });
    // Transform the count object into the desired output format
    const result1 = Object.keys(monthlyCounts1).map((month) => {
      return { label: month, y: monthlyCounts1[month] };
    });
    this.femaleCount = result1;
    console.log('result', result);

    // line chart

    this.chartOptions = {
      animationEnabled: true,
      axisX: {
        title: 'Months',
      },
      axisY: {
        title: 'Total members',
      },
      toolTip: {
        shared: true,
      },
      legend: {
        cursor: 'pointer',
        itemclick: function (e: any) {
          if (
            typeof e.dataSeries.visible === 'undefined' ||
            e.dataSeries.visible
          ) {
            e.dataSeries.visible = false;
          } else {
            e.dataSeries.visible = true;
          }
          e.chart.render();
        },
      },
      data: [
        {
          type: 'spline',
          showInLegend: true,
          name: 'Male',
          dataPoints: this.maleCount,
        },
        {
          type: 'spline',
          showInLegend: true,
          name: 'Female',
          color: '#4caf50',
          dataPoints: this.femaleCount,
        },
      ],
    };
  }

  notActiveProfiles() {
    console.log('not act');
    this.showActiveProfiles = false;
    this.showNonActiveProfiles = true;
    // Initialize an object to count profiles per month
    const monthlyCounts = {};
    // Loop through the data to count profiles by month
    this.malePromotor.forEach((profile) => {
      if (profile.createdAt) {
        // Extract the month from the createdAt date
        const month = new Date(profile.createdAt).toLocaleString('default', {
          month: 'short',
        });
        // Initialize the count for the month if it doesn't exist
        if (!monthlyCounts[month]) {
          monthlyCounts[month] = 0;
        }
        // Increment the count for the month
        monthlyCounts[month]++;
      }
    });
    // Transform the count object into the desired output format
    const result = Object.keys(monthlyCounts).map((month) => {
      return { label: month, y: monthlyCounts[month] };
    });
    this.malePromotorCount = result;
    console.log('result', result);
    // Female count
    // Initialize an object to count profiles per month
    const monthlyCounts1 = {};
    // Loop through the data to count profiles by month
    this.femalePromotor.forEach((profile) => {
      if (profile.createdAt) {
        // Extract the month from the createdAt date
        const month = new Date(profile.createdAt).toLocaleString('default', {
          month: 'short',
        });
        // Initialize the count for the month if it doesn't exist
        if (!monthlyCounts1[month]) {
          monthlyCounts1[month] = 0;
        }
        // Increment the count for the month
        monthlyCounts1[month]++;
      }
    });
    // Transform the count object into the desired output format
    const result1 = Object.keys(monthlyCounts1).map((month) => {
      return { label: month, y: monthlyCounts1[month] };
    });
    this.femaleCountPromotor = result1;
    console.log('result', result);
    // console.log('result2', result2);
    this.chartOptionsTemp = {
      animationEnabled: true,
      axisX: {
        title: 'Months',
      },
      axisY: {
        title: 'Total members',
      },
      toolTip: {
        shared: true,
      },
      legend: {
        cursor: 'pointer',
        itemclick: function (e: any) {
          if (
            typeof e.dataSeries.visible === 'undefined' ||
            e.dataSeries.visible
          ) {
            e.dataSeries.visible = false;
          } else {
            e.dataSeries.visible = true;
          }
          e.chart.render();
        },
      },
      data: [
        {
          type: 'spline',
          showInLegend: true,
          name: 'Male',
          dataPoints: this.malePromotorCount,
        },
        {
          type: 'spline',
          showInLegend: true,
          name: 'Female',
          color: '#4caf50',
          dataPoints: this.femaleCountPromotor,
        },
      ],
    };
  }

  // pagination data

  paginatedData: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;
  totalPagesArray: number[] = [];

  onChangeFilter(event) {
    console.log(event);
    console.log(event.target.value);
    this.itemsPerPage = parseInt(event.target.value);
    // this.maskPageLoader = true;
    this.calculatePagination(); // Recalculate pagination
  }

  onChangeFilterP(event) {
    console.log(event);
    console.log(event.target.value);
    this.itemsPerPageP = parseInt(event.target.value);
    // this.maskPageLoader = true;
    this.calculatePaginationP(); // Recalculate pagination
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

  // updatePageData(): void {
  //   const startIndex = (this.currentPage - 1) * this.itemsPerPage;
  //   this.startIndex = startIndex;
  //   const endIndex = startIndex + this.itemsPerPage;
  //   console.log(startIndex, endIndex);
  //   this.paginatedData = this.activeProfiles.slice(startIndex, endIndex);
  //   console.log(this.paginatedData);
  // }

  goToPage(page: number): void {
    console.log('page', page);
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

  // pagination data promotor

  paginatedDataP: any[] = [];
  currentPageP: number = 1;
  itemsPerPageP: number = 10;
  totalPagesP: number = 0;
  totalPagesArrayP: number[] = [];
  paginationWindowSizeP: any;
  startIndexP: any;


  paginatedDataPAM: any[] = [];
  currentPagePAM: number = 1;
  itemsPerPagePAM: number = 10;
  totalPagesPAM: number = 0;
  totalPagesArrayPAM: number[] = [];
  paginationWindowSizePAM: any;
  startIndexPAM: any;
  // ngOnInit(): void {
  // }

  // calculatePaginationP(): void {
  //   this.totalPagesP = Math.ceil(this.promotorProfiles.length / this.itemsPerPageP);

  //   // Define the number of pages to display in the pagination window
  //   this.paginationWindowSize = 5; // Number of page buttons visible at a time
  //   this.updatePageDataP();
  // }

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

  getPaginatedPagesPAM(): number[] {
    const start = Math.max(
      1,
      this.currentPagePAM - Math.floor(this.paginationWindowSize / 2)
    );
    const end = Math.min(
      this.totalPagesPAM,
      start + this.paginationWindowSize - 1
    );
    return Array.from({ length: end - start + 1 }, (_, i) => i + start);
  }

  // updatePageDataP(): void {
  //   const startIndex = (this.currentPageP - 1) * this.itemsPerPageP;
  //   this.startIndexP = startIndex;
  //   const endIndex = startIndex + this.itemsPerPageP;
  //   console.log(startIndex, endIndex);
  //   this.paginatedDataP = this.promotorProfiles.slice(startIndex, endIndex);
  //   console.log(this.paginatedDataP);
  // }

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
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePageDataP();
    }
  }


  searchQuery = '';
  filteredProfiles: any;

  filterData(): void {
    const query = this.searchQuery.toLowerCase();
    this.searchStarted = true; // Set the flag to true when search is initiated
    const filtered = this.activeProfiles.filter((profile) => {
      const fullName = (
        profile.firstName +
        ' ' +
        profile.lastName
      ).toLowerCase();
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
    // const dataToPaginate = this.filteredProfiles?.length
    //   ? this.filteredProfiles
    //   : this.activeProfiles;

    const dataToPaginate = this.searchStarted ? this.filteredProfiles : this.activeProfiles;


      console.log('this.itemsPerPage', this.itemsPerPage);

    this.totalPages = Math.ceil(dataToPaginate.length / this.itemsPerPage);

    // Define the number of pages to display in the pagination window
    this.paginationWindowSize = 5; // Number of page buttons visible at a time
    this.updatePageData();
  }

  clearSearch(){
    this.searchQuery = '';
    this.searchStarted = false; // Reset the flag when clearing the search
    this.calculatePagination(); // Recalculate pagination to show all data
    this.dateRangeFormW.reset(); // Reset the date range form
  }

  clearSearchP(){
    this.searchQueryP = '';
    this.searchStarted = false; // Reset the flag when clearing the search
    this.calculatePaginationP(); // Recalculate pagination to show all data
    this.dateRangeFormP.reset(); // Reset the date range form

  }



  updatePageData(): void {
    // const dataToPaginate = this.filteredProfiles?.length
    //   ? this.filteredProfiles
    //   : this.activeProfiles;
    const dataToPaginate = this.searchStarted ? this.filteredProfiles : this.activeProfiles;


    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + parseInt(this.itemsPerPage.toString());

    console.log('this.itemsPerPage', this.itemsPerPage);
    console.log('this.startIndex', startIndex);
    console.log('this.endIndex', endIndex);

    this.startIndex = parseInt(startIndex.toString());
    this.paginatedData = dataToPaginate.slice(startIndex, endIndex);

    console.log('Paginated Data:', this.paginatedData);
  }

  searchQueryP = '';
  filteredProfilesP: any;

  searchQueryPAM = '';
  filteredProfilesPAM: any;

  filterDataP(): void {
    const query = this.searchQueryP.toLowerCase();
    this.searchStarted = true; // Set the flag to true when search is initiated

    const filtered = this.promotorProfiles.filter((profile) => {
      const fullName = (
        profile.firstName +
        ' ' +
        profile.lastName
      ).toLowerCase();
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

    this.filteredProfilesP = filtered; // Store the filtered data
    this.currentPageP = 1; // Reset to the first page after filtering
    this.calculatePaginationP(); // Recalculate pagination
  }


  calculatePaginationP(): void {
    // const dataToPaginate = this.filteredProfilesP?.length
    //   ? this.filteredProfilesP
    //   : this.promotorProfiles;

    const dataToPaginate = this.searchStarted ? this.filteredProfilesP : this.promotorProfiles;


    this.totalPagesP = Math.ceil(dataToPaginate?.length / this.itemsPerPageP);

    // Define the number of pages to display in the pagination window
    this.paginationWindowSize = 5; // Number of page buttons visible at a time
    this.updatePageDataP();
  }

  updatePageDataP(): void {
    // const dataToPaginate = this.filteredProfilesP?.length
    //   ? this.filteredProfilesP
    //   : this.promotorProfiles;

    const dataToPaginate = this.searchStarted ? this.filteredProfilesP : this.promotorProfiles;


    const startIndex = (this.currentPageP - 1) * this.itemsPerPageP;
    const endIndex = startIndex + parseInt(this.itemsPerPageP?.toString());

    this.startIndexP = startIndex;
    this.paginatedDataP = dataToPaginate?.slice(startIndex, endIndex);

    console.log('Paginated Data:', this.paginatedDataP);
  }

  showProfilesWithIncome() {
    const dialogRef = this.dialog.open(ProfilesIncomeComponent, {
      width: window.innerWidth <= 767 ? '95vw' : 'auto',
      height: window.innerWidth <= 767 ? '95vw' : '400px',

      autoFocus: false,
      data: {
        name: 'Profiles with Income.csv',
        data: this.activeProfiles.filter((item) => parseInt(item.salary) >= 1),
      },
    });
  }

  applyDateRangeW(): void {
    const startDate = this.dateRangeFormW.get('range.start')?.value;
    const endDate = this.dateRangeFormW.get('range.end')?.value;
  
    if (startDate && endDate) {
      // Convert to timestamps for comparison
      const start = new Date(startDate).setHours(0, 0, 0, 0);
      const end = new Date(endDate).setHours(23, 59, 59, 999);
  
      this.searchStarted = true;
  
      this.filteredProfiles = this.activeProfiles.filter(profile => {
        const planDate = new Date(profile.planStartDate).getTime();
        return planDate >= start && planDate <= end;
      });
  
      this.currentPage = 1;
      this.calculatePagination();
    }
  }

  applyDateRangeP(): void {
    const startDate = this.dateRangeFormP.get('rangep.startp')?.value;
    const endDate = this.dateRangeFormP.get('rangep.endp')?.value;
  
    if (startDate && endDate) {
      // Convert to timestamps for comparison
      const start = new Date(startDate).setHours(0, 0, 0, 0);
      const end = new Date(endDate).setHours(23, 59, 59, 999);
  
      this.searchStarted = true;
  
      this.filteredProfilesP = this.promotorProfiles.filter(profile => {
        const planDate = new Date(profile.planStartDate).getTime();
        return planDate >= start && planDate <= end;
      });
  
      this.currentPage = 1;
      this.calculatePaginationP();
    }
  }

  
  calculatePaginationPAM(): void {
    // const dataToPaginate = this.filteredProfilesP?.length
    //   ? this.filteredProfilesP
    //   : this.promotorProfiles;

    const dataToPaginate = this.searchStarted ? this.filteredProfilesPAM : this.paymentAttemptedmembers;


    this.totalPagesPAM = Math.ceil(dataToPaginate?.length / this.itemsPerPagePAM);

    // Define the number of pages to display in the pagination window
    this.paginationWindowSize = 5; // Number of page buttons visible at a time
    this.updatePageDataPAM();
  }

  updatePageDataPAM(): void {
    // const dataToPaginate = this.filteredProfilesP?.length
    //   ? this.filteredProfilesP
    //   : this.promotorProfiles;

    const dataToPaginate = this.searchStarted ? this.filteredProfilesPAM : this.paymentAttemptedmembers;


    const startIndex = (this.currentPagePAM - 1) * this.itemsPerPagePAM;
    const endIndex = startIndex + parseInt(this.itemsPerPagePAM?.toString());

    this.startIndexPAM = startIndex;
    this.paginatedDataPAM = dataToPaginate?.slice(startIndex, endIndex);

    console.log('Paginated Data:', this.paginatedDataPAM);
  }

  
  goToPagePAM(page: number): void {
    this.currentPagePAM = page;
    this.updatePageDataPAM();
  }

  nextPagePAM(): void {
    if (this.currentPagePAM < this.totalPagesPAM) {
      this.currentPagePAM++;
      this.updatePageDataPAM();
    }
  }

  prevPagePAM(): void {
    if (this.currentPagePAM > 1) {
      this.currentPagePAM--;
      this.updatePageDataPAM();
    }
  }


  applyDateRangePAM(): void {
    const startDate = this.dateRangeFormPAM.get('rangepam.startpam')?.value;
    const endDate = this.dateRangeFormPAM.get('rangepam.endpam')?.value;
  
    if (startDate && endDate) {
      // Convert to timestamps for comparison
      const start = new Date(startDate).setHours(0, 0, 0, 0);
      const end = new Date(endDate).setHours(23, 59, 59, 999);
  
      this.searchStarted = true;
  
      this.filteredProfilesPAM = this.paymentAttemptedmembers.filter(profile => {
        const planDate = new Date(profile.planStartDate).getTime();
        return planDate >= start && planDate <= end;
      });
  
      this.currentPage = 1;
      this.calculatePaginationPAM();
    }
  }

  
  clearSearchPAM(){
    this.searchQueryPAM = '';
    this.searchStarted = false; // Reset the flag when clearing the search
    this.calculatePaginationPAM(); // Recalculate pagination to show all data
    this.dateRangeFormPAM.reset(); // Reset the date range form

  }
  
  filterDataPAM(): void {
    const query = this.searchQueryPAM.toLowerCase();
    console.log('query', query)
    this.searchStarted = true; // Set the flag to true when search is initiated

    const filtered = this.paymentAttemptedmembers.filter((profile) => {
      const fullName = (
        profile.firstName +
        ' ' +
        profile.lastName
      ).toLowerCase();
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

    this.filteredProfilesPAM = filtered; // Store the filtered data
    this.currentPagePAM = 1; // Reset to the first page after filtering
    this.calculatePaginationPAM(); // Recalculate pagination
  }


 onChangeFilterPAM(event) {
    console.log(event);
    console.log(event.target.value);
    this.itemsPerPagePAM = parseInt(event.target.value);
    // this.maskPageLoader = true;
    this.calculatePaginationPAM(); // Recalculate pagination
  }
}


