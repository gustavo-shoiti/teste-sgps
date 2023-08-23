import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class TipoVisitaService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(TipoVisitaService.name, ServiceConst.TIPO_VISITA,new TokenCookieService(_cookieService));
   }

  listar(tipo: Array<any>){
    return super.invoke('listar',[tipo]);
  }
}
