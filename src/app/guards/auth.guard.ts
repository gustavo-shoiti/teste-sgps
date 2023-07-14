import {Injectable} from '@angular/core';
import {Router, RouterStateSnapshot, UrlTree} from '@angular/router';
import {Observable} from 'rxjs';
import {TokenCookieService} from '../cookie/token-cookie.service';
import {CookieService} from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard{
  private _tokenCookie: TokenCookieService;

  constructor(private _router: Router,
              _cookieService: CookieService) {
    this._tokenCookie = new TokenCookieService(_cookieService);
  }

  canActivate(): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {    
    return this.verificaRotaAlterarSenha();
  }
  
  private async verificaRotaAlterarSenha(){
    let token = this._tokenCookie.get()
    
    console.log('verificaRotaAlterarSenha',token)
    
    if(token){
      return true;
    }else{
      this._router.navigate(['/']);
      return false
    }
  }
}
