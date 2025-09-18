import { MatSnackBarConfig } from '@angular/material/snack-bar';

export default class Utils {
  static showErrorSnackBar(snackbar, msg, duration) {
    let config = new MatSnackBarConfig();
    config.horizontalPosition = 'center';
    config.verticalPosition = 'top';
    config.duration = duration;
    config.panelClass = ['snackbar'];
    snackbar.open(msg, '', config);
  }

  static showSuccessSnackBar(snackbar, msg, duration) {
    let config = new MatSnackBarConfig();
    config.horizontalPosition = 'center';
    config.verticalPosition = 'top';
    config.duration = duration;
    config.panelClass = ['snackbar'];
    snackbar.open(msg, '', config);
  }
}
