import { Filtro } from './../../model/filtro/filtro';
import { TicketConst } from './../../const/ticket-const';
import { Ticket } from './../../model/trac/ticket';
import { AmfAbstractService } from '../amf.abstract.service';
import { ResponseAmf } from './../../model/shared/response-amf';
import { ServiceConst } from './../../const/service-const';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class TicketService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(TicketService.name, ServiceConst.TICKET,new TokenCookieService(_cookieService));
  }

  getTipoRetrabalho(){
    return['Requisitos Alterados','Erro','Mudança na Tecnologia','Melhoria de Desempenho',
    'Requisito não definido','Bug do Suporte Técnico','Parametrização',
    'Falta de Teste Pelo Suporte Técnico','Problema na Base de Dados',
    'Erro (Outra Equipe)','Falta de Conhecimento de Rotina','Problema no Merge entre Versões',
    'Incompatibilidade de Sistema Operacional']
  }

  getTipoRetrabalhoIsErro(){
    return['Erro','Problema no Merge entre Versões'];
  }

  getPontos(){
    return['0','0.5','1','2','3','5','8','13','20'];
  }

  getPontosRetrabalho(){
    return['0','0.5','1','2','3','5','8','13','20'];
  }

  getSprint(){
    return['1','2','3','4'];
  }

  getPesoPlanejado(){
    return['ST','1','2','3','4','5'];
  }

  getRevManual(){
    return ([{ label: TicketConst.REVISAR_MANUAL_NAO, texto: "Não" }, { label: TicketConst.REVISAR_MANUAL_SIM, texto: "Sim" }, { label: TicketConst.REVISAR_MANUAL_REVISADO, texto: "Revisado" }]);
  }
  //------------

  localizar(ticket: string) {
    return super.invoke('localizar', [ticket]);
  }

  verificarPendencia(ticket: Ticket, validarTarefa: boolean, validarAlteracaoPonto: boolean, validarQuestionario: boolean){
    return super.invoke('verificarPendencias', [ticket,validarTarefa,false,validarAlteracaoPonto,validarQuestionario]);
  }

  validarTicketComPontoAlteradoNaAta(ticketValidacao: Ticket){
    return super.invoke('validarTicketComPontoAlteradoNaAta', [ticketValidacao]);
  }

  alteraProtecESuptec(alterandoProtecSuptec: Ticket){
    return super.invoke('alterandoProtecSuptec', [alterandoProtecSuptec]);
  }

  salvar(ticket: Ticket){
    return super.invoke('salvar', [ticket]);
  }

  alterarTicket(ticket: Ticket, salvarSituacao: boolean, transferirTecnico: number){
    return super.invoke('alterarTicket', [ticket, salvarSituacao, transferirTecnico]);
  }

  listar(filtro: any[]): Promise<ResponseAmf>{
    return super.invoke('listar', [filtro]);
  }

  verificarPendencias(ticket: Ticket,validarTarefa: boolean,validarRevisaoOrigemRetorno : boolean,validarAlteracaoPonto: boolean,validarQuestionario: boolean){
    return super.invoke('verificarPendencias', [ticket,validarTarefa,validarRevisaoOrigemRetorno,validarAlteracaoPonto,validarQuestionario]);
  }

  listarTicketUsuario(filtros: Array<Filtro>): Promise<ResponseAmf> {
    return super.invoke('listarTicketUsuario', [filtros]);
  }

  localizarTicketAtaReuniao(filtros: Array<Filtro>): Promise<ResponseAmf>  {
    return super.invoke('localizarTicketAtaReuniao', [filtros]);
  }

  localizarAtaSp1(filtros: Array<Filtro>): Promise<ResponseAmf>  {
    return super.invoke('localizarAtaSp1', [filtros]);
  }

  listarTicketRetirado(dadosTicketRetirado: any[]): Promise<ResponseAmf>  {
    return super.invoke('listarTicketRetirado', [dadosTicketRetirado]);
  }

  listarOSProjeto(filtro: any[]): Promise<ResponseAmf>{
    return super.invoke('listarOSProjeto', [filtro]);
  }

  localizarComentarios(numeroOuFkIdOs: number): Promise<ResponseAmf> {
    return super.invoke('localizarComentarios', [numeroOuFkIdOs]);
  }

  localizarTicketsNaoTestado(filter: Filtro[]): Promise<ResponseAmf> {
    return super.invoke('localizarTicketsNaoTestados', [filter]);
  }
}
