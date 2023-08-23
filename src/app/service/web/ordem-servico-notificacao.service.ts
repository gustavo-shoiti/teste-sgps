import { AmfAbstractService } from '../amf.abstract.service';
import { ServiceConst } from '../../const/service-const';
import { Injectable } from '@angular/core';
import { ResponseAmf } from '../../model/shared/response-amf';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class OrdemServicoNotificacaoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(OrdemServicoNotificacaoService.name, ServiceConst.ORDEM_SERVICO_NOTIFICACAO,new TokenCookieService(_cookieService));
  }

  salvar(ordemServicoNotificacao: any[], filtro: any[]): Promise<ResponseAmf>{
    return super.invoke('salvar',[ordemServicoNotificacao, filtro])
  }

}
