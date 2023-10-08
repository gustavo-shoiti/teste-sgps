import { Component, ViewChild, ViewContainerRef } from '@angular/core';
import { AlterarTicketComponent } from 'src/app/module/desenvolvimento/alterar-ticket/alterar-ticket.component';
import { ApontamentoHorasComponent } from 'src/app/module/desenvolvimento/apontamento-horas/apontamento-horas/apontamento-horas.component';
import { AtaAlteracoesTicketComponent } from 'src/app/module/desenvolvimento/ata-reunioes/ata-alteracoes-ticket/ata-alteracoes-ticket.component';
import { AtaRetrospectivaComponent } from 'src/app/module/desenvolvimento/ata-reunioes/ata-retrospectiva/ata-retrospectiva.component';
import { AtaReviewComponent } from 'src/app/module/desenvolvimento/ata-reunioes/ata-review/ata-review.component';
import { AtaSp1Sp2Component } from 'src/app/module/desenvolvimento/ata-reunioes/ata-sp1-sp2/ata-sp1-sp2.component';
import { ListaParcipantesAtasComponent } from 'src/app/module/desenvolvimento/ata-reunioes/lista-parcipantes-atas/lista-parcipantes-atas.component';
import { CompilarVersaoHarbourMelhoradaComponent } from 'src/app/module/desenvolvimento/projeto/compilar-versao-harbour-melhorada/compilar-versao-harbour-melhorada.component';
import { GerarPlanoProjetoComponent } from 'src/app/module/desenvolvimento/projeto/gerar-plano-projeto/gerar-plano-projeto.component';
import { ListarProjetosComponent } from 'src/app/module/desenvolvimento/projeto/listar-projetos/listar-projetos.component';
import { NovoProjetoComponent } from 'src/app/module/desenvolvimento/projeto/novo-projeto/novo-projeto.component';
import { ReleaseNotesComponent } from 'src/app/module/desenvolvimento/projeto/release-notes/release-notes.component';
import { RelatoriosDesenvolvimentoComponent } from 'src/app/module/desenvolvimento/relatorios/relatorios-desenvolvimento.component';
import { VersaoSistemaComponent } from 'src/app/module/geral/versao-sistema/versao-sistema.component';
import { ListagemOrdemServicoComponent } from 'src/app/module/ordem-servico/listagem-ordem-servico/listagem-ordem-servico.component';
import { OrdemServicoComponent } from 'src/app/module/ordem-servico/ordem-servico/ordem-servico.component';
import { MonitorOperacoesComponent } from 'src/app/module/suporte/monitor-operacoes/monitor-operacoes.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})

export class HomeComponent {
  @ViewChild('ticket', { static: false }) ticket!: AlterarTicketComponent;
  @ViewChild('versao', { static: false }) versao!: VersaoSistemaComponent;
  @ViewChild('ordemServico', { read: ViewContainerRef, static: false }) ordemServico!: ViewContainerRef;
  @ViewChild('ataAlterarTicket', { static: false }) ataAlterarTicket!: AtaAlteracoesTicketComponent;
  @ViewChild('ataRetrospectiva', { static: false }) ataRetrospectiva!: AtaRetrospectivaComponent;
  @ViewChild('ataReview', { static: false }) ataReview!: AtaReviewComponent;
  @ViewChild('ataSP1SP', { static: false }) ataSP1SP!: AtaSp1Sp2Component;
  @ViewChild('listaParticipantesAta', { static: false }) listaParticipantesAta !: ListaParcipantesAtasComponent;
  @ViewChild('listaProjetos', { static: false }) listaProjetos !: ListarProjetosComponent;
  @ViewChild('apontamentoHosras', { static: false }) apontamentoHoras !: ApontamentoHorasComponent;
  @ViewChild('novoProjeto', { static: false }) novoProjeto !: NovoProjetoComponent;
  @ViewChild('gerarPlanoProjeto', {static: false}) gerarPlanoProjeto!: GerarPlanoProjetoComponent;
  @ViewChild('compilarVersaoHarbourMelhoradaComponent', {static: false}) compilarVersaoHarbourMelhoradaComponent!: CompilarVersaoHarbourMelhoradaComponent;
  @ViewChild('releaseNotesComponent', {static: false}) releaseNotesComponent!: ReleaseNotesComponent;
  @ViewChild('monitorOperacoes', {static: false}) monitorOperacoes!: MonitorOperacoesComponent;
  @ViewChild('relatorioDesenvolvimento', {static: false}) relatorioDesenvolvimento!: RelatoriosDesenvolvimentoComponent;
  @ViewChild('listagemOrdemServico', {static: false}) listagemOrdemServico!: ListagemOrdemServicoComponent;

  constructor() {}

  async openTicket(idCodOrd: number = 0) {
    await this.ticket.abrirTicket(idCodOrd)
    await this.ticket.localizarPelaListagem(idCodOrd);
  }

  async openOrdemServico(idCodOrd: number = 0, alterarOS = true, apenasVisualizar = true, atualizaCamposTela = true, situacaoGeraOutroProcedimento = false) {
      const ordemServicoRef = this.ordemServico.createComponent(OrdemServicoComponent);
      ordemServicoRef.instance.buscarOrdemServico(idCodOrd.toString())
      ordemServicoRef.instance.apenasVisualizar = apenasVisualizar;
      ordemServicoRef.instance.alterarOS = alterarOS;
      ordemServicoRef.instance.atualizaCamposTela = atualizaCamposTela;
      ordemServicoRef.instance.situacaoGeraOutroProcedimento = situacaoGeraOutroProcedimento;

  }
}
