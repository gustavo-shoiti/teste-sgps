import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { TicketChange } from 'src/app/model/trac/ticket-change';
import { AmfAbstractService } from 'src/app/service/amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class TicketChangeService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(TicketChangeService.name, ServiceConst.TICKET_CHANGE);
   }

   inserir(ticketChange: TicketChange){
    return super.invoke('inserir',[ticketChange])
   }

   localizarParticipantesAta(ticket: number){
    return super.invoke('localizarParticipantesAta',[ticket])
   }

   localizarParticipantesAtaAssinado(ticket: number){
    return super.invoke('localizarParticipantesAtaAssinado',[ticket])
   }

   localizarAtaProjeto(milestone: string, ata: string, sprint: string){
    return super.invoke('localizarAtaProjeto',[milestone, ata, sprint])
   }

}
