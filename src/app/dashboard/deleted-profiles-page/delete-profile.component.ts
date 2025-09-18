import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { RestapiService } from '@services/restapi.service';
import { ViewMatchComponent } from 'src/app/dialogs/profile-view-dialog/view-match.component';

@Component({
  selector: 'app-delete-profile',
  templateUrl: './delete-profile.component.html',
  styleUrls: ['./delete-profile.component.scss']
})
export class DeleteProfileComponent {
  deletedProfiles: any;
  isLoading: boolean
  paginationWindowSize: number;
  startIndex: number;
  constructor(private restapi: RestapiService, private dialog: MatDialog) {
    this.getDeleteProfiles()
  }

  getDeleteProfiles(){
    const cPath = 'admin/delete-profiles';
    this.restapi.getAPI(cPath).subscribe(
      (data) => {
        // this.paidmembersList = data;
        console.log('paidmemberlist', data);
        this.deletedProfiles = data.sort((a, b) => {
          return (
            new Date(b.deleted_at).getTime() - new Date(a.deleted_at).getTime()
          );
        });

        this.calculatePagination()
      },
      (err) => {}
    );
  }
  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString('en-IN', { month: 'short' }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }

  viewprofile(data) {
    const dialogRef = this.dialog.open(ViewMatchComponent, {
      // width: window.innerWidth <= 767 ? '95vw' : '600px',
      autoFocus: false,
      disableClose: false,
      data: {customerId: data?.customer_id, profileId:data.customer_data[0]?.profile_id },
    });
    return;
  }

  
  // pagination data

  paginatedDataDelete: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 10;
  totalPages: number = 0;
  totalPagesArray: number[] = [];

  // ngOnInit(): void {
  // }

  calculatePagination(): void {
    this.totalPages = Math.ceil(this.deletedProfiles.length / this.itemsPerPage);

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
    this.paginatedDataDelete = this.deletedProfiles.slice(startIndex, endIndex);
    console.log(this.paginatedDataDelete);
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
}
