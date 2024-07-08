import { ServiceConst } from './../../const/service-const';
import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { Injectable } from '@angular/core';
import { TicketCustom } from 'src/app/model/trac/ticket-custom';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class TicketCustomService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(TicketCustomService.name, ServiceConst.TICKET_CUSTOM, new TokenCookieService(_cookieService));
   }

   localizarPorValor(ticketCustom: TicketCustom){
    return super.invoke('localizarPorValor',[ticketCustom])
   }

   localizar(ticketCustom: TicketCustom){
    return super.invoke('localizar',[ticketCustom])
   }

   salvar(ticketCustom: any[]){
    return super.invoke('salvar',[ticketCustom])
   }

   alterarPrioridadeTicket(tickets: any[]){
    return super.invoke('alterarPrioridadeTicket',[tickets])
   }
}
