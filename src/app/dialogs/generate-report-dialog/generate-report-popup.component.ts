import { HttpClient } from '@angular/common/http';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Utils from '@constants/utils';
import { SessionService } from '@services/session.service';

@Component({
  selector: 'app-generate-report-popup',
  templateUrl: './generate-report-popup.component.html',
  styleUrls: ['./generate-report-popup.component.scss'],
})
export class GenerateReportPopupComponent {
  selectedRange: { start: Date | null; end: Date | null } = {
    start: null,
    end: null,
  };
  dateRangeForm: FormGroup;
  filteredData: any[] = [];
  isReportDownloaded: boolean;
  constructor(
    private sessionService: SessionService,
    private router: Router,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private http: HttpClient,
    private snackbar: MatSnackBar
  ) {
    console.log(this.data);

    this.dateRangeForm = this.fb.group({
      range: this.fb.group({
        start: [null],
        end: [null],
      }),
    });
  }

  applyDateRange() {
    // const { start, end } = this.selectedRange;

    const range = this.dateRangeForm.value.range;
    console.log('Start Date:', range.start);
    console.log('End Date:', range.end);

    const start = range.start;
    const end = range.end;
    console.log(start);
    console.log(end);
    if (!start || !end) {
      console.error('Invalid date range selected');
      return;
    }

    this.filteredData = this.data?.data.filter((item) => {
      const createdAtDate = new Date(item.createdAt); // Convert `createdAt` to Date
      return createdAtDate >= start && createdAtDate <= end; // Check if it falls within the range
    });

    console.log('Filtered Data:', this.filteredData);
  }

  // applyDateRange() {
  //   console.log('Selected Range:', this.selectedRange);

  //   if (this.selectedRange.start && this.selectedRange.end) {
  //     // Perform actions with the selected range
  //     const startDate = this.selectedRange.start;
  //     const endDate = this.selectedRange.end;

  //     console.log('Start Date:', startDate);
  //     console.log('End Date:', endDate);
  //   } else {
  //     console.log('No range selected.');
  //   }
  // }

  downloadCSV() {
    if (this.filteredData?.length === 0) {
      Utils.showErrorSnackBar(
        this.snackbar,
        'No Records Found. Please select another date.',
        5000
      );

      return;
    }
    // Convert JSON data to CSV format
    const csvRows = [];

    // Extract headers
    const headers = Object.keys(this.filteredData[0]);
    csvRows.push(headers.join(','));

    // Loop through the data to create CSV rows
    for (const row of this.filteredData) {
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
    a.setAttribute('download', this.data?.name);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    Utils.showErrorSnackBar(
      this.snackbar,
      'Report downloaded successfully.',
      5000
    );
    this.isReportDownloaded = true;
  }

  close() {
    this.dialogRef.close();
  }
}
