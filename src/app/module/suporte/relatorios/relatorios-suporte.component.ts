import { RelatorioParticipacaoIndicadorEntregaSlaComponent } from './relatorio-participacao-indicador-entrega-sla/relatorio-participacao-indicador-entrega-sla.component';
import { RelatorioParticipacaoResultadosEquipeComponent } from './relatorio-participacao-resultados-equipe/relatorio-participacao-resultados-equipe.component';
import { Component, HostListener, ViewChild } from '@angular/core';
import { RelatorioIndicadoresAtendimentoComponent } from './relatorio-indicadores-atendimento/relatorio-indicadores-atendimento.component';
import { RelatorioAtendimentoFaixaHorarioComponent } from './relatorio-atendimento-faixa-horario/relatorio-atendimento-faixa-horario.component';
import { RelatorioTecnicoNaoDisponivelRetornosComponent } from './relatorio-tecnico-nao-disponivel-retornos/relatorio-tecnico-nao-disponivel-retornos.component';
import { RelatorioResumoOrdemServicoComponent } from './relatorio-resumo-ordem-servico/relatorio-resumo-ordem-servico.component';
import { RelatorioComparativoOsvrxDesenvolvimentoComponent } from './relatorio-comparativo-osvrx-desenvolvimento/relatorio-comparativo-osvrx-desenvolvimento.component';
import { RelatorioTempoEntregaOsComponent } from './relatorio-tempo-entrega-os/relatorio-tempo-entrega-os.component';
import { RelatorioOrdemServicoTipoClienteComponent } from './relatorio-ordem-servico-tipo-cliente/relatorio-ordem-servico-tipo-cliente.component';
import { RelatorioOrdemServicoAbertoClienteComponent } from './relatorio-ordem-servico-aberto-cliente/relatorio-ordem-servico-aberto-cliente.component';
import { RelatorioAgendamentosRealizadosComponent } from './relatorio-agendamentos-realizados/relatorio-agendamentos-realizados.component';
import { RelatorioRealizadosTecnicoDetalhadoComponent } from './relatorio-realizados-tecnico-detalhado/relatorio-realizados-tecnico-detalhado.component';
import { RelatorioAcompanhamentoAgendamentosComponent } from './relatorio-acompanhamento-agendamentos/relatorio-acompanhamento-agendamentos.component';
import { RelatorioAgendamentoTecnicoPlanejadoRealizadoComponent } from './relatorio-agendamento-tecnico-planejado-realizado/relatorio-agendamento-tecnico-planejado-realizado.component';
import { RelatorioTempoPreenchimentoOsComponent } from './relatorio-tempo-preenchimento-os/relatorio-tempo-preenchimento-os.component';
import { RelatorioAtendimentoGrupoCategoriaComponent } from './relatorio-atendimento-grupo-categoria/relatorio-atendimento-grupo-categoria.component';
import { RelatorioRankVisitasComponent } from './relatorio-rank-visitas/relatorio-rank-visitas.component';
import { RelatorioClientesUfMunicipiosComponent } from './relatorio-clientes-uf-municipios/relatorio-clientes-uf-municipios.component';
import { RelatorioSgbiUltimoLoginComponent } from './relatorio-sgbi-ultimo-login/relatorio-sgbi-ultimo-login.component';
import { RelatorioClientesDistribuidorAtentimentosSuporteComponent } from './relatorio-clientes-distribuidor-atentimentos-suporte/relatorio-clientes-distribuidor-atentimentos-suporte.component';
import { RelatorioClientesTecnicoResponsavelAtendimentoSuporteComponent } from './relatorio-clientes-tecnico-responsavel-atendimento-suporte/relatorio-clientes-tecnico-responsavel-atendimento-suporte.component';
import { RelatorioTempoAgendamentoExternoControleVisitaComponent } from './relatorio-tempo-agendamento-externo-controle-visita/relatorio-tempo-agendamento-externo-controle-visita.component';
import { RelatorioResumoGeralComponent } from './relatorio-resumo-geral/relatorio-resumo-geral.component';
import { RelatorioSgbiUsabilidadeClientesComponent } from './relatorio-sgbi-usabilidade-clientes/relatorio-sgbi-usabilidade-clientes.component';
import { RelatorioSuporteProdutividadeTecnicosComponent } from './relatorio-suporte-produtividade-tecnicos/relatorio-suporte-produtividade-tecnicos.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-relatorios-suporte',
  templateUrl: './relatorios-suporte.component.html',
  styleUrls: ['./relatorios-suporte.component.scss']
})
export class RelatoriosSuporteComponent {

  @ViewChild('filtroRelatorioIndicadoresAtendimento') filtroRelatorioIndicadoresAtendimento!: RelatorioIndicadoresAtendimentoComponent;
  @ViewChild('filtroAtendimentoFaixaHorario') filtroAtendimentoFaixaHorario!: RelatorioAtendimentoFaixaHorarioComponent;
  @ViewChild('filtroTecnicoNaoDisponivelRetornos') filtroTecnicoNaoDisponivelRetornos!: RelatorioTecnicoNaoDisponivelRetornosComponent;
  @ViewChild('filtroResumoOrdemDeServico') filtroResumoOrdemDeServico!: RelatorioResumoOrdemServicoComponent;
  @ViewChild('filtroComparativoOsvrxDesenvolvimento') filtroComparativoOsvrxDesenvolvimento!: RelatorioComparativoOsvrxDesenvolvimentoComponent;
  @ViewChild('filtroTempoDeEntregaOS') filtroTempoDeEntregaOS!: RelatorioTempoEntregaOsComponent;
  @ViewChild('filtroOrdemServicoPorTipoCliente') filtroOrdemServicoPorTipoCliente!: RelatorioOrdemServicoTipoClienteComponent;
  @ViewChild('filtroOrdemServicoAbertoPorCliente') filtroOrdemServicoAbertoPorCliente!: RelatorioOrdemServicoAbertoClienteComponent;
  @ViewChild('filtroAgendamentosRealizados') filtroAgendamentosRealizados!: RelatorioAgendamentosRealizadosComponent
  @ViewChild('filtroAgendamentoRealizadoPorTecnicoDetalhado') filtroAgendamentoRealizadoPorTecnicoDetalhado!: RelatorioRealizadosTecnicoDetalhadoComponent;
  @ViewChild('filtroAcompanhamentoAgendamentos') filtroAcompanhamentoAgendamentos!: RelatorioAcompanhamentoAgendamentosComponent
  @ViewChild('filtroAgendamentoTecnicoPlanejadoXRealizado') filtroAgendamentoTecnicoPlanejadoXRealizado!: RelatorioAgendamentoTecnicoPlanejadoRealizadoComponent
  @ViewChild('filtroTempoPreenchimentoOS') filtroTempoPreenchimentoOS!: RelatorioTempoPreenchimentoOsComponent
  @ViewChild('filtroAtendimentoGrupoCategoria') filtroAtendimentoGrupoCategoria!: RelatorioAtendimentoGrupoCategoriaComponent
  @ViewChild('filtroRankVisitas') filtroRankVisitas!: RelatorioRankVisitasComponent
  @ViewChild('filtroClientesPorUfMunicipios') filtroClientesPorUfMunicipios!: RelatorioClientesUfMunicipiosComponent
  @ViewChild('filtroSgbiUltimoLogin') filtroSgbiUltimoLogin!: RelatorioSgbiUltimoLoginComponent
  @ViewChild('filtroClientesDistribuidorAtendimentosSuporte') filtroClientesDistribuidorAtendimentosSuporte!: RelatorioClientesDistribuidorAtentimentosSuporteComponent
  @ViewChild('filtroClientesDeTecnicoResponsavelAtendimentosPeloSuporte') filtroClientesDeTecnicoResponsavelAtendimentosPeloSuporte!: RelatorioClientesTecnicoResponsavelAtendimentoSuporteComponent
  @ViewChild('filtroTempoAgendamentoExternoControleVisita') filtroTempoAgendamentoExternoControleVisita!: RelatorioTempoAgendamentoExternoControleVisitaComponent
  @ViewChild('filtroResumoGeral') filtroResumoGeral!: RelatorioResumoGeralComponent
  @ViewChild('filtroRelatorioParticipacaoResultadoPorEquipe') filtroRelatorioParticipacaoResultadoPorEquipe!: RelatorioParticipacaoResultadosEquipeComponent
  @ViewChild('filtroIndicadorEntregaSla') filtroIndicadorEntregaSla!: RelatorioParticipacaoIndicadorEntregaSlaComponent
  @ViewChild('filtroProdutividadeTecnicos') filtroProdutividadeTecnicos!: RelatorioSuporteProdutividadeTecnicosComponent

  // @ViewChild('filtroSgbiUsabilidadeClientes') filtroSgbiUsabilidadeClientes!: RelatorioSgbiUsabilidadeClientesComponent
  _relatorios = [
    { rotina: "indicadoresAtendimento", tela: "TelaFiltroIndicadoresAtendimento", label: "Indicadores de Atendimento" },
    { rotina: "atendimentoFaixaHorario", tela: "TelaFiltroAtendimentoFaixaHorario", label: "Atendimento por Faixa de Horário" },
    { rotina: "tecnicoNaoDisponivelRetornos", tela: "TelaFiltroTecnicoNaoDisponivelRetornos", label: "Técnico Não Disponível (Retornos)" },
    { rotina: "resumoDeOrdemServico", tela: "TelaFiltroResumoDeOrdemServico", label: "Resumo de Ordem de Serviço" },
    { rotina: "comparativoOsvrxDesenvolvimento", tela: "TelaFiltroComparativoOsvrxDesenvolvimento", label: "O.S.V.R.X Desenvolvimento" },
    { rotina: "tempoEntregaOS", tela: "TelaFiltroTempoEntegaOS", label: "Tempo de Entrega da O.S" },
    { rotina: "ordemServicoPorTipoCliente", tela: "TelaFiltroOrdemServicoPorTipoCliente", label: "Ordem de Serviço por Tipo de Cliente" },
    { rotina: "ordemServicoEmAbertoPorCliente", tela: "TelaFiltroOrdemServicoEmAbertoPorCliente", label: "Ordem de Serviço Aberto por Cliente" },
    { rotina: "agendamentosRealizados", tela: "TelaFiltroAgendamentosRealizados", label: "Agendamentos realizados" },
    { rotina: "agendamentoRealizadosPorTenicoDetalhado", tela: "TelaFiltroAgendamentoRealizadosPorTecnicosDetalhado", label: "Agendamentos Realizados por Técnico (Detalhado)" },
    { rotina: "acompanhamentoAgendamentos", tela: "TelaFiltroAcompanhamentoAgendamentos", label: "Acompanhamento de Agendamentos" },
    // { rotina: "agendamentoTecnicoPlanejadoXRealizado", tela: "TelaFiltroAgendamentoTecnicoPlanejadoXRealizado", label: "Técnico de Planejamento X Realizado" },
    { rotina: "tempoPreenchimentoOS", tela: "TelaFiltroTempoPreenchimentoOS", label: "Tempo de Preenchimento de O.S" },
    { rotina: "atendimentoPorGrupoCategoria", tela: "TelaFiltroAtendimentoPorGrupoCategoria", label: "Atendimento Por Grupo Categoria" },
    { rotina: "rankVisitas", tela: "TelaFiltroRankVisitas", label: "Rank Visitas" },
    { rotina: "clientesPorUfMunicipios", tela: "TelaFiltroClientesPorUfMunicipio", label: "Clientes por UF/Munícipio" },
    // { rotina: "sgbiUsabilidadeDosClientes", tela: "TelaFiltroUsabilidadeDosClientes", label: "SGBI - Usabilidade dos Clientes" },
    { rotina: "sgbiUltimoLogin", tela: "TelaFiltroSgbiUltimoLogin", label: "SGBI - Último Login" },
    { rotina: "clientesDistribuidorAtendimentosPeloSuporte", tela: "TelaFiltroClientesistribuidorAtendimentosPeloSuporte", label: "Clientes de Distribuidor Atendidos pelo Sistema" },
    { rotina: "clientesDeTecnicoResponsavelAtendimentosPeloSuporte", tela: "TelaFiltroClientesDeTecnicoResponsabelAtendimentosPeloSuporte", label: "Técnico Responsável Atendidos pelo Suporte" },
    { rotina: "tempoAgendamentoExternoControleVisita", tela: "TelaFiltroTempoAgendamentoExternoControleVisita", label: "Tempo Agendamento Externo X Controle Visita" },
    { rotina: "resumoGeral", tela: "TelaFiltroResumoGeral", label: "Resumo Geral" },
    { rotina: "participacaoResultadosPorEquipe", tela: "TelaFiltroParticipacaoResultadosPorEquipe", label: "Participação de Resultados por Equipe" },
    { rotina: "indicadorEntregaSla", tela: "TelaFiltroIndicadorEntregaSla", label: "Entrega - SLA" },
    { rotina: "produtividadeTecnicos", tela: "TelaFIltroProdutividadeTenicos", label: "Produtividade Técnicos" },
  ];

  constructor(
    private _cardManagerService: CardmanagerService
  ){}

  visible: boolean = false;
  filtro: string = "";
  _relatoriosFiltro = new Array();
  cardName: string = 'relatorios-suporte';
  isModalOpen: boolean = false;

  open() {
    this.visible = true;
    this._relatoriosFiltro = this._relatorios;
  }

  closed() {
    this.visible = false;
  }

  filtrar() {
    this._relatoriosFiltro = this._relatorios.filter(r => r.label.toLowerCase().indexOf(this.filtro.toLowerCase()) >= 0)
  }


  abrirRelatorio(rotina: string) {
    switch (rotina) {
      case "indicadoresAtendimento":
        this.filtroRelatorioIndicadoresAtendimento.open();
        break;
      case "atendimentoFaixaHorario":
        this.filtroAtendimentoFaixaHorario.open();
        break;
      case "tecnicoNaoDisponivelRetornos":
        this.filtroTecnicoNaoDisponivelRetornos.open();
        break;
      case "resumoDeOrdemServico":
        this.filtroResumoOrdemDeServico.open();
        break;
      case "comparativoOsvrxDesenvolvimento":
        this.filtroComparativoOsvrxDesenvolvimento.open();
        break;
      case "tempoEntregaOS":
        this.filtroTempoDeEntregaOS.open();
        break;
      case "ordemServicoPorTipoCliente":
        this.filtroOrdemServicoPorTipoCliente.open();
        break;
      case "ordemServicoEmAbertoPorCliente":
        this.filtroOrdemServicoAbertoPorCliente.open();
        break;
      case "agendamentosRealizados":
        this.filtroAgendamentosRealizados.open();
        break;
      case "agendamentoRealizadosPorTenicoDetalhado":
        this.filtroAgendamentoRealizadoPorTecnicoDetalhado.open();
        break;
      case "acompanhamentoAgendamentos":
        this.filtroAcompanhamentoAgendamentos.open();
        break;
      // case "agendamentoTecnicoPlanejadoXRealizado":
      //   this.filtroAgendamentoTecnicoPlanejadoXRealizado.open();
      //   break;
      case "tempoPreenchimentoOS":
        this.filtroTempoPreenchimentoOS.open();
        break;
      case "atendimentoPorGrupoCategoria":
        this.filtroAtendimentoGrupoCategoria.open();
        break;
      case "rankVisitas":
        this.filtroRankVisitas.open();
        break;
      case "clientesPorUfMunicipios":
        this.filtroClientesPorUfMunicipios.open();
        break;
      case "sgbiUltimoLogin":
        this.filtroSgbiUltimoLogin.open();
        break;
      case "clientesDistribuidorAtendimentosPeloSuporte":
        this.filtroClientesDistribuidorAtendimentosSuporte.open();
        break;
      case "clientesDeTecnicoResponsavelAtendimentosPeloSuporte":
        this.filtroClientesDeTecnicoResponsavelAtendimentosPeloSuporte.open();
        break;
      case "tempoAgendamentoExternoControleVisita":
        this.filtroTempoAgendamentoExternoControleVisita.open();
        break;
      case "resumoGeral":
        this.filtroResumoGeral.open();
        break;
      case "participacaoResultadosPorEquipe":
        this.filtroRelatorioParticipacaoResultadoPorEquipe.open();
        break;
      case "indicadorEntregaSla":
        this.filtroIndicadorEntregaSla.open();
        break;
      case 'produtividadeTecnicos':
        this.filtroProdutividadeTecnicos.open();
        break;
      default:
        break;
    }
    this.isModalOpen = true;
  }

  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {

    if (this.isModalOpen && event.key === 'Escape') {
      event.preventDefault();
      this.closeModal();
      return;
    }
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

  closeModal(){
    this.isModalOpen = false;
  }
}
