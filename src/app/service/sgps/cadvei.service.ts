import { Cadvei } from './../../model/sgps/cadvei';
import { Modatp } from '../../model/sgps/modatp';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
@Injectable({
  providedIn: 'root'
})
export class CadveiService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(CadveiService.name, ServiceConst.CADVEI,new TokenCookieService(_cookieService));

   }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  salvar(pCavei: Cadvei) {
    return super.invoke('salvar', [pCavei]);
  }
}
