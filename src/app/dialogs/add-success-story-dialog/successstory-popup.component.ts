import { HttpClient, HttpEventType } from '@angular/common/http';
import { Component, ElementRef, Inject, ViewChild } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Utils from '@constants/utils';
import { environment } from '@environments/environment';
import { RestapiService } from '@services/restapi.service';
import { v4 as uuidv4 } from 'uuid';
@Component({
  selector: 'app-successstory-popup',
  templateUrl: './successstory-popup.component.html',
  styleUrls: ['./successstory-popup.component.scss'],
})
export class SuccessstoryPopupComponent {
  imageUrls: any[] = [];
  qrcode = [];
  storiesForm = {
    name: '',
    content: '',

    createdOn: null,
    image: null,
    id: null,
  };
  planLogo: string | ArrayBuffer;
  // fileData: any;
  croppedImages = [];
  fileData: any[] = [];

  formData = {
    brideName: '',
    groomName: '',
    matrimonyId: '',
    customerId: '',
    partnerMatrimonyId: '',
    email: '',
    engagementDate: {
      day: '',
      month: '',
      year: '',
    },
    marriageDate: {
      day: '',
      month: '',
      year: '',
    },
    address: '',
    successStory: '',
    // image: any
  };
  // Array for day options (1 to 31)
  days: number[] = Array.from({ length: 31 }, (_, i) => i + 1);

  // Array for month options (1 to 12)
  months: { value: number; name: string }[] = [
    { value: 1, name: 'January' },
    { value: 2, name: 'February' },
    { value: 3, name: 'March' },
    { value: 4, name: 'April' },
    { value: 5, name: 'May' },
    { value: 6, name: 'June' },
    { value: 7, name: 'July' },
    { value: 8, name: 'August' },
    { value: 9, name: 'September' },
    { value: 10, name: 'October' },
    { value: 11, name: 'November' },
    { value: 12, name: 'December' },
  ];

  // Array for year options, e.g., 1980 to current year
  years: number[] = Array.from(
    { length: 100 },
    (_, i) => new Date().getFullYear() - i
  );

  constructor(
    private restAPI: RestapiService,
    private router: Router,
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<any>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private http: HttpClient,
    private snackbar: MatSnackBar
  ) {}
  ngOnInit() {
    console.log(this.data.dataList);

    this.planLogo = this.data?.dataList?.image;
  }

  close() {
    this.dialogRef.close(false);
  }

  onFileChange(event: any): void {
    const files = event.target.files;
    for (const file of files) {
      this.readFile(file);
    }
  }

  private validateFile(file: File): boolean {
    return true;
  }

  private readFile(file: File): void {
    if (this.validateFile(file)) {
      const reader = new FileReader();
      reader.onload = (e) => {
        // this.imageUrls.push(e.target?.result);
        this.planLogo = e.target?.result as string;
        this.cropImage(this.planLogo, file);
      };
      reader.readAsDataURL(file);
    }
  }

 

  private cropImage(imageSrc: string, originalFile: File): void {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Calculate the size and position for cropping
      const cropSize = Math.min(img.width, img.height);
      const cropX = (img.width - cropSize) / 2;
      const cropY = (img.height - cropSize) / 2;

      // Set canvas size to the crop size
      canvas.width = cropSize;
      canvas.height = cropSize;

      // Draw the cropped image onto the canvas
      ctx.drawImage(
        img,
        cropX,
        cropY,
        cropSize,
        cropSize, // Source rectangle
        0,
        0,
        cropSize,
        cropSize // Destination rectangle
      );

      // Convert the canvas to a Blob
      canvas.toBlob((blob) => {
        if (blob) {
          const newFile = new File([blob], originalFile.name, {
            type: 'image/png',
          });
          this.fileData.push(newFile);
          console.log(this.fileData);

          // Optionally, send the blob to an API
          // this.sendToApi(newFile);
        }
      }, 'image/png');

      // Convert the canvas to a data URL and store it
      this.croppedImages.push(canvas.toDataURL());
    };
    img.src = imageSrc;
  }
  @ViewChild('imageCanvas', { static: true })
  canvas: ElementRef<HTMLCanvasElement>;

  // save() {
  //   const arrayBufferToString = (buffer: ArrayBuffer): string => {
  //     return String.fromCharCode.apply(null, new Uint8Array(buffer) as unknown as number[]);
  //   };

  //   this.storiesForm = {
  //     name: this.storiesForm?.name,
  //     content: this.storiesForm?.content,

  //     createdOn: new Date(),
  //     image: this.croppedImages,
  //     id: !!this.data?.dataList?.id ? this.data?.dataList?.id : uuidv4()
  //   }
  //     console.log(this.storiesForm);
  //     this.dialogRef.close({ name: 'stories', data: this.storiesForm })

  // }

  // submitSS() {
  //   console.log('formData', this.formData);
  //   console.log(JSON.stringify(this.formData));

  //   const cPath = 'admin/successstories';

  //   const bodyObj = {
  //     brideName: this.formData?.brideName,
  //     groomName: this.formData?.groomName,
  //     matrimonyId: this.formData?.matrimonyId,
  //     partnerMatrimonyId: this.formData?.partnerMatrimonyId,
  //     email: this.formData?.email,
  //     marriageDate: {
  //       day: this.formData?.marriageDate?.day,
  //       month: this.formData?.marriageDate?.month,
  //       year: this.formData?.marriageDate?.year,
  //     },
  //     address: this.formData?.address,
  //     successStory: this.formData?.successStory,
  //     image: this.croppedImages,
  //   };
  //   this.restAPI.postAPI(cPath, bodyObj).subscribe(
  //     (data) => {
  //       // this.paidmembersList = data;
  //       // this.getSS();
  //       this.dialogRef.close(true);
  //     },
  //     (err) => {}
  //   );
  // }

  submitSS() {
    console.log("formData", this.formData);
    console.log(JSON.stringify(this.formData));
    // const cPath = `admin/success-stories?brideName=${this.formData?.brideName}&groomName=${this.formData?.groomName}&matrimonyId=${this.formData?.matrimonyId}&partnerMatrimonyId=${this.formData?.partnerMatrimonyId}&email=${this.formData?.email}&day=${this.formData?.marriageDate?.day}&month=${this.formData?.marriageDate?.month}&year=${this.formData?.marriageDate?.year}&address=${this.formData?.address}&successStory=${this.formData?.successStory}`;
    let formData = new FormData();
    for (const file of this.fileData) {
      console.log(file);
      formData.append("files", file, file.name);
    }
    this.http.post(
        `${environment.api_url}admin/success-stories?brideName=${this.formData?.brideName}&groomName=${this.formData?.groomName}&customerId=${this.formData?.customerId}&profileId=${this.formData?.matrimonyId}&partnerCustomerId=${this.formData?.partnerMatrimonyId}&email=${this.formData?.email}&day=${this.formData?.marriageDate?.day}&month=${this.formData?.marriageDate?.month}&year=${this.formData?.marriageDate?.year}&address=${this.formData?.address}&successStory=${this.formData?.successStory}`,
        formData,
        {
          reportProgress: true,
          observe: "events",
        }
      )
      .subscribe(
        (event) => {
          if (event.type === HttpEventType.UploadProgress) {
            // console.log(`Upload progress: ${progress}%`);
          } else if (event.type === HttpEventType.Response) {
            console.log("Upload complete:", event.body);
            setTimeout(() => {
              // this.educationFiles = [];
            }, 500);
            // this.getSS();
        Utils.showSuccessSnackBar(this.snackbar, 'Success story added successfully', 5000);

            this.formData = {
              brideName: '',
              groomName: '',
              matrimonyId: '',
    customerId: '',

              partnerMatrimonyId: '',
              email: '',
              engagementDate: {
                day: '',
                month: '',
                year: '',
              },
              marriageDate: {
                day: '',
                month: '',
                year: '',
              },
              address: '',
              successStory: '',
              // image: any
            };
            this.dialogRef.close(true)
          }
        },
        (error) => {
          console.error("Upload failed:", error);
          // this.educationFiles = [];
          // this.getSS();
        }
      );
  }
  
}
