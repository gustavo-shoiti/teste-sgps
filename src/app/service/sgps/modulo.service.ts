import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class ModuloService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(ModuloService.name, ServiceConst.MODULO,new TokenCookieService(_cookieService));
  }

  listar(filtro: Array<any>){
    return super.invoke('listar',[filtro]);
  }

}
