import { ServiceConst } from './../../const/service-const';
import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TicketPontoAlteradoServiceService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(TicketPontoAlteradoServiceService.name, ServiceConst.TICKET_PONTO_ALTERADO);
  }

  listar(idTicket: Number){
    return super.invoke('listar',[idTicket])
  }

  alterarDescricaoMotivo(ticketPontoAlterado: any[]){
    return super.invoke('alterarDescricaoMotivo',[ticketPontoAlterado]);
  }

}
