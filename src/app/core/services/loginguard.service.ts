import { ResourceLoader } from '@angular/compiler';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import Resources from '@constants/resourses';
import { SessionService } from './session.service';

@Injectable({
  providedIn: 'root',
})
export class LoginguardService {
  constructor(private sessionService: SessionService, private router: Router) {}

  canActivate(): boolean {
    if (
      !!this.sessionService.getItemFromSession(
        Resources.SessionStorageKeys.AccessToken
      )
    ) {
      return true;
    } else {
      this.sessionService.clearSessionStorage();
      this.router.navigate(['']);

      return false;
    }
  }
}
