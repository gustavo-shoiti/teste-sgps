import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { UsuarioHistoricoTicket } from 'src/app/model/web/usuario-historico-ticket';
import { AmfAbstractService } from 'src/app/service/amf.abstract.service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class TicketUsuarioHistoricoService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(TicketUsuarioHistoricoService.name, ServiceConst.TICKET_USUARIO_HISTORICO,new TokenCookieService(_cookieService));
   }

   salvar(filtro: UsuarioHistoricoTicket){
    return super.invoke('salvar',[filtro])
   }

   listar (idUsuario: number){
    return super.invoke('listar',[idUsuario])
   }

}
