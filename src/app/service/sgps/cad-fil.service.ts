import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class FilialService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(FilialService.name, ServiceConst.FILIAL,new TokenCookieService(_cookieService));
   }

  listar(tipo: Array<any>){
    return super.invoke('listar',[tipo]);
  }
}
