import { Filtro } from '../../model/filtro/filtro';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class MonitorOperacaoAgendamentoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(MonitorOperacaoAgendamentoService.name, ServiceConst.MONITOR_OPERACAO_AGENDAMENTO, new TokenCookieService(_cookieService));
  }

  listar(filtros?: Filtro[]):  Promise<ResponseAmf> {
    return super.invoke('listar', [filtros]);
  }
  atualizarDisponivel(disponivel: boolean, fkIdVendedor: number){
    return super.invoke('atualizarDisponivel', [disponivel, fkIdVendedor]);
  }
}
