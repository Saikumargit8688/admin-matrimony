import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import Utils from '@constants/utils';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';
import { ImageViewComponent } from 'src/app/dialogs/approval-document-dialog/image-view.component';

@Component({
  selector: 'app-approvals',
  templateUrl: './approvals.component.html',
  styleUrls: ['./approvals.component.scss'],
})
export class ApprovalsComponent {
  approvalsData: any;
  unapprovedList: any[];
  approvedList: any[];
  adminStatus: any;
  approvalActionAPI: any;

  allDocsData: any[];
  filteredApprovalsData: {
    images: any[];
    salDocs: any[];
    eduDocs: any[];
    idDocs: any[];
  };
  maskPageLoader: boolean;
  statusText: string;
  approvalFilter = 'all';
  approvalsCount: { images: any; salDocs: any; eduDocs: any; idDocs: any; totalApprovals: any; };
  startIndex: number;
  paginationWindowSize: number;
  constructor(
    private snackbar: MatSnackBar,
    private router: Router,
    public dialog: MatDialog,
    private sessionService: SessionService,
    private restapi: RestapiService
  ) {
    this.adminStatus = this.sessionService.getItemFromSession(
      Resources.SessionStorageKeys.Admin
    );

    // this.approvalsData = [

    // ]
    // this.unapprovedList = this.approvalsData?.filter(item => item.Status === 'Approved')
    // this.approvedList = this.approvalsData?.filter(item => item.Status === 'Unapproved')
  }

  ngOnInit() {
    // this.approvalsData = this.separateDocuments(this.allDocsData);
    // console.log(this.countApprovals(this.approvalsData));
    this.approvalsAPI();
  }

  // separateDocuments(customers) {
  //   const allImages = [];
  //   const allSalDocs = [];
  //   const allEduDocs = [];
  //   const allIdDocs = [];

  //   customers.forEach((customer) => {
  //     const { customer_id, profile_id, name, email } = customer;

  //     // Add customer_id and profile_id to each image and add to allImages array
  //     customer.images.forEach((image) => {
  //       allImages.push({
  //         ...image,
  //         customer_id,
  //         profile_id,
  //         name,
  //         email,
  //       });
  //     });

  //     // Add customer_id and profile_id to salDoc, eduDoc, and idDoc and add them to respective arrays
  //     allSalDocs.push({
  //       ...customer.salDoc,
  //       customer_id,
  //       profile_id,
  //       name,
  //       email,
  //     });

  //     allEduDocs.push({
  //       ...customer.eduDoc,
  //       customer_id,
  //       profile_id,
  //       name,
  //       email,
  //     });

  //     allIdDocs.push({
  //       ...customer.idDoc,
  //       customer_id,
  //       profile_id,
  //       name,
  //       email,
  //     });
  //   });
  //   const data = {
  //     images: allImages,
  //     salDocs: allSalDocs,
  //     eduDocs: allEduDocs,
  //     idDocs: allIdDocs,
  //   };
  //   return this.filterOutNullUrls(data);

  //   // return {
  //   //     images: allImages,
  //   //     salDocs: allSalDocs,
  //   //     eduDocs: allEduDocs,
  //   //     idDocs: allIdDocs
  //   // };
  // }
  separateDocuments(customers) {
    const allImages = [];
    const allSalDocs = [];
    const allEduDocs = [];
    const allIdDocs = [];
  
    customers.forEach((customer) => {
      const { customer_id, profile_id, name, email } = customer;
  
      // Add customer_id and profile_id to each image and add to allImages array
      customer.images.forEach((image) => {
        allImages.push({
          ...image,
          customer_id,
          profile_id,
          name,
          email,
        });
      });
  
      // Add customer_id and profile_id to salDoc, eduDoc, and idDoc and add them to respective arrays
      allSalDocs.push({
        ...customer.salDoc,
        customer_id,
        profile_id,
        name,
        email,
      });
  
      allEduDocs.push({
        ...customer.eduDoc,
        customer_id,
        profile_id,
        name,
        email,
      });
  
      allIdDocs.push({
        ...customer.idDoc,
        customer_id,
        profile_id,
        name,
        email,
      });
    });
  
    // Sort each array by date in descending order
    allImages.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    allSalDocs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    allEduDocs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    allIdDocs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  
    const data = {
      images: allImages,
      salDocs: allSalDocs,
      eduDocs: allEduDocs,
      idDocs: allIdDocs,
    };
  
    // return this.filterOutNullUrls(data);
  
    return {
        images: allImages,
        salDocs: allSalDocs,
        eduDocs: allEduDocs,
        idDocs: allIdDocs
    };
  }
  
  // filterOutNullUrls(data) {
  //   return {
  //     images: data.images.filter(
  //       (item) => item.url && item.url.toLowerCase() !== 'null'
  //     ),
  //     salDocs: data.salDocs.filter(
  //       (item) => item.url && item.url.toLowerCase() !== 'null'
  //     ),
  //     eduDocs: data.eduDocs.filter(
  //       (item) => item.url && item.url.toLowerCase() !== 'null'
  //     ),
  //     idDocs: data.idDocs.filter(
  //       (item) => item.url && item.url.toLowerCase() !== 'null'
  //     ),
  //   };
  // }

  filterOutNullUrls(data) {
    return {
      images: data.images.filter(
        (item) => item.url && item.url.toLowerCase() !== 'null'
      ),
      salDocs: data.salDocs.filter(
        (item) => item.url && item.url.toLowerCase() !== 'null'
      ),
      eduDocs: data.eduDocs.filter(
        (item) => item.url && item.url.toLowerCase() !== 'null'
      ),
      idDocs: data.idDocs.filter(
        (item) => item.url && item.url.toLowerCase() !== 'null'
      ),
      validEmails: (data.emails || []).filter(
        (email) => email && email.toLowerCase() !== 'null'
      ),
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

  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString('en-IN', { month: 'short' }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }

  // new apis

  // approvals api

  approvalsAPI() {
    this.approvalFilter = 'all';
    this.maskPageLoader = true;
    this.statusText = 'Please wait....';
    const cPath = 'admin/docs/verify';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {

        // const data = data.sort((a, b) => {
        //   return (
        //     new Date(b.date).getTime() - new Date(a.date).getTime()
        //   );
        // });
        this.approvalsData = this.separateDocuments(data);

        console.log(this.approvalsData);
        this.approvalsCount =  this.countApprovals(this.approvalsData)

        this.filteredApprovalsData = this.separateDocuments(data);
        console.log(this.approvalsData);
        console.log(this.countApprovals(this.approvalsData));
        this.maskPageLoader = false;
        // this.statusText = 'Please wait....'
        Utils.showSuccessSnackBar(
          this.snackbar,
          `Data Fetched Successfully`,
          5000
        );
    this.calculatePagination();
    this.calculatePaginationP();
    this.calculatePaginationG();
    this.calculatePaginationS();


      },
      (err) => {
        this.maskPageLoader = false;

        this.approvalsData = {
          images: [],
          salDocs: [],
          eduDocs: [],
          idDocs: [],
        };
      }
    );
  }

  // approval action

  onTabChange(event: any): void {
    // console.log(event);
    const tabLabel = event.tab.textLabel;
    // console.log(tabLabel);

    // if (tabLabel === 'Photo') {
    //   this.approvalsData = this.approvalsData?.filter(item => item.category === 'Photo')
    // } else if (tabLabel === 'Education') {
    //   this.approvalsData = this.approvalsData?.filter(item => item.category === 'education')
    // } else if (tabLabel === 'Govt Id') {
    //   this.approvalsData = this.approvalsData?.filter(item => item.category === 'govtid')
    // } else if (tabLabel === 'Salary') {
    //   this.approvalsData = this.approvalsData?.filter(item => item.category === 'salary')
    // }
    // this.unapprovedList = this.approvalsData?.filter(item => item.Status === 'Approved')
    // this.approvedList = this.approvalsData?.filter(item => item.Status === 'Unapproved')
  }

  view(selectedProfile, category) {
    const dialogRef = this.dialog.open(ImageViewComponent, {
      data: { selectedProfile: selectedProfile, category: category },
      // width: window.innerWidth <= 767 ? '95vw' : '750px',
      autoFocus: false,
      disableClose: true,
    });
    dialogRef.afterClosed().subscribe((result) => {
      console.log(`Dialog result: ${result}`);

      if (result?.status === 'CLOSE') {
      } else if (result?.status === 'APPROVED') {
        this.maskPageLoader = true;
        this.statusText = 'Please wait....';

        this.approvalsActionAPI(result);
        // this.verifyDocsByCategory(result);
        this.sendEmailAPI(result);
        // this.approvalsAPI();
        Utils.showSuccessSnackBar(
          this.snackbar,
          `${result.profile?.category} Approved Successfully`,
          5000
        );
      } else if (result?.status === 'UNAPPROVED') {
        this.maskPageLoader = true;
        this.statusText = 'Please wait....';
        this.approvalsActionAPI(result);
        // this.verifyDocsByCategory(result);
        this.sendEmailAPI(result);
        // this.approvalsAPI();
        Utils.showSuccessSnackBar(
          this.snackbar,
          `${result.profile?.category} Rejected Successfully`,
          5000
        );
      }
    });
  }

  approvalsActionAPI(data) {
    console.log('approvalsActionAPI', data);
    this.approvalActionAPI = data?.profile?.selectedProfile;
    const cPath = `admin/customer/${data?.profile?.selectedProfile?.customer_id}/profile/${data?.profile?.selectedProfile?.profile_id}/docs/verify`;
    const bodyObj = {
      documentUrl: data?.profile?.selectedProfile?.url,
      status: data?.status === 'APPROVED' ? 'A' : 'R',
      message : data?.reason || 'A'
    };
    this.restapi.postAPI(cPath, bodyObj).subscribe(
      (data) => {
        // this.maskPageLoader = false;
        // this.statusText = 'Please wait....'
      },
      (err) => {}
    );
  }

  verifyDocsByCategory(data) {
    // Salary, Id, Education
    const cPath = `customer/${data?.profile?.selectedProfile?.customerId}/profile/${data?.profile?.selectedProfile?.profileId}/docs/verify`;

    var bodyObj;
    if (data?.profile?.category === 'Education') {
      bodyObj = {
        eduDoc: 'Y',
      };
    } else if (data?.profile?.category === 'Salary') {
      bodyObj = {
        salDoc: 'Y',
      };
    } else if (data?.profile?.category === 'Id') {
      bodyObj = {
        idDoc: 'Y',
      };
    }

    this.restapi.patchAPI(cPath, bodyObj).subscribe(
      (data) => {
        console.log(data);
        // this.getDocStatus();
      },
      (err) => {
        console.error(err);
        // this.isLoading = false;
      }
    );
  }

  sendEmailAPI(data) {
    // Salary, Id, Education
    const cPath = `send-email-approvals`;
    const bodyObj = {
      customerId: data?.profile?.selectedProfile?.customer_id,
      category: data?.profile?.category,
      status: data?.status,
    };
    this.restapi.postAPI(cPath, bodyObj).subscribe(
      (data) => {
        console.log(data);
        // this.getDocStatus();

        this.approvalsAPI();
      },
      (err) => {
        console.error(err);
        // this.isLoading = false;
      }
    );
  }

  onChangeFilter(event) {
    console.log(event);
    console.log(event.target.value);
    this.maskPageLoader = true;

    //   const selectedStatus = event.target.value;

    // // Use original approvalsData to filter and store results in filteredApprovalsData
    // this.approvalsData = {
    //     images: this.filteredApprovalsData?.images?.filter(item => selectedStatus === 'all' || item?.status === selectedStatus),
    //     salDocs: this.filteredApprovalsData?.salDocs?.filter(item => selectedStatus === 'all' || item?.status === selectedStatus),
    //     eduDocs: this.filteredApprovalsData?.eduDocs?.filter(item => selectedStatus === 'all' || item?.status === selectedStatus),
    //     idDocs: this.filteredApprovalsData?.idDocs?.filter(item => selectedStatus === 'all' || item?.status === selectedStatus)
    // };

    if (event.target.value === 'all') {
      this.approvalsData = this.filteredApprovalsData;
    } else {
      const approvalsData = this.filteredApprovalsData;

      this.approvalsData = {
        images: approvalsData?.images?.filter(
          (item) => item?.status === event.target.value
        ),
        salDocs: approvalsData?.salDocs?.filter(
          (item) => item?.status === event.target.value
        ),
        eduDocs: approvalsData?.eduDocs?.filter(
          (item) => item?.status === event.target.value
        ),
        idDocs: approvalsData?.idDocs?.filter(
          (item) => item?.status === event.target.value
        ),
      };
    }

    

    setTimeout(() => {

    this.maskPageLoader = false;
      
    }, 500);
    console.log('Filtered Docs', this.approvalsData);

    this.calculatePagination();
    this.calculatePaginationP();
    this.calculatePaginationG();
    this.calculatePaginationS();
  }

  // photo approval pagination


  // pagination data

  paginatedData: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;
  totalPagesArray: number[] = [];

  // ngOnInit(): void {
  // }

  calculatePagination(): void {
    this.totalPages = Math.ceil(this.approvalsData?.images.length / this.itemsPerPage);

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
    this.paginatedData = this.approvalsData?.images.slice(startIndex, endIndex);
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
    this.totalPagesP = Math.ceil(this.approvalsData?.eduDocs.length / this.itemsPerPageP);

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
    this.paginatedDataP = this.approvalsData?.eduDocs.slice(startIndex, endIndex);
    console.log(this.paginatedDataP);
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

   // pagination data ids

   paginatedDataG: any[] = [];
   currentPageG: number = 1;
   itemsPerPageG: number = 10;
   totalPagesG: number = 0;
   totalPagesArrayG: number[] = [];
   paginationWindowSizeG: any;
   startIndexG: any
   // ngOnInit(): void {
   // }
 
   calculatePaginationG(): void {
     this.totalPagesG = Math.ceil(this.approvalsData?.idDocs.length / this.itemsPerPageG);
 
     // Define the number of pages to display in the pagination window
     this.paginationWindowSize = 5; // Number of page buttons visible at a time
     this.updatePageDataG();
   }
 
   getPaginatedPagesG(): number[] {
     const start = Math.max(
       1,
       this.currentPageG - Math.floor(this.paginationWindowSize / 2)
     );
     const end = Math.min(
       this.totalPagesG,
       start + this.paginationWindowSize - 1
     );
     return Array.from({ length: end - start + 1 }, (_, i) => i + start);
   }
 
   updatePageDataG(): void {
     const startIndex = (this.currentPageG - 1) * this.itemsPerPageG;
     this.startIndexG = startIndex;
     const endIndex = startIndex + this.itemsPerPageG;
     console.log(startIndex, endIndex);
     this.paginatedDataG = this.approvalsData?.idDocs.slice(startIndex, endIndex);
     console.log(this.paginatedDataG);
   }
 
   goToPageG(page: number): void {
     this.currentPageG = page;
     this.updatePageDataP();
   }
 
   nextPageG(): void {
     if (this.currentPageG < this.totalPagesG) {
       this.currentPageG++;
       this.updatePageDataG();
     }
   }
 
   prevPageG(): void {
     if (this.currentPageG > 1) {
       this.currentPageG--;
       this.updatePageDataG();
     }
   }

    // pagination data approvals

  paginatedDataS: any[] = [];
  currentPageS: number = 1;
  itemsPerPageS: number = 10;
  totalPagesS: number = 0;
  totalPagesArrayS: number[] = [];
  paginationWindowSizeS: any;
  startIndexS: any
  // ngOnInit(): void {
  // }

  calculatePaginationS(): void {
    this.totalPagesS = Math.ceil(this.approvalsData?.salDocs.length / this.itemsPerPageS);

    // Define the number of pages to display in the pagination window
    this.paginationWindowSize = 5; // Number of page buttons visible at a time
    this.updatePageDataS();
  }

  getPaginatedPagesS(): number[] {
    const start = Math.max(
      1,
      this.currentPageS - Math.floor(this.paginationWindowSize / 2)
    );
    const end = Math.min(
      this.totalPagesP,
      start + this.paginationWindowSize - 1
    );
    return Array.from({ length: end - start + 1 }, (_, i) => i + start);
  }

  updatePageDataS(): void {
    const startIndex = (this.currentPageS - 1) * this.itemsPerPageS;
    this.startIndexS = startIndex;
    const endIndex = startIndex + this.itemsPerPageS;
    console.log(startIndex, endIndex);
    this.paginatedDataS = this.approvalsData?.salDocs.slice(startIndex, endIndex);
    console.log(this.paginatedDataS);
  }

  goToPageS(page: number): void {
    this.currentPageS = page;
    this.updatePageDataS();
  }

  nextPageS(): void {
    if (this.currentPageS < this.totalPagesS) {
      this.currentPageS++;
      this.updatePageDataS();
    }
  }

  prevPageS(): void {
    if (this.currentPageS > 1) {
      this.currentPageS--;
      this.updatePageDataS();
    }
  }


  onChangeFilterPP(event) {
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
  onChangeFilterS(event) {
    console.log(event);
    console.log(event.target.value);
    this.itemsPerPageS = parseInt(event.target.value);
    // this.maskPageLoader = true;
    this.calculatePaginationS(); // Recalculate pagination
  }
  onChangeFilterG(event) {
    console.log(event);
    console.log(event.target.value);
    this.itemsPerPageG = parseInt(event.target.value);
    // this.maskPageLoader = true;
    this.calculatePaginationG(); // Recalculate pagination
  }

  
}
