import { Filtro } from './../../model/filtro/filtro';
import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { ServiceConst } from './../../const/service-const';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';


@Injectable({
  providedIn: 'root'
})

export class OrdemServicoServiceNotificacao extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(OrdemServicoServiceNotificacao.name, ServiceConst.ORDEM_SERVICO_NOTIFICACAO,new TokenCookieService(_cookieService));
  }

  listar(filtro: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }
}
