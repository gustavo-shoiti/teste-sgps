import { Filtro } from '../../model/filtro/filtro';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class MonitorOperacaoAtendimentoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(MonitorOperacaoAtendimentoService.name, ServiceConst.MONITOR_OPERACAO_ATENDIMENTO, new TokenCookieService(_cookieService));
  }

  listar(filtros?: Filtro[], mop?: string):  Promise<ResponseAmf> {
    return super.invoke('listar', [filtros, mop]);
  }

  atualizarDisponivel(disponivel: boolean, fkIdVendedor: number){
    return super.invoke('atualizarDisponivel', [disponivel, fkIdVendedor]);
  }

  listarOSTipoRetorno(){
    return super.invoke('listarOSTipoRetorno', [])
  }
}
