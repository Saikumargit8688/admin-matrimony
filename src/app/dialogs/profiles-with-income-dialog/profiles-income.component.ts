import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialog, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { RestapiService } from '@services/restapi.service';
import { SessionService } from '@services/session.service';

@Component({
  selector: 'app-profiles-income',
  templateUrl: './profiles-income.component.html',
  styleUrls: ['./profiles-income.component.scss']
})
export class ProfilesIncomeComponent {




  // pagination data

  paginatedData: any[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 5;
  totalPages: number = 0;
  totalPagesArray: number[] = [];
  startIndex: number;
  paginationWindowSize: number;
  filteredProfiles: any;
  activeProfiles: any;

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
    console.log(this.data);

    console.log(this.data.data);

    this.filteredProfiles = this.data.data;
    this.calculatePagination()
    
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

  calculatePagination(): void {
    const dataToPaginate = this.filteredProfiles?.length ? this.filteredProfiles : this.filteredProfiles;
  
    this.totalPages = Math.ceil(dataToPaginate.length / this.itemsPerPage);
  
    // Define the number of pages to display in the pagination window
    this.paginationWindowSize = 5; // Number of page buttons visible at a time
    this.updatePageData();
  }

  updatePageData(): void {
    const dataToPaginate = this.filteredProfiles?.length ? this.filteredProfiles : this.filteredProfiles;
  
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
  
    this.startIndex = startIndex;
    this.paginatedData = dataToPaginate.slice(startIndex, endIndex);
  
    console.log('Paginated Data:', this.paginatedData);
  }

  searchQuery = '';
  // filteredProfiles: any;

  filterData(): void {
    const query = this.searchQuery.toLowerCase();
    
    const filtered = this.filteredProfiles.filter((profile) => {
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

  getFormattedDate(actionDate: string): string {
    const date = new Date(actionDate);
    const day = date.getDate().toString().padStart(2, '0'); // Adds leading zero for single-digit days
    const month = date.toLocaleString("en-IN", { month: "short" }); // Short month name
    const year = date.getFullYear();
    return `${day} ${month} ${year}`;
  }

  // calculatePagination(): void {
  //   const dataToPaginate = this.filteredProfiles?.length ? this.filteredProfiles : this.activeProfiles;
  
  //   this.totalPages = Math.ceil(dataToPaginate.length / this.itemsPerPage);
  
  //   // Define the number of pages to display in the pagination window
  //   this.paginationWindowSize = 5; // Number of page buttons visible at a time
  //   this.updatePageData();
  // }

  // updatePageData(): void {
  //   const dataToPaginate = this.filteredProfiles?.length ? this.filteredProfiles : this.activeProfiles;
  
  //   const startIndex = (this.currentPage - 1) * this.itemsPerPage;
  //   const endIndex = startIndex + this.itemsPerPage;
  
  //   this.startIndex = startIndex;
  //   this.paginatedData = dataToPaginate.slice(startIndex, endIndex);
  
  //   console.log('Paginated Data:', this.paginatedData);
  // }

  close(){
    this.dialogRef.close()
  }
}
