import { TicketHistorico } from 'src/app/model/web/ticket-historico';
import { Filtro } from '../../model/filtro/filtro';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';

@Injectable({
  providedIn: 'root'
})
export class TicketHistoricoService extends AmfAbstractService<ResponseAmf> {

  constructor() {
    super(TicketHistoricoService.name, ServiceConst.TICKET_HISTORICO);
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

}
