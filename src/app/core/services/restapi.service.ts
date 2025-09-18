import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { map, tap, timeout, retry } from 'rxjs/operators';
import { SessionService } from './session.service';
import { environment } from 'src/environment/environment';
import Resources from '../constants/resourses';

@Injectable({
  providedIn: 'root',
})
export class RestapiService {
  constructor(
    private http: HttpClient,
    private sessionService: SessionService
  ) {}


  API_URL = environment.api_url;
  offlineMessage: string = 'Ooops! You are not connected internet. Please check.';

  private responseMapper(res: Response) {
    let resObj: any = res;
    return resObj || {};
  }

  // GET API
  getAPI(cPath): Observable<any> {
    let httpOptions = {};

    httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        e_api_key: environment?.e_api_key
      }),
    };
    if (navigator.onLine) {
      return this.http
        .get(this.API_URL + cPath, httpOptions)
        .pipe(timeout(60000), map(this.responseMapper));
    } else {
      window.alert(this.offlineMessage);
      return throwError('You are offline');
    }
  }

  // POST API
  postAPI(cPath, bodyObj): Observable<any> {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        e_api_key: environment?.e_api_key
      }),
  
    };
    if (navigator.onLine) {
      return this.http
        .post<any>(this.API_URL + cPath, bodyObj, httpOptions)
        .pipe(
          timeout(60000),
          tap((data) => {}),
          map(this.responseMapper)
        );
    } else {
      window.alert(this.offlineMessage);
    }
  }

  // PATCH API
  patchAPI(cPath, bodyObj): Observable<any> {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        e_api_key: environment?.e_api_key,
        // Authorization: 
      }),
    };
    if (navigator.onLine) {
      return this.http
        .patch<any>(this.API_URL + cPath, bodyObj, httpOptions)
        .pipe(
          timeout(60000),
          tap((data) => {}),
          map(this.responseMapper)
        );
    } else {
      window.alert(this.offlineMessage);
    }
  }

  // DELETE API
  deleteAPI(cPath, bodyObj): Observable<any> {
    const httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        e_api_key: environment?.e_api_key,
      }),
    };

    if (navigator.onLine) {
      // The correct order is to pass the body as the second argument and options as the third
      return this.http.delete<any>(this.API_URL + cPath, {
        body: bodyObj,
        ...httpOptions,
      });
    } else {
      window.alert(this.offlineMessage);
    }
  }
}
