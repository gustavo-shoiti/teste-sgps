import { ResponseAmf } from '../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { ServiceConst } from '../../const/service-const';
import { Injectable } from '@angular/core';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class StatusProspeccaoService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(StatusProspeccaoService.name, ServiceConst.STATUS_PROSPECCAO, new TokenCookieService(_cookieService));
   }

  listar(array:Array<any>=[]){
    return super.invoke('listar',[array]);
  }

}
