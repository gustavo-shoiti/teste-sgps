import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';
import { AgendamentoRapido } from 'src/app/model/web/agendamento-rapido';

@Injectable({
  providedIn: 'root'
})

export class AgendamentoRapidoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(AgendamentoRapidoService.name, ServiceConst.AGENDAMENTO_RAPIDO,new TokenCookieService(_cookieService));
  }

  salvar(agedamentoRapido: AgendamentoRapido) {
    return super.invoke('salvar', [agedamentoRapido]);
  }

  listar(filtro: Filtro[]) {
    return super.invoke('listar', [filtro]);
  }

  excluir(id: number) {
    return super.invoke('excluir', [id]);
  }

  localizar(filtro: Filtro[]) {
    return super.invoke('localizar', [filtro]);
  }




}
