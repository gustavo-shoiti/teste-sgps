import { TicketHistorico } from 'src/app/model/web/ticket-historico';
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
export class TicketHistoricoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(TicketHistoricoService.name, ServiceConst.TICKET_HISTORICO,new TokenCookieService(_cookieService));
  }

  listar(filtros?: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('listar', [filtros]);
  }

  localizarHistorico(codcli: number): Promise<ResponseAmf> {
    return super.invoke('localizarUltimoHistoricoCliente', [codcli]);
  }


  salvar(ticketHistorico: TicketHistorico, alteraProtec?: String) {
    super.invoke('salvar', [ticketHistorico, alteraProtec]);
  }

  alterarHistorico(ticketHistorico: TicketHistorico): Promise<ResponseAmf>{
    return super.invoke('alterarHistorico', [ticketHistorico]);
  }

  listarOrdemServicoComAtendimentoHoje(filtros: Filtro[]): Promise<ResponseAmf>{
    return super.invoke('listarOrdemServicoComAtendimentoHoje', [filtros]);
  }

  localizarUltimoHistoricoCliente(codCli: number):Promise<ResponseAmf>{
    return super.invoke('localizarUltimoHistoricoCliente', [codCli]);
  }

}
