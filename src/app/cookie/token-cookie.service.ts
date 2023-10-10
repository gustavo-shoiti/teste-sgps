import {Injectable} from '@angular/core';
import {CookieService} from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class TokenCookieService {

  private _KEY = 'SGPSWeb-Authorization';

  constructor(private _cookieService: CookieService) {
  }

  set(value: string) {
    this._cookieService.set(this._KEY, value);
  }

  get(): string {
    return this._cookieService.get(this._KEY) || '';
  }

  delete() {
    this._cookieService.deleteAll(this._KEY);
  }
}
