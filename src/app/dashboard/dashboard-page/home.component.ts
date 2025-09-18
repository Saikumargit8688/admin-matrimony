import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
import { GenerateReportPopupComponent } from 'src/app/dialogs/generate-report-dialog/generate-report-popup.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent {
  numbersData = [];
  norecords: boolean;
  stepSettings: boolean;
  registeredUsersdata = [];
  maleProfiles: any[];
  femaleProfiles: any[];
  allProfiles: any[];
  storiesList: any;

  // Pie chart
  chartOptions: any;
  chartOptionsInc: any;
  chartOptionsColumn: any;
  // column chart

  // income chart

  downloadingReport: boolean;
  maleCount: any;
  femaleCount: any;
  lastMonthCount: number;
  lastWeekCount: any;
  todaysCount: boolean;
  paidMemberslength: any[];
  adminStatus: any;
  dataLoading: boolean;
  paidmembersList: any;
  activemembersList: any;
  activeCount: { count: number; members: any[] };
  tempUsersdata: any;
  nonTempUsersdata: any;
  skeletonLoader: boolean = true;
  plansList: any;
  earnings: any;
  todaysCount1: number;
  successStories: any;
  approvalsData: any;
  currentMonthEarnings: any;
  activeProfiles: any[];
  tempProfiles: any[];
  approvalsCount: { images: any; salDocs: any; eduDocs: any; idDocs: any; totalApprovals: any; };
  paginationWindowSize: number;
  startIndex: number;
  filteredProfiles: any;
  searchStarted: boolean = false;

  constructor(
    private router: Router,
    private restapi: RestapiService,
    private sessionService: SessionService,
    private dialog: MatDialog
  ) {
    this.adminStatus = this.sessionService.getItemFromSession(
      Resources.SessionStorageKeys.Admin
    );
  }



  ngOnInit() {
    this.getAllData()
    this.allProfiles = [];
    this.maleProfiles = [];
    this.femaleProfiles = [];
  }

  getAllData() {
    this.skeletonLoader = true;

    this.paidmembersAPI();
    this.activemembersAPI();
    this.membershipplansAPI();
    this.earningsAPI();
    this.approvalsAPI();
    this.getSS();
  }

  // all active members api
  activemembersAPI() {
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
        console.log(uniqueData);
        this.allProfiles = uniqueData || [];
        this.allProfiles = this.allProfiles.sort((a, b) => {
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        });
        console.log(this.allProfiles);
        this.calculatePagination();

        this.activeProfiles = this.allProfiles.filter(item => item.isPromoter === 'N')
        console.log(this.activeProfiles);
        this.tempProfiles = this.allProfiles.filter((item) => item.isPromoter === 'Y');
        console.log(this.tempProfiles);

        this.activemembersList = data;

        const activeData = this.generateMonthWiseWeddingUsersData().monthDataArray;
        const tempData = this.generateMonthWisePrompterUsersData().monthDataArray;
        const { syncedActiveData, syncedTempData } = this.syncMonthData(activeData, tempData);

        this.nonTempUsersdata = syncedActiveData;
        console.log(
          'Month-wise active count:',
          syncedActiveData
        );

        this.tempUsersdata = syncedTempData;
        console.log(
          'Month-wise temp count:',
          syncedTempData
        );

        // blocks chart
        this.chartOptionsColumn = {
          animationEnabled: true,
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
              name: 'Wedding Users',
              legendText: 'Wedding Users',
              showInLegend: true,
              color: '#f6c23e',
              dataPoints: this.nonTempUsersdata,
            },
            {
              type: 'column',
              name: 'Promotors Users',
              legendText: 'Promotors Users',
              axisYType: 'secondary',
              showInLegend: true,
              color: '#f63ef3',
              dataPoints: this.tempUsersdata,
            },
          ],
        };

        // female profiles
        this.femaleProfiles = this.allProfiles?.filter((item) => item.gender === 'Female');
        this.sessionService.setItemIntoLocal(
          Resources.SessionStorageKeys.FProfiles,
          this.femaleProfiles
        );

        // Male profiles

        this.maleProfiles = this.allProfiles?.filter((item) => item.gender === 'Male');
        this.sessionService.setItemIntoLocal(
          Resources.SessionStorageKeys.MProfiles,
          this.maleProfiles
        );

        // load charts data
        this.loadCharts();

        // Store data into session
        this.profileDataStoring();
      },
      (err) => {
        this.dataLoading = true;
        this.skeletonLoader = false;
        this.allProfiles = []
        // console.log(object);
      }
    );
  }

  profileDataStoring() {
    const profileCount = {
      maleCount: this.maleCount,
      femaleCount: this.femaleCount,
    };
    this.sessionService.setItemIntoSession(
      Resources.SessionStorageKeys.profileCounts,
      profileCount
    );

    this.dataLoading = true;
    this.paidMemberslength = this.allProfiles?.filter(
      (item) => item?.isPaidMember === 'yes'
    );

    this.hasRegisteredToday(); // People registered today
    this.getWeeklyRegUsersData(); // People registered in week
    this.getMonthlyRegUsersData(); // People registered in month
    this.activeCount = this.getMembersLoggedInLast30Minutes(); // People who logged in last 24 hours
    console.log('Members who logged in the last 24 hours:', this.activeCount);
    // console.log('Count:', result.count);

    this.skeletonLoader = false;
  }

  loadCharts() {
    this.chartOptions = {
      animationEnabled: true,

      data: [
        {
          type: 'doughnut',
          yValueFormatString: '#,###', // Format the value as a number
          indexLabel: '{name} - {y}', // Display name and number
          dataPoints: [
            { y: this.maleProfiles?.length, name: 'Male', color: '#4caf50' },
            {
              y: this.femaleProfiles?.length,
              name: 'Female',
              color: '#4e73df',
            },
          ],
        },
      ],
    };

    const getSortedUniqueMonths = (profiles: any[]) => {
      const months = new Set<string>();
      profiles.forEach((profile) => {
        if (profile.createdAt) {
          const month = new Date(profile.createdAt).toLocaleString('default', { month: 'short' });
          months.add(month);
        }
      });

      // Convert the set to an array and sort based on chronological order
      const allMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return Array.from(months).sort((a, b) => allMonths.indexOf(a) - allMonths.indexOf(b));
    };

    // Collect all unique months from both male and female profiles
    const uniqueMonths = getSortedUniqueMonths([...this.maleProfiles, ...this.femaleProfiles]);

    // Male count
    const maleCounts = {};
    this.maleProfiles.forEach((profile) => {
      if (profile.createdAt) {
        const month = new Date(profile.createdAt).toLocaleString('default', { month: 'short' });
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
    this.femaleProfiles.forEach((profile) => {
      if (profile.createdAt) {
        const month = new Date(profile.createdAt).toLocaleString('default', { month: 'short' });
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

    this.chartOptionsInc = {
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

  generateMonthWiseWeddingUsersData() {
    const nonTempUsers = this.allProfiles.filter(
      (user) => user.isPromoter === 'N'
    );

    const formatMonthYear = (date: Date): string => {
      const options = { year: 'numeric', month: 'short' } as const;
      return date.toLocaleDateString('en-IN', options);
    };

    const monthDataMap = new Map<string, { count: number; users: any[] }>();

    const dates = nonTempUsers.map((user) => new Date(user.createdAt));
    const startDate = new Date(Math.min(...dates.map(d => d.getTime())));
    const endDate = new Date(Math.max(...dates.map(d => d.getTime())));

    let currentDate = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
    while (currentDate <= endDate) {
      const monthYear = formatMonthYear(currentDate);
      monthDataMap.set(monthYear, { count: 0, users: [] });
      currentDate.setMonth(currentDate.getMonth() + 1);
    }

    nonTempUsers.forEach((user) => {
      const createdAt = new Date(user.createdAt);
      const monthYear = formatMonthYear(createdAt);
      monthDataMap.get(monthYear).count++;
      monthDataMap.get(monthYear).users.push(user);
    });

    const monthDataArray = [];
    const separatedUsers = [];

    let index = 0;
    monthDataMap.forEach((value, key) => {
      monthDataArray.push({ label: key, y: value.count });
      separatedUsers.push({ month: key, users: value.users });
    });

    return { monthDataArray, separatedUsers };
  }

  generateMonthWisePrompterUsersData() {
    const tempUsers = this.allProfiles.filter(
      (user) => user.isPromoter === 'Y'
    );

    console.log('tempUsers', tempUsers);

    const formatMonthYear = (date: Date): string => {
      const options = { year: 'numeric', month: 'short' } as const;
      return date.toLocaleDateString('en-IN', options);
    };

    const monthDataMap = new Map<string, { count: number; users: any[] }>();

    const dates = tempUsers.map((user) => new Date(user.createdAt));
    const startDate = new Date(Math.min(...dates.map(d => d.getTime())));
    const endDate = new Date(Math.max(...dates.map(d => d.getTime())));

    let currentDate = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
    while (currentDate <= endDate) {
      const monthYear = formatMonthYear(currentDate);
      monthDataMap.set(monthYear, { count: 0, users: [] });
      currentDate.setMonth(currentDate.getMonth() + 1);
    }

    tempUsers.forEach((user) => {
      const createdAt = new Date(user.createdAt);
      const monthYear = formatMonthYear(createdAt);
      monthDataMap.get(monthYear).count++;
      monthDataMap.get(monthYear).users.push(user);
    });

    const monthDataArray = [];
    const separatedUsers = [];

    let index = 0;
    monthDataMap.forEach((value, key) => {
      monthDataArray.push({ label: key, y: value.count });
      separatedUsers.push({ month: key, users: value.users });
    });

    return { monthDataArray, separatedUsers };
  }

  syncMonthData(activeData, tempData) {
    console.log(tempData);
    const allMonths = new Set([...activeData.map(d => d.label), ...tempData.map(d => d.label)]);
    const syncedActiveData = [];
    const syncedTempData = [];

    allMonths.forEach(month => {
      const activeEntry = activeData.find(d => d.label === month) || { label: month, y: 0, x: 0 };
      const tempEntry = tempData.find(d => d.label === month) || { label: month, y: 0, x: 0 };
      console.log(activeEntry);
      console.log(tempEntry);

      syncedActiveData.push(activeEntry);
      syncedTempData.push(tempEntry);
    });

    syncedActiveData.sort((a, b) => new Date(a.label).getTime() - new Date(b.label).getTime());
    syncedTempData.sort((a, b) => new Date(a.label).getTime() - new Date(b.label).getTime());

    return { syncedActiveData, syncedTempData };
  }

  // earnings api
  earningsAPI() {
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
      },
      (err) => { }
    );
  }

  // approvals api
  approvalsAPI() {
    const cPath = 'admin/docs/verify';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        // this.approvalsData = data;
        this.approvalsData = this.separateDocuments(data);
        this.approvalsCount = this.countApprovals(this.approvalsData)
      },
      (err) => { }
    );
  }


  separateDocuments(customers) {
    const allImages = [];
    const allSalDocs = [];
    const allEduDocs = [];
    const allIdDocs = [];

    customers.forEach(customer => {
      const { customer_id, profile_id } = customer;

      // Add customer_id and profile_id to each image and add to allImages array
      customer.images.forEach(image => {
        allImages.push({
          ...image,
          customer_id,
          profile_id
        });
      });

      // Add customer_id and profile_id to salDoc, eduDoc, and idDoc and add them to respective arrays
      allSalDocs.push({
        ...customer.salDoc,
        customer_id,
        profile_id
      });

      allEduDocs.push({
        ...customer.eduDoc,
        customer_id,
        profile_id
      });

      allIdDocs.push({
        ...customer.idDoc,
        customer_id,
        profile_id
      });
    });

    const data = {
      images: allImages,
      salDocs: allSalDocs,
      eduDocs: allEduDocs,
      idDocs: allIdDocs
    }
    return this.filterOutNullUrls(data)
  }

  filterOutNullUrls(data) {
    return {
      images: data.images.filter(item => item.url && item.url.toLowerCase() !== 'null'),
      salDocs: data.salDocs.filter(item => item.url && item.url.toLowerCase() !== 'null'),
      eduDocs: data.eduDocs.filter(item => item.url && item.url.toLowerCase() !== 'null'),
      idDocs: data.idDocs.filter(item => item.url && item.url.toLowerCase() !== 'null')
    };
  }

  countApprovals(data) {
    const countImages = data.images.filter(item => item.status === 'N').length;
    const countSalDocs = data.salDocs.filter(item => item.status === 'N').length;
    const countEduDocs = data.eduDocs.filter(item => item.status === 'N').length;
    const countIdDocs = data.idDocs.filter(item => item.status === 'N').length;

    const totalApprovals = countImages + countSalDocs + countEduDocs + countIdDocs;

    return {
      images: countImages,
      salDocs: countSalDocs,
      eduDocs: countEduDocs,
      idDocs: countIdDocs,
      totalApprovals
    };
  }
  // get membership plans

  membershipplansAPI() {
    const cPath = 'admin/plans';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.plansList = data;
      },
      (err) => { }
    );
  }

  getprofilesFemale() {
    const cPath = 'customer/profiles/female';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.femaleProfiles = data;

        this.sessionService.setItemIntoLocal(
          Resources.SessionStorageKeys.FProfiles,
          this.femaleProfiles
        );

        this.getprofilesMale();
        console.log(data);
      },
      (err) => {
        this.dataLoading = true;

        this.allProfiles = [];
        this.sessionService.setItemIntoLocal(
          Resources.SessionStorageKeys.FProfiles,
          []
        );
        this.sessionService.setItemIntoLocal(
          Resources.SessionStorageKeys.allProfiles,
          []
        );
        this.sessionService.setItemIntoLocal(
          Resources.SessionStorageKeys.MProfiles,
          []
        );

      }
    );
  }

  promotoruser() {
    this.sessionService.setItemIntoSession(
      Resources.SessionStorageKeys.SelectedUserType, 'promotor'
    );
  }

  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString("en-IN", { month: "short" }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }

  getprofilesMale() {
    const cPath = 'customer/profiles/male';

    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        this.maleProfiles = data;

        this.sessionService.setItemIntoLocal(
          Resources.SessionStorageKeys.MProfiles,
          this.maleProfiles
        );

        this.concatNotifications();
      },
      (err) => {
        this.allProfiles = [];
        console.error(err);
        this.sessionService.setItemIntoLocal(
          Resources.SessionStorageKeys.MProfiles,
          []
        );
        this.dataLoading = true;

      }
    );
  }

  concatNotifications() {
    this.chartOptions = {
      animationEnabled: true,

      data: [
        {
          type: 'doughnut',
          yValueFormatString: '#,###', // Format the value as a number
          indexLabel: '{name} - {y}', // Display name and number
          dataPoints: [
            { y: this.maleProfiles?.length, name: 'Male', color: '#4caf50' },
            {
              y: this.femaleProfiles?.length,
              name: 'Female',
              color: '#4e73df',
            },
          ],
        },
      ],
    };

    // male count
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
    this.femaleProfiles.forEach((profile) => {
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

    this.chartOptionsInc = {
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

    const profileCount = {
      maleCount: this.maleCount,
      femaleCount: this.femaleCount,
    };
    this.sessionService.setItemIntoSession(
      Resources.SessionStorageKeys.profileCounts,
      profileCount
    );

    const arrays = this.femaleProfiles.concat(this.maleProfiles);
    console.log(arrays);
    this.allProfiles = arrays || [];
    this.allProfiles = this.allProfiles.sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
    this.sessionService.setItemIntoLocal(
      Resources.SessionStorageKeys.allProfiles,
      this.allProfiles
    );
    this.dataLoading = true;
    this.paidMemberslength = this.allProfiles?.filter(
      (item) => item?.isPaidMember === 'yes'
    );

    this.getMonthlyRegUsersData();
    this.getWeeklyRegUsersData();
    this.hasRegisteredToday();
    this.activeCount = this.getMembersLoggedInLast30Minutes();
    console.log('Members who logged in the last 24 hours:', this.activeCount);
    // console.log('Count:', result.count);

    this.skeletonLoader = false;
  }

  // active members in last 24 hours

  getMembersLoggedInLast30Minutes() {
    const now = new Date(); // Current date/time in the local time zone
    const nowUtc = new Date(now.toISOString()); // Convert `now` to UTC

    console.log('Current UTC Time:', nowUtc);

    // Function to check if a member logged in within the last 30 minutes
    const isLoggedInLast30Minutes = (lastLogin: string | null): boolean => {
      if (!lastLogin) return false; // Handle null or undefined lastLogin values

      const lastLoginDate = new Date(lastLogin); // Parse `lastLogin` as UTC
      // console.log('Member lastLogin UTC Time:', lastLoginDate);

      if (isNaN(lastLoginDate.getTime())) return false; // Handle invalid date format

      const timeDifference = nowUtc.getTime() - lastLoginDate.getTime(); // Time difference in milliseconds
      const millisecondsIn30Minutes = 30 * 60 * 1000;

      return timeDifference >= 0 && timeDifference <= millisecondsIn30Minutes;
    };

    // Filter the members
    const filteredMembers =
      this.allProfiles?.filter((member) =>
        isLoggedInLast30Minutes(member.lastLogin)
      ) || []; // Ensure filteredMembers is an array even if allProfiles is undefined

    // Log filtered members for debugging
    console.log('Filtered Members:', filteredMembers);

    // Return filtered members and count
    return {
      count: filteredMembers.length,
      members: filteredMembers,
    };
  }




  getMonthlyRegUsersData() {
    // Get the previous month and year using getPreviousMonthYear
    const { month: previousMonth, year: previousYear } =
      this.getPreviousMonthYear();

    // Initialize a count for the previous month
    let previousMonthCount = 0;

    // Loop through the data to count registrations for the previous month
    this.allProfiles.forEach((profile) => {
      if (profile.createdAt) {
        const date = new Date(profile.createdAt);
        const profileMonth = date.getMonth(); // 0-based month (0 = January, 11 = December)
        const profileYear = date.getFullYear();

        // Check if profile date is in the previous month and year
        if (profileMonth === previousMonth && profileYear === previousYear) {
          previousMonthCount++;
        }
      }
    });

    // Display the result
    console.log(
      `Registrations for ${previousMonth + 1
      }/${previousYear}: ${previousMonthCount}`
    );
    this.lastMonthCount = previousMonthCount;
  }

  // Helper function to get the previous month and year
  getPreviousMonthYear() {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth(); // 0-based (0 = January)
    const currentYear = currentDate.getFullYear();

    let previousMonth = currentMonth - 1;
    let previousYear = currentYear;

    // If the previous month is December of the previous year
    if (previousMonth < 0) {
      previousMonth = 11; // December
      previousYear--;
    }

    return { month: previousMonth, year: previousYear };
  }

  getLastWeekRange() {
    const now = new Date();
    const dayOfWeek = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday

    // Calculate last Sunday
    const lastSunday = new Date(now);
    lastSunday.setDate(now.getDate() - dayOfWeek);

    // Calculate last Monday
    const lastMonday = new Date(lastSunday);
    lastMonday.setDate(lastSunday.getDate() - 6);

    return { lastMonday, lastSunday };
  }

  getWeeklyRegUsersData() {
    // Calculate the date range for the last week
    const { lastMonday, lastSunday } = this.getLastWeekRange();

    // Initialize a count for the last week
    let lastWeekCount = 0;

    // Loop through the data to count registrations within the last week
    this.allProfiles.forEach((profile) => {
      if (profile.createdAt) {
        const createdAtDate = new Date(profile.createdAt);
        if (createdAtDate >= lastMonday && createdAtDate <= lastSunday) {
          lastWeekCount++;
        }
      }
    });

    // Display the result
    console.log(
      `Registrations from ${lastMonday.toLocaleDateString()} to ${lastSunday.toLocaleDateString()}: ${lastWeekCount}`
    );
    this.lastWeekCount = lastWeekCount;
  }

  // today registrations

  hasRegisteredToday() {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Set the time to midnight to compare only the date part

    // Filter profiles that were created today
    const registeredTodayProfiles = this.allProfiles.filter((profile) => {
      if (profile.createdAt) {
        const createdAtDate = new Date(profile.createdAt);
        createdAtDate.setHours(0, 0, 0, 0); // Set the time to midnight to compare only the date part

        return createdAtDate.getTime() === today.getTime();
      }
      return false;
    });

    // Count the number of profiles registered today
    console.log('registeredTodayProfiles', registeredTodayProfiles);
    const todaysCount = registeredTodayProfiles.length;

    // Display the result
    if (todaysCount > 0) {
      console.log(`${todaysCount} user(s) have registered today.`);
    } else {
      console.log('No users have registered today.');
    }

    this.todaysCount1 = todaysCount;
    console.log('this.todaysCount', this.todaysCount);

    return todaysCount;
  }



  // New apis admin data

  paidmembersAPI() {
    const cPath = 'paid-member-list?limit=200&offset=0';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        // this.paidmembersList = data;
        console.log('paidmemberlist', data);
      },
      (err) => { }
    );
  }

  viewAll(data) {
    if (data === 'all') {
      this.sessionService.setItemIntoLocal(
        Resources.SessionStorageKeys.allProfiles,
        this.allProfiles
      );
      this.router.navigate(['dashboard/profiles']);
    } else if (data === 'male') {
      this.sessionService.setItemIntoLocal(
        Resources.SessionStorageKeys.allProfiles,
        this.maleProfiles
      );
      this.router.navigate(['dashboard/profiles']);
    } else if (data === 'female') {
      this.sessionService.setItemIntoLocal(
        Resources.SessionStorageKeys.allProfiles,
        this.femaleProfiles
      );
      this.router.navigate(['dashboard/profiles']);
    }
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

  profiles() {
    this.router.navigate(['dashboard/profiles']);
  }

  getSS() {
    const cPath = "admin/success-stories";

    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        console.log(data);
        this.successStories = data;
      },
      (err) => {
        console.error(err);
      }
    );
  }

  downloadReport() {
    const dialogRef = this.dialog.open(GenerateReportPopupComponent, {
      width: window.innerWidth <= 767 ? '95vw' : '600px',
      autoFocus: false,
      // disableClose: true,
      data: { name: 'Profile report.csv', data: this.allProfiles }
    });
  }


  clearSearch(){
    this.searchQuery = '';
    this.searchStarted = false; // Reset the flag when clearing the search
    this.calculatePagination(); // Recalculate pagination to show all data
  }
  // pagination data

  paginatedData: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;
  totalPagesArray: number[] = [];

  calculatePagination(): void {
    // const dataToPaginate = this.filteredProfiles?.length ? this.filteredProfiles : this.allProfiles;
    const dataToPaginate = this.searchStarted ? this.filteredProfiles : this.allProfiles;

    this.totalPages = Math.ceil(dataToPaginate.length / this.itemsPerPage);

    // Define the number of pages to display in the pagination window
    this.paginationWindowSize = 5; // Number of page buttons visible at a time
    this.updatePageData();
  }


  getPaginatedPages(): number[] {
    const start = Math.max(1, this.currentPage - Math.floor(this.paginationWindowSize / 2));
    const end = Math.min(this.totalPages, start + this.paginationWindowSize - 1);
    return Array.from({ length: end - start + 1 }, (_, i) => i + start);
  }

  updatePageData(): void {
    console.log(this.filteredProfiles)
    console.log(this.allProfiles)

    // const dataToPaginate = this.filteredProfiles?.length ? this.filteredProfiles : this.allProfiles;
    const dataToPaginate = this.searchStarted ? this.filteredProfiles : this.allProfiles;

    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;

    this.startIndex = startIndex;
    this.paginatedData = dataToPaginate.slice(startIndex, endIndex);

    console.log('Paginated Data:', this.paginatedData);
  }

  onChangeFilter(event) {
    console.log(event);
    console.log(event.target.value);
    this.itemsPerPage = parseInt(event.target.value);
    console.log(this.itemsPerPage);
    // this.maskPageLoader = true;
    this.calculatePagination(); // Recalculate pagination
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


  filterData(): void {

    this.searchStarted = true; // Set the flag to true when filtering starts'
    const query = this.searchQuery.toLowerCase();

    const filtered = this.allProfiles.filter((profile) => {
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
    console.log(this.filteredProfiles)
    this.currentPage = 1; // Reset to the first page after filtering
    this.calculatePagination(); // Recalculate pagination
  }

}
