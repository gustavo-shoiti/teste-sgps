import { Injectable } from '@angular/core';
import { ServiceConst } from 'src/app/const/service-const';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { UsuarioHistoricoTicket } from 'src/app/model/web/usuario-historico-ticket';
import { AmfAbstractService } from 'src/app/service/amf.abstract.service';

@Injectable({
  providedIn: 'root'
})
export class TicketUsuarioHistoricoService extends AmfAbstractService<ResponseAmf>{

  constructor() {
    super(TicketUsuarioHistoricoService.name, ServiceConst.TICKET_USUARIO_HISTORICO);
   }

   salvar(filtro: UsuarioHistoricoTicket){
    return super.invoke('salvar',[filtro])
   }

   listar (idUsuario: number){
    return super.invoke('listar',[idUsuario])
   }

}
