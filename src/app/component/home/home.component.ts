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
import { VersaoSistemaComponent } from 'src/app/module/geral/versao-sistema/versao-sistema.component';
import { OrdemServicoComponent } from 'src/app/module/ordem-servico/ordem-servico/ordem-servico.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  @ViewChild('ticket', { static: true }) ticket!: AlterarTicketComponent;
  @ViewChild('versao', { static: true }) versao!: VersaoSistemaComponent;
  @ViewChild('ordemServico', { static: true }) ordemServico!: OrdemServicoComponent;
  @ViewChild('ataAlterarTicket', { static: true }) ataAlterarTicket!: AtaAlteracoesTicketComponent;
  @ViewChild('ataRetrospectiva', { static: true }) ataRetrospectiva!: AtaRetrospectivaComponent;
  @ViewChild('ataReview', { static: true }) ataReview!: AtaReviewComponent;
  @ViewChild('ataSP1SP', { static: true }) ataSP1SP!: AtaSp1Sp2Component;
  @ViewChild('listaParticipantesAta', { static: true }) listaParticipantesAta !: ListaParcipantesAtasComponent;
  @ViewChild('listaProjetos', { static: true }) listaProjetos !: ListarProjetosComponent;
  @ViewChild('apontamentoHosras', { static: true }) apontamentoHosras !: ApontamentoHorasComponent;
  @ViewChild('novoProjeto', { static: true }) novoProjeto !: NovoProjetoComponent;
  @ViewChild('gerarPlanoProjeto', {static: true}) gerarPlanoProjeto!: GerarPlanoProjetoComponent;
  @ViewChild('compilarVersaoHarbourMelhoradaComponent', {static: true}) compilarVersaoHarbourMelhoradaComponent!: CompilarVersaoHarbourMelhoradaComponent;
  @ViewChild('releaseNotesComponent', {static: true}) releaseNotesComponent!: ReleaseNotesComponent;

  @ViewChild('container', { read: ViewContainerRef }) container!: ViewContainerRef;
  ticketCount = 0;

  async openTicket(idCodOrd: number = 0) {
    await this.ticket.abrirTicket(idCodOrd)
    await this.ticket.localizarPelaListagem(idCodOrd);

  }
  openVersao() {
    this.versao.show()
  }
  openOrdemServico(idCodOrd: number = 0, alterarOS = true, apenasVisualizar = true, atualizaCamposTela = true, situacaoGeraOutroProcedimento = false) {
    this.ordemServico.buscarOrdemServico(idCodOrd.toString());
    this.ordemServico.apenasVisualizar = apenasVisualizar;
    this.ordemServico.alterarOS = alterarOS;
    this.ordemServico.atualizaCamposTela = atualizaCamposTela;
    this.ordemServico.situacaoGeraOutroProcedimento = situacaoGeraOutroProcedimento;
  }

  openAtaAlteracaoTicket() {
    this.ataAlterarTicket.open();
  }

  openAtaRetrospectiva() {
    this.ataRetrospectiva.open();
  }

  openAtaReview() {
    this.ataReview.open();
  }

  openAtaSp1Sp2() {
    this.ataSP1SP.open()
  }

  openListaParticipantesAta() {
    this.listaParticipantesAta.open();
  }

  openListaProjetos() {
    this.listaProjetos.open();
  }

  openApontamentoHoras() {
    this.apontamentoHosras.open();
  }

  openNovoProjeto() {
    this.novoProjeto.open();
  }

  openGerarPlanoProjeto() {
    this.gerarPlanoProjeto.open();
  }

  openCompilarVersaoHarbourMelhoradaComponent(){
    this.compilarVersaoHarbourMelhoradaComponent.open();
  }

  openReleaseNotes(){
    this.releaseNotesComponent.open()
  }
}


