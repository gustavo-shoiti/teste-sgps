import { Injectable } from '@angular/core';
import { AmfAbstractService } from '../amf.abstract.service';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { ServiceConst } from 'src/app/const/service-const';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class CidadePadraoSGRotaService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(CidadePadraoSGRotaService.name, ServiceConst.CIDADE_PADRAO_SGROTA, new TokenCookieService(_cookieService));
  }

  listar(): Promise<ResponseAmf> {
    return super.invoke('listar', []);
  }
}
