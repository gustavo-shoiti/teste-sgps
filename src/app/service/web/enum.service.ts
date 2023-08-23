import { Filtro } from './../../model/filtro/filtro';
import { FiltroConst } from './../../const/filtro-const';
import { ServiceConst } from './../../const/service-const';
import { AmfAbstractService } from '../amf.abstract.service';
import { ResponseAmf } from './../../model/shared/response-amf';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class EnumService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(EnumService.name, ServiceConst.ENUM,new TokenCookieService(_cookieService));

   }

  listar(filtro: Filtro[]): Promise<ResponseAmf>{
    return super.invoke('listar', [filtro]);
  }




}
