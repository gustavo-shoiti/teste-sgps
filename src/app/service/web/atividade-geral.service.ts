import { AtividadeGeral } from './../../model/web/atividade-geral';
import { Injectable } from '@angular/core';
import { AmfAbstractService } from '../amf.abstract.service';
import { ResponseAmf } from '../../model/shared/response-amf';
import { ServiceConst } from '../../const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class AtividadeGeralService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(AtividadeGeralService.name, ServiceConst.ATIVIDADE_GERAL, new TokenCookieService(_cookieService));
  }

  listar(filtro: Array<Filtro>): Promise<ResponseAmf> {
    return super.invoke('listar', [filtro]);
  }

  localizarAgendamentoPorNotificacao(idTecnico: number): Promise<ResponseAmf>  {
    return super.invoke('localizarAgendamentoPorNotificacao', [idTecnico]);
  }

  localizar(idAgendamentoControleVisita: number) {
    return super.invoke('localizar', [idAgendamentoControleVisita]);
  }

  excluir(idTipoAgendamento: number) {
    return super.invoke('excluir', [idTipoAgendamento]);
  }

  salvar(tiposAgendamentoTecnico: AtividadeGeral): Promise<ResponseAmf> {
    return super.invoke('salvar',[tiposAgendamentoTecnico]);
  }

}
