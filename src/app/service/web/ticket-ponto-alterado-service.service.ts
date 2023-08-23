import { ServiceConst } from './../../const/service-const';
import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class TicketPontoAlteradoServiceService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(TicketPontoAlteradoServiceService.name, ServiceConst.TICKET_PONTO_ALTERADO,new TokenCookieService(_cookieService));
  }

  listar(idTicket: Number){
    return super.invoke('listar',[idTicket])
  }

  alterarDescricaoMotivo(ticketPontoAlterado: any[]){
    return super.invoke('alterarDescricaoMotivo',[ticketPontoAlterado]);
  }

}
