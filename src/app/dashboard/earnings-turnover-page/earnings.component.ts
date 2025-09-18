import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
import { GenerateReportPopupComponent } from 'src/app/dialogs/generate-report-dialog/generate-report-popup.component';
import { TransactionsComponent } from 'src/app/dialogs/payment-transactions-details-dialog/transactions.component';

@Component({
  selector: 'app-earnings',
  templateUrl: './earnings.component.html',
  styleUrls: ['./earnings.component.scss'],
})
export class EarningsComponent {
  allProfiles: any[];
  chartOptions: any;
  chartOptionsColumn: any;

  downloadingReport: boolean;
  adminStatus: any;
  paidmembers: any[];
  totalPaidCounts: { label: string; y: any }[];
  malePaidCounts: { label: string; y: any }[];
  femalePaidCounts: { label: string; y: any }[];
  earnings: any;
  currentMonthEarnings: any;
  startIndex: number;
  paginationWindowSize: number;
  filteredProfiles: any;
  searchStarted: boolean = false;paymentAttemptedmembers: any[];
;
  dateRangeForm: FormGroup;
  maskPageLoader: boolean;
  statusText: string;

  constructor(
    private router: Router,
    private restapi: RestapiService,
    private sessionService: SessionService,
    public dialog: MatDialog,
    private fb: FormBuilder
  ) {

this.dateRangeForm = this.fb.group({
      range: this.fb.group({
        start: [null],
        end: [null],
      }),
    });
    
    this.adminStatus = this.sessionService.getItemFromSession(
      Resources.SessionStorageKeys.Admin
    );

    // this.allProfiles = this.allProfiles.filter(item => item.is_paidmember === true)
    // comment out
    this.allProfiles =
      this.sessionService.getItemFromLocal(
        Resources.SessionStorageKeys.allProfiles
      ) || [];
    this.paidmembers = this.allProfiles.filter(
      (item) => item.isPaidMember === 'yes'
    );

   this.getAllData();
  }

  ngOnInit() {
    // Line chart
    this.chartOptions = {
      animationEnabled: true,
      // title:{
      // 	text: "Average Monthly Rainfall"
      // },
      axisX: {
        title: 'Months',
      },
      axisY: {
        title: 'Amount',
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
          name: 'Months',
          color: '#4caf50',
          dataPoints: [
            { label: 'Jun', y: 0 },
            { label: 'Jul', y: 0 },
            { label: 'Aug', y: 0 },
          ],
        },
      ],
    };

    // comment out
    // Initialize an object to count profiles per month
    const monthlyCounts = {
      male: {},
      female: {},
    };

    // Loop through the data to count profiles by month and gender
    this.paidmembers.forEach((profile) => {
      if (profile.createdAt && profile.gender) {
        // Extract the month from the createdAt date
        const month = new Date(profile.createdAt).toLocaleString('default', {
          month: 'short',
        });

        // Determine gender (assuming gender is stored as 'male' or 'female')
        const gender = profile.gender.toLowerCase();

        // Initialize the count for the month if it doesn't exist
        if (!monthlyCounts[gender][month]) {
          monthlyCounts[gender][month] = 0;
        }

        // Increment the count for the specific gender and month
        monthlyCounts[gender][month]++;
      }
    });

    // Transform the count objects into the desired output format for both genders
    const maleResult = Object.keys(monthlyCounts.male).map((month) => {
      return { label: month, y: monthlyCounts.male[month] };
    });

    const femaleResult = Object.keys(monthlyCounts.female).map((month) => {
      return { label: month, y: monthlyCounts.female[month] };
    });

    // Set the results for male and female counts
    this.malePaidCounts = maleResult;
    this.femalePaidCounts = femaleResult;

    console.log(this.malePaidCounts);
    console.log(this.femalePaidCounts);

    this.chartOptionsColumn = {
      animationEnabled: true,
      // title: {
      // text: "Crude Oil Reserves Vs Production"
      // },
      axisX: {
        labelAngle: -90,
      },
      axisY: {
        title: '',
      },
      axisY2: {
        title: '',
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
          type: 'column',
          name: '',
          legendText: '',
          showInLegend: true,
          color: '#36b9cc',
          dataPoints: this.malePaidCounts,
        },
        {
          type: 'column',
          name: 'Paid Female Members',
          legendText: 'Paid Female Members',
          axisYType: 'secondary',
          showInLegend: true,
          color: '#f63ef3',
          dataPoints: this.femalePaidCounts,
        },
      ],
    };
    this.maskPageLoader = true;
    this.statusText = 'Loading Data. Please wait....';
    // this.getPaymentsAPI();
    // this.getPaidmembersAPI();
  }

  refresh(){
    this.maskPageLoader = true;
    this.statusText = 'Loading Data. Please wait....';
    this.getAllData()
  }

  getAllData(){
    this.earningsAPI();
    this.activemembersAPI();
    setTimeout(() => {
    this.maskPageLoader = false;
      
    }, 2000);
  }
  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString('en-IN', { month: 'short' }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }
  activemembersAPI() {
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
        this.allProfiles =
          uniqueData.sort((a, b) => {
            return (
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
          }) || [];
        this.paidmembers = this.allProfiles.filter(
          (item) => item.isPaidMember === 'yes'
        );

        

        // Initialize an object to count profiles per month
        const monthlyCounts = {
          male: {},
          female: {},
        };

        // Loop through the data to count profiles by month and gender
        this.paidmembers.forEach((profile) => {
          if (profile?.createdAt && profile?.gender) {
            // Extract the month from the createdAt date
            const month = new Date(profile?.createdAt).toLocaleString(
              'default',
              {
                month: 'short',
              }
            );

            // Determine gender (assuming gender is stored as 'male' or 'female')
            const gender = profile?.gender.toLowerCase();

            // Initialize the count for the month if it doesn't exist
            if (!monthlyCounts[gender][month]) {
              monthlyCounts[gender][month] = 0;
            }

            // Increment the count for the specific gender and month
            monthlyCounts[gender][month]++;
          }
        });

        this.calculatePagination();

        // Transform the count objects into the desired output format for both genders
        const maleResult = Object.keys(monthlyCounts.male).map((month) => {
          return { label: month, y: monthlyCounts.male[month] };
        });

        const femaleResult = Object.keys(monthlyCounts.female).map((month) => {
          return { label: month, y: monthlyCounts.female[month] };
        });

        // Set the results for male and female counts
        this.malePaidCounts = maleResult;
        this.femalePaidCounts = femaleResult;

        console.log(this.malePaidCounts);
        console.log(this.femalePaidCounts);

        this.chartOptionsColumn = {
          animationEnabled: true,
          // title: {
          // text: "Crude Oil Reserves Vs Production"
          // },
          axisX: {
            labelAngle: -90,
          },
          axisY: {
            title: '',
          },
          axisY2: {
            title: '',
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
              type: 'column',
              name: 'Paid Male Members',
              legendText: 'Paid Male Members',
              showInLegend: true,
              color: '#36b9cc',
              dataPoints: this.malePaidCounts,
            },
            {
              type: 'column',
              name: 'Paid Female Members',
              legendText: 'Paid Female Members',
              axisYType: 'secondary',
              showInLegend: true,
              color: '#f63ef3',
              dataPoints: this.femalePaidCounts,
            },
          ],
        };
      },
      (err) => {
        this.allProfiles = []
      }
    );
  }
  generatereport() {
    this.downloadingReport = true;

    setTimeout(() => {
      this.downloadingReport = false;
    }, 3000);

    // Convert JSON data to CSV format
    const csvRows = [];

    // Extract headers
    const headers = Object.keys(this.paidmembers[0]);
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
    a.setAttribute('download', 'Paid Profile Report.csv');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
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

  getPaymentsAPI() {}

  // //   new apis
  // paidmembersAPI() {
  //   const cPath = 'admin/paid-list?limit=100&offset=0';
  //   this.restapi.getAPI(cPath).subscribe(
  //     (data) => {},
  //     (err) => {}
  //   );
  // }

  // earnings api
  earningsAPI() {
    // earningsAPI() {
    const cPath = 'admin/earnings';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.earnings = data;

        // Get the current month and year in "YYYY-MM" format
        const currentMonthYear = new Date().toISOString().slice(0, 7);

        // Find the current month's earnings
        const currentMonthEarnings = data?.monthly_earnings.find(
          (item) => item.month_year === currentMonthYear
        );

        // Output the current month's earnings
        if (currentMonthEarnings) {
          console.log(
            'Current Month Earnings:',
            currentMonthEarnings.monthly_earnings
          );
          this.currentMonthEarnings = currentMonthEarnings.monthly_earnings;
        } else {
          console.log('No earnings data for the current month.');
          this.currentMonthEarnings = 0;
        }

        // Initialize arrays
        const earningsDataArray = [];
        const separatedEarnings = [];

        // Iterate over the monthly_earnings array
        // data.monthly_earnings.reverse().forEach((item) => {
        //   // Push to earningsDataArray with label and y for charting
        //   earningsDataArray.push({
        //     label: item.month_year,
        //     y: item.monthly_earnings,
        //   });

        //   // Push to separatedEarnings with month and earnings for detailed data
        //   separatedEarnings.push({
        //     month: item.month_year,
        //     earnings: item.monthly_earnings,
        //   });
        // });
        data.monthly_earnings.reverse().forEach((item) => {
          // Extract the year and month from item.month_year
          const [year, month] = item.month_year.split('-');
          const formattedMonthYear = new Date(year, parseInt(month) - 1).toLocaleString('default', {
            month: 'short',
          }) + ` ${year.slice(2)}`; // Shorten year to last two digits
        
          // Push to earningsDataArray with formatted label and y for charting
          earningsDataArray.push({
            label: formattedMonthYear,
            y: item.monthly_earnings,
          });
        
          // Push to separatedEarnings with formatted month and earnings for detailed data
          separatedEarnings.push({
            month: formattedMonthYear,
            earnings: item.monthly_earnings,
          });
        });
        // Line chart
        this.chartOptions = {
          animationEnabled: true,
          // title:{
          // 	text: "Average Monthly Rainfall"
          // },
          axisX: {
            title: 'Months',
          },
          axisY: {
            title: 'Amount',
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
              name: 'Months',
              color: '#4caf50',
              dataPoints: earningsDataArray,
            },
          ],
        };

//         const earningsDataArray1 = this.paidmembers
//   .filter(item => item.paymentStatus === "PAID") // Filter only paid records
//   .reduce((acc, curr) => {
//     const date = new Date(curr.createdAt).toISOString().split("T")[0]; // Extract date (YYYY-MM-DD)
//     const paidAmount = parseFloat(curr.paidAmount || "0");

//     if (!acc[date]) {
//       acc[date] = 0;
//     }
//     acc[date] += paidAmount; // Sum amounts for each date

//     return acc;
//   }, {});

// // Convert grouped data into chart format
// const chartDataPoints = Object.entries(earningsDataArray1).map(([date, totalAmount]) => ({
//   x: new Date(date),
//   y: totalAmount,
// }));

// // Configure chart options
// this.chartOptions = {
//   animationEnabled: true,
//   axisX: {
//     title: 'Dates',
//     valueFormatString: "DD MMM" // Format dates for display
//   },
//   axisY: {
//     title: 'Total Paid Amount',
//     prefix: '₹', // Add currency symbol if needed
//   },
//   toolTip: {
//     shared: true,
//   },
//   data: [
//     {
//       type: 'spline',
//       showInLegend: true,
//       name: 'Total Paid Amount Per Day',
//       color: '#4caf50',
//       dataPoints: chartDataPoints, // Use processed data points
//     },
//   ],
// };

      },
      (err) => {}
    );
  }

  viewTrans(data) {
    console.log('data', data);
    const dialogRef = this.dialog.open(TransactionsComponent, {
      data: data,
      width: window.innerWidth <= 767 ? '95vw' : '1000px',
      autoFocus: false,
    });
  }

  downloadReport() {
    const dialogRef = this.dialog.open(GenerateReportPopupComponent, {
      width: window.innerWidth <= 767 ? '95vw' : '600px',
      autoFocus: false,
      // disableClose: true,
      data: { name: 'Paid Wedding Users Report.csv', data: this.paidmembers },
    });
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

  // ngOnInit(): void {
  // }

  // calculatePagination(): void {
  //   this.totalPages = Math.ceil(this.paidmembers.length / this.itemsPerPage);

  //   // Define the number of pages to display in the pagination window
  //   this.paginationWindowSize = 5; // Number of page buttons visible at a time
  //   this.updatePageData();
  // }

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
  //   this.paginatedData = this.paidmembers.slice(startIndex, endIndex);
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


  filterData(): void {
    const query = this.searchQuery.toLowerCase();
    
    this.searchStarted = true
    const filtered = this.paidmembers.filter((profile) => {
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

  clearSearch(){
    this.searchQuery = '';
    this.searchStarted = false; // Reset the flag when clearing the search
    this.calculatePagination(); // Recalculate pagination to show all data
    this.dateRangeForm.reset(); // Reset the date range form

  }

  calculatePagination(): void {
    // const dataToPaginate = this.filteredProfiles?.length ? this.filteredProfiles : this.paidmembers;
    const dataToPaginate = this.searchStarted ? this.filteredProfiles : this.paidmembers;

  
    this.totalPages = Math.ceil(dataToPaginate.length / this.itemsPerPage);
  
    // Define the number of pages to display in the pagination window
    this.paginationWindowSize = 5; // Number of page buttons visible at a time
    this.updatePageData();
  }

  updatePageData(): void {
    // const dataToPaginate = this.filteredProfiles?.length ? this.filteredProfiles : this.paidmembers;
    const dataToPaginate = this.searchStarted ? this.filteredProfiles : this.paidmembers;
  
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
  
    this.startIndex = startIndex;

    console.log('data joined at',
      this.paidmembers.sort((a, b) => {
        return (
          new Date(b.planStartDate).getTime() - new Date(a.planStartDate).getTime()
        );
      }));
    this.paginatedData = dataToPaginate.slice(startIndex, endIndex);
    this.paginatedData = this.paginatedData.sort((a, b) => {
      return (
        new Date(b.planStartDate).getTime() - new Date(a.planStartDate).getTime()
      );
    })
  
    console.log('Paginated Data:', this.paginatedData);
  }

  applyDateRange(): void {
    const startDate = this.dateRangeForm.get('range.start')?.value;
    const endDate = this.dateRangeForm.get('range.end')?.value;
  
    if (startDate && endDate) {
      // Convert to timestamps for comparison
      const start = new Date(startDate).setHours(0, 0, 0, 0);
      const end = new Date(endDate).setHours(23, 59, 59, 999);
  
      this.searchStarted = true;
  
      this.filteredProfiles = this.paidmembers.filter(profile => {
        const planDate = new Date(profile.planStartDate).getTime();
        return planDate >= start && planDate <= end;
      });
  
      this.currentPage = 1;
      this.calculatePagination();
    }
  }
  
}
