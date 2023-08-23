import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class TipoPrazoPrevisaoService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(TipoPrazoPrevisaoService.name, ServiceConst.TIPO_PRAZO_PREVISAO,new TokenCookieService(_cookieService));
  }

  localizar(filtro: Filtro[]){
    return super.invoke('localizar',[filtro])
  }
}
