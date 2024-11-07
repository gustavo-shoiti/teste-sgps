import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { ServiceConst } from 'src/app/const/service-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ResponseAmf } from 'src/app/model/shared/response-amf';
import { AgendamentoGeral } from 'src/app/model/web/agendamento-geral';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { AmfAbstractService } from '../amf.abstract.service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class AgendamentoGeralSuporteService extends AmfAbstractService<ResponseAmf> {

  constructor(_cookieService: CookieService) {
    super(AgendamentoGeralSuporteService.name, ServiceConst.AGENDAMENTO_GERAL_SUPORTE, new TokenCookieService(_cookieService));
  }

  salvar(agendamento: AgendamentoGeral, _arrayDiasSemanaSelecionado: any[]){
    console.log("service", agendamento)
    return super.invoke('salvar', [agendamento, _arrayDiasSemanaSelecionado]);
  }

  listar(filtro: Filtro[]) {
    return super.invoke('listar', [filtro]);
  }

  excluir(idAgendamento: number){
    return super.invoke('excluir', [idAgendamento]);
  }

  agendarTecnico(agendamentoGeral: AgendamentoGeral, webAtividadeGeral: number){
    return super.invoke('agendarTecnico', [agendamentoGeral, webAtividadeGeral]);
  }

  abrirAgendamentoNovo(ordemServico: number, tipoAtendimento: string, idTecnico: number){
    return super.invoke('abrirAgendamentoNovo', [ordemServico,tipoAtendimento, idTecnico]);
  }

  localizarAgendamento(ordemServico: number): Promise<ResponseAmf>{
    return super.invoke('localizarAgendamento', [ordemServico]);
  }

  editarAgendamento(codTecnico: number, ordemServico: number, tipoAtendimento: any){
    return super.invoke('editarAgendamento', [codTecnico, ordemServico, tipoAtendimento]);
  }

  salvarRapido(agendamentoGeral: AgendamentoGeral, fkIdWebAtividadeGeral: number){
    return super.invoke('salvarRapido', [agendamentoGeral, fkIdWebAtividadeGeral]);
  }

  excluirPorPeriodo(agendamentoTecnico: AgendamentoGeral, arrayDiasSemanaSelecionado: any[]){
    return super.invoke('excluir', [agendamentoTecnico, arrayDiasSemanaSelecionado]);
  }

  localizarAberto(idTecnico: number, idAtividadeGeral?: number){
    return super.invoke('localizarAberto', [idTecnico, idAtividadeGeral]);
  }
}
