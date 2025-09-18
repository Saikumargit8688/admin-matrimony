import { Injectable, NgZone } from '@angular/core';
import { Subject, fromEvent, merge, interval, of } from 'rxjs';
import { switchMap, tap, takeWhile, finalize } from 'rxjs/operators';
import { SessionService } from './session.service';
import Resources from '@constants/resourses';
import { MatDialog } from '@angular/material/dialog';
import { SessionWarningComponent } from 'src/app/dialogs/session-warning/session-warning.component';
import { Router } from '@angular/router';
// import { SessionWarningComponent } from './session-warning.component'; // adjust path

@Injectable({ providedIn: 'root' })
export class IdleService {
  private idleTimeInMs = 5 * 60 * 1000; // 1 min for testing
  private reset$ = new Subject<void>();

  constructor(
    private ngZone: NgZone,
    private sessionService: SessionService,
    private dialog: MatDialog, private route: Router
  ) {
    this.startWatching();
  }

  private startWatching() {
    const activity$ = merge(
      fromEvent(window, 'mousemove'),
      fromEvent(window, 'click'),
      fromEvent(window, 'keypress'),
      fromEvent(window, 'scroll'),
      fromEvent(window, 'touchstart')
    ).pipe(
      tap(() => {
        if (this.isLoggedIn()) {
          console.log('Activity detected at', new Date().toLocaleTimeString());
          this.reset$.next();
        }
      })
    );

    this.ngZone.runOutsideAngular(() => {
      merge(activity$, this.reset$)
        .pipe(
          switchMap(() => {
            if (!this.isLoggedIn()) {
              return of(); // stop timer when not logged in
            }

            const totalSeconds = this.idleTimeInMs / 1000;
            let remaining = totalSeconds;

            return interval(1000).pipe(
              tap(() => {
                console.log(`Idle time remaining: ${remaining}s`);
                remaining--;
              }),
              takeWhile(() => remaining >= 0),
              finalize(() => {
                if (remaining < 0 && this.isLoggedIn()) {
                  this.ngZone.run(() => {
                    console.log('Idle timeout reached!');
                    this.openPopup();
                  });
                }
              })
            );
          })
        )
        .subscribe();
    });
  }

  resetTimer() {
    this.reset$.next();
  }

  private isLoggedIn(): boolean {
    return !!this.sessionService.getItemFromSession(Resources.SessionStorageKeys.AccessToken);
  }

  private openPopup() {
    const dialogRef = this.dialog.open(SessionWarningComponent, {
      width: '400px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 'stay') {
        this.resetTimer();
      } else if (result === 'leave') {
        this.logout();
      }
    });
  }

  private logout() {
    // implement your logout logic here
    console.log('User logged out due to inactivity');
    // this.sessionService.clearSession();
    this.route.navigate(['/login']); // navigate to login page
    
  }
}
