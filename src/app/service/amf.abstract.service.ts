import {Injectable} from '@angular/core';
import {environment} from '../../environments/environment';
import {Router} from '@angular/router';
import {InjectorService} from './injector.service';
import {SessionConst} from '../const/session-const';
import {TokenCookieService} from '../cookie/token-cookie.service';
import { ResponseAmf } from '../model/shared/response-amf';
import { Filtro } from '../model/filtro/filtro';
import {CookieService} from 'ngx-cookie-service';

declare var amf: any;

export class AmfAbstractService<U> {

  protected _AMF: any;
  private readonly _CLASSNAME: string;
  private _router: Router;
  // private _tokenCookie: TokenCookieService;
  // private _cookieService: CookieService;
  public constructor(destination: string,
                     classname: string
                     ) {
    this._router = new Router();

    // this._tokenCookie = new TokenCookieService();


    // console.log('_tokenCookie ', this._tokenCookie)

    this._AMF = new amf.Client(destination, environment.urlAmf);

    this._CLASSNAME = classname;
  }

  public async invoke(methodName: string, args: any[]){
    try {
      return await this._AMF.invoke(this._CLASSNAME, methodName, args, '');
    } catch (e) {
      if (!this.validError(e)) {
        throw e;
      }
    }
  }

  private validError(e: any) {
    if (e.code) {
      if (AmfAbstractService.isSessaoDuplicada(e) || AmfAbstractService.isSessaoExpirada(e)) {
        this._router.navigate([''], {queryParams: {msg: e.message}});
        return true;
      }
    }
    return false;
  }

  private static isSessaoDuplicada(error: { code: number, message: string }): boolean {
    return error.code == 99997 && error.message == SessionConst.SESSAO_DUPLICADA;
  }

  private static isSessaoExpirada(error: { code: number, message: string }): boolean {
    return error.code == 99999 && error.message == SessionConst.SESSAO_EXPIRADA;
  }

}
