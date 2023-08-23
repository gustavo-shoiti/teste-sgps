import { AgendamentoGeral } from './../../model/web/agendamento-geral';
import {Injectable} from '@angular/core';
import {AmfAbstractService} from '../amf.abstract.service';
import {ResponseAmf} from '../../model/shared/response-amf';
import {ServiceConst} from '../../const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})

export class AgendamentoGeralDesenvolvimentoService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(AgendamentoGeralDesenvolvimentoService.name, ServiceConst.AGENDAMENTO_GERAL_DESENVOLVIMENTO,new TokenCookieService(_cookieService));
  }

  salvar(apontamento: AgendamentoGeral) {
    return super.invoke('salvar', [apontamento]);
  }

  salvarLista(apontamento: AgendamentoGeral[]) {
    return super.invoke('salvarLista', [apontamento]);
  }

  listar(filtro: Filtro[]) {
    return super.invoke('listar', [filtro]);
  }

  excluirLista(id: number){
    return super.invoke('excluirLista', [id]);
  }

  listarUsuarioProjeto(filtro: Filtro[]){
    return super.invoke('listarUsuarioProjeto', [filtro]);
  }

  listarAgrupado(filtro: Filtro[]) {
     return super.invoke('listarAgrupado' , [filtro]);
   }

  salvarPlanejado(apontamento: AgendamentoGeral) {
    return super.invoke('salvarPlanejado', [apontamento]);
  }

  excluir(apontamento: AgendamentoGeral) {
    return super.invoke('excluir', [apontamento]);
  }

  excluirPlanejado(apontamento: AgendamentoGeral) {
    return super.invoke('excluirPlanejado', [apontamento]);
  }

  listarApontamentosEmFalta(filtro: Filtro[], quantidade: number){
    return super.invoke('listarApontamentosEmFalta', [filtro, quantidade]);
  }

  localizarUltimoApontamentoDesconsideraHorarioAlmoco(idUsuario: number){
    return super.invoke('localizarUltimoApontamentoDesconsideraHorarioAlmoco', [idUsuario]);
  }

  localizarUltimoApontamentoGeral(idUsuario: number){
    return super.invoke('localizarUltimoApontamentoGeral', [idUsuario]);

  }

  validarApontamento(data: string, horaFim: string, codTicket: string, desenvolvimento = true){
    return super.invoke('validarApontamento', [data,horaFim,codTicket,desenvolvimento]);

  }



}
