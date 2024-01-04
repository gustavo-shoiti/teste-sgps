import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class ListarSGPSService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(ListarSGPSService.name, ServiceConst.LISTAR_SGPS,new TokenCookieService(_cookieService));
  }

  listar_produtos(){
    return super.invoke('listar_produtos', []);
  }

  listar_categorias(){
    return super.invoke('listar_categorias', []);
  }

  listar_situacoes(){
    return super.invoke('listar_situacoes', []);
  }

  listar_modulos() {
    return super.invoke('listar_modulos', []);
  }

}
