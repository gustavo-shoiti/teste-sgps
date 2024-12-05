import { Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { RelatorioApontamentoCleanCodeComponent } from './relatorio-apontamento-clean-code/relatorio-apontamento-clean-code.component';
import { RelatorioCalculoPontosPrEquipeComponent } from './relatorio-calculo-pontos-pr-equipe/relatorio-calculo-pontos-pr-equipe.component';
import { RelatorioIndicadorProdutividadeTicketComponent } from './relatorio-indicador-produtividade-ticket/relatorio-indicador-produtividade-ticket.component';
import { RelatorioRetrabalhoDesenvolvimentoComponent } from './relatorio-retrabalho-desenvolvimento/relatorio-retrabalho-desenvolvimento.component';
import { RelatorioProdutividadeIndividualComponent } from './relatorio-produtividade-individual/relatorio-produtividade-individual.component';
import { RelatorioTicketPlanejadoProjetoComponent } from './relatorio-ticket-planejado-projeto/relatorio-ticket-planejado-projeto.component';
import { RelatorioApontamentoHorasEquipeComponent } from './relatorio-apontamento-horas-equipe/relatorio-apontamento-horas-equipe.component';
import { RelatorioIndicardorErroComponent } from './relatorio-indicardor-erro/relatorio-indicardor-erro.component';
import { RelatorioIndicadoresErroProdutoModuloComponent } from './relatorio-indicadores-erro-produto-modulo/relatorio-indicadores-erro-produto-modulo.component';
import { RelatorioIndicadoresDesenvolvimentoComponent } from './relatorio-indicadores-desenvolvimento/relatorio-indicadores-desenvolvimento.component';
import { RelatorioOsAbertaTicketFechadoComponent } from './relatorio-os-aberta-ticket-fechado/relatorio-os-aberta-ticket-fechado.component';
import { RelatorioApontamentoAuditoriaDdComponent } from './relatorio-apontamento-auditoria-dd/relatorio-apontamento-auditoria-dd.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-relatorios-desenvolvimento',
  templateUrl: './relatorios-desenvolvimento.component.html',
  styleUrls: ['./relatorios-desenvolvimento.component.scss']
})
export class RelatoriosDesenvolvimentoComponent{
  @ViewChild('filtroRelatorioApontamentoCleanCode') filtroRelatorioApontamentoCleanCode!: RelatorioApontamentoCleanCodeComponent;
  @ViewChild('filtroRelatorioIndicadoresProdutividadeTicket') filtroRelatorioIndicadoresProdutividadeTicket!: RelatorioIndicadorProdutividadeTicketComponent;
  @ViewChild('filtroRelatorioCalculoPontosPREquipe') filtroRelatorioCalculoPontosPREquipe!: RelatorioCalculoPontosPrEquipeComponent;
  @ViewChild('filtroRelatorioProdutividadeIndividual') filtroRelatorioProdutividadeIndividual!: RelatorioProdutividadeIndividualComponent;
  @ViewChild('filtroRelatorioTicketPlanejadoProjeto') filtroRelatorioTicketPlanejadoProjeto!: RelatorioTicketPlanejadoProjetoComponent;
  @ViewChild('filtroRelatorioRetrabalhoDesenvolvimento') filtroRelatorioRetrabalhoDesenvolvimento!: RelatorioRetrabalhoDesenvolvimentoComponent;
  @ViewChild('filtroRelatorioAgrupamentoPorApontamento') filtroRelatorioAgrupamentoPorApontamento!: RelatorioRetrabalhoDesenvolvimentoComponent;
  @ViewChild('filtroRelatorioApontamentoHoraEquipe') filtroRelatorioApontamentoHoraEquipe!: RelatorioApontamentoHorasEquipeComponent;
  @ViewChild('filtroRelatorioIndicadorErro') filtroRelatorioIndicadorErro!: RelatorioIndicardorErroComponent;
  @ViewChild('filtroRelatorioIndicadoresErroProdutoModulo') filtroRelatorioIndicadoresErroProdutoModulo!: RelatorioIndicadoresErroProdutoModuloComponent;
  @ViewChild('filtroRelatorioTicketPontoAlterado') filtroRelatorioTicketPontoAlterado!: RelatorioIndicadoresErroProdutoModuloComponent;
  @ViewChild('filtroRelatorioIndicadoresDesenvolvimento') filtroRelatorioIndicadoresDesenvolvimento!: RelatorioIndicadoresDesenvolvimentoComponent;
  @ViewChild('filtroRelatorioOsAbertaTicketFechado') filtroRelatorioOsAbertaTicketFechado!: RelatorioOsAbertaTicketFechadoComponent;
  @ViewChild('filtroRelatorioApontamentoAuditoriaDD') filtroRelatorioApontamentoAuditoriaDD!: RelatorioApontamentoAuditoriaDdComponent;


  _relatorios = [
    { rotina: "apontamentoCleanCode", tela: "TelaFiltroRelatorioApontamentoCleanCode", label: "Relatório de Apontamento de Clean Code" },
    { rotina: "apontamentoHoraEquipe", tela: "TelaFiltroRelatorioApontamentoHoraEquipe", label: "Relatório de Apontamentos de Horas das Equipes" },
    { rotina: "indicadorProdutividadeTicket", tela: "TelaFiltroRelatorioIndicadorProdutividadeTicket", label: "Indicador de Produtividade dos Tickets" },
    { rotina: "indicadorErro", tela: "TelaFiltroRelatorioIndicadorErro", label: "Indicador de Erros" },
    { rotina: "calculoPontosPREquipe", tela: "TelaFiltroRelatorioCalculoPontosPREquipe", label: "Participação nos Resultados por Equipe" },
    { rotina: "indicadorErroProdutoModulo", tela: "TelaFiltroRelatorioIndicadoresErroProdutoModulo", label: "Indicador de Erros por Produto e Módulo" },
    { rotina: "produtividadeIndividual", tela: "TelaFiltroRelatorioProdutividadeIndividual", label: "Produtividade Individual" },
    { rotina: "RelatorioTicketPontoAlterado", tela: "TelaFiltroRelatorioTicketPontoAlterado", label: "Tickets com ponto alterado" },
    { rotina: "RelatorioTicketPlanejadoProjeto", tela: "TelaFiltroRelatorioTicketPlanejadoProjeto", label: "Tickets Planejados do Projeto" },
    { rotina: "relatorioIndicadoresDesenvolvimento", tela: "TelaFiltroRelatorioIndicadoresDesenvolvimento", label: "Indicadores de Desenvolvimento" },
    { rotina: "relatorioRetrabalhoDesenvolvimento", tela: "TelaFiltroRelatorioRetrabalhoDesenvolvimento", label: "Retrabalho" },
    { rotina: "relatorioOSAbertaTicketFechado", tela: "TelaFiltroRelatorioOSAbertaTicketFechado", label: "O.S. em Aberto com Ticket Fechado" },
    { rotina: "RelatorioAgrupamentoPorApontamento", tela: "TelaFiltroRelatorioAgrupamentoPorApontamento", label: "Agrupamento por Apontamento" },
    { rotina: "RelatorioApontamentoAuditoriaDD", tela: "TelaFiltroRelatorioApontamentoAuditoriaDD", label: "Apontamento Auditoria de DD" }
  ];

  filtro: string = "";
  _relatoriosFiltro = new Array()

  visible: boolean = false;
  cardName: string = "relatorios"

  constructor(
    private _cardManagerService: CardmanagerService
  ) { }

  open(){
    this.visible = true;
    this._relatoriosFiltro = this._relatorios;
  }

  filtrar(){
    this._relatoriosFiltro = this._relatorios.filter(r => r.label.toLowerCase().indexOf(this.filtro.toLowerCase()) >= 0)
  }

  abrirRelatorio(rotina: string) {
    switch (rotina) {
      case "apontamentoCleanCode":
        this.filtroRelatorioApontamentoCleanCode.open();
        break;
      case "indicadorProdutividadeTicket":
        this.filtroRelatorioIndicadoresProdutividadeTicket.open();
        break;
      case "calculoPontosPREquipe":
        this.filtroRelatorioCalculoPontosPREquipe.open();
        break;
      case "produtividadeIndividual":
        this.filtroRelatorioProdutividadeIndividual.open();
        break;
      case "RelatorioTicketPlanejadoProjeto":
        this.filtroRelatorioTicketPlanejadoProjeto.open();
        break;
      case "relatorioRetrabalhoDesenvolvimento":
        this.filtroRelatorioRetrabalhoDesenvolvimento.open();
        break;
      case "RelatorioAgrupamentoPorApontamento":
        this.filtroRelatorioAgrupamentoPorApontamento.open();
        break;
      case "apontamentoHoraEquipe":
        this.filtroRelatorioApontamentoHoraEquipe.open();
        break;
      case "indicadorErro":
        this.filtroRelatorioIndicadorErro.open();
        break;
      case "indicadorErroProdutoModulo":
        this.filtroRelatorioIndicadoresErroProdutoModulo.open();
        break;
      case "RelatorioTicketPontoAlterado":
        this.filtroRelatorioTicketPontoAlterado.open();
        break;
      case "relatorioIndicadoresDesenvolvimento":
        this.filtroRelatorioIndicadoresDesenvolvimento.open();
        break;
      case "relatorioOSAbertaTicketFechado":
        this.filtroRelatorioOsAbertaTicketFechado.open();
        break;
      case "RelatorioApontamentoAuditoriaDD":
        this.filtroRelatorioApontamentoAuditoriaDD.open()
        break;
      default:
        break;
    }
  }

  onCloseModal() {
    this.visible = false
  }

  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {

    if (this.visible && this._cardManagerService.getLastCard() === this.cardName)
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        this.onClose();
        return;
      }
  }

  onClose() {
    this._cardManagerService.removeCard(this.cardName);
    this.visible = false;  }

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }
}
