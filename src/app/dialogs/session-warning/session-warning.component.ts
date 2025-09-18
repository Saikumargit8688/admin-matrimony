import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-session-warning',
  templateUrl: './session-warning.component.html',
  styleUrls: ['./session-warning.component.scss']
})
export class SessionWarningComponent {
  constructor(private dialogRef: MatDialogRef<SessionWarningComponent>) {}

  stay() {
    this.dialogRef.close('stay');
  }

  leave() {
    this.dialogRef.close('leave');
  }

}



