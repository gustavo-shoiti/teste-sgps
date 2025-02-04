import { AmfAbstractService } from './../amf.abstract.service';
import { ServiceConst } from './../../const/service-const';
import { Injectable } from '@angular/core';
import { ResponseAmf } from '../../model/shared/response-amf';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class AgendamentoTecnicoMultiploService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(AgendamentoTecnicoMultiploService.name, ServiceConst.AGENDAMENTO_TECNICO_MULTIPLO, new TokenCookieService(_cookieService));
  }

  excluirPorPeriodo(arrayAgendamentosMultiplos: any) {
    return super.invoke('excluirPorPeriodo', [arrayAgendamentosMultiplos]);
  }

  salvar(tecnicos: any[] ,agendamentos: any[],  treinamento: any = null) {
    return super.invoke('salvar',[tecnicos,agendamentos, treinamento])
  }
}
