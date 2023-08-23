import {environment} from '../../environments/environment';
import {Router} from '@angular/router';
import {SessionConst} from '../const/session-const';
import {TokenCookieService} from '../cookie/token-cookie.service';

declare var amf: any;

export class AmfAbstractService<U> {

  protected _AMF: any;
  private readonly _CLASSNAME: string;
  private _router!: Router;

  public constructor(destination: string, classname: string, private tokenCookieService: TokenCookieService) {
    this._AMF = new amf.Client(destination, environment.urlAmf);
    this._CLASSNAME = classname;
  }

  public async invoke(methodName: string, args: any[]){
    try {
      console.log(' AmfAbstractService this._tokenCookie ', this.tokenCookieService)
      return await this._AMF.invoke(this._CLASSNAME, methodName, args, this.tokenCookieService.get());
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
