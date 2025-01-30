import { RelatorioParticipacaoIndicadorEntregaSlaComponent } from './../module/suporte/relatorios/relatorio-participacao-indicador-entrega-sla/relatorio-participacao-indicador-entrega-sla.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from 'src/app/component/home/home.component';
import { LoginComponent } from 'src/app/component/login/login.component';
import { MenuComponent } from '../component/menu/menu.component';
import { AlterarTicketComponent } from '../module/desenvolvimento/ticket/alterar-ticket/alterar-ticket.component';
import { CardComponent } from './card/card.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ToastrModule } from 'ngx-toastr';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AngularEditorModule } from '@kolkov/angular-editor';
import { NgSelectModule } from '@ng-select/ng-select';
import { ModalBasicComponent } from './modal-basic/modal-basic.component';
import { HttpClientModule } from '@angular/common/http';
import { SganexoComponent } from '../component/sganexo/sganexo/sganexo.component';
import { VisualizarImagemComponent } from '../component/sganexo/sganexo/modal/visualizar-imagem/visualizar-imagem.component';
import { RenomearAnexoComponent } from '../component/sganexo/sganexo/modal/renomear-anexo/renomear-anexo.component';
import { BrowserModule } from '@angular/platform-browser';
import { ModalMotivoPontoAlteradoComponent } from '../module/desenvolvimento/ticket/alterar-ticket/modal-motivo-ponto-alterado/modal-motivo-ponto-alterado.component';
import { ModalListagemApontamentoComponent } from '../module/desenvolvimento/ticket/alterar-ticket/modal-listagem-apontamento/modal-listagem-apontamento.component';
import { OrdemServicoComponent } from '../module/ordem-servico/ordem-servico/ordem-servico.component';
import { TelaCadastroDetalheAtendimentoComponent } from '../module/ordem-servico/ordem-servico/tela-cadastro-detalhe-atendimento/tela-cadastro-detalhe-atendimento.component';
import { TelaCadastroListagemOrdemServicoPrevisaoComponent } from '../module/ordem-servico/ordem-servico/tela-cadastro-listagem-ordem-servico-previsao/tela-cadastro-listagem-ordem-servico-previsao.component';
import { TelaCadastroListagemOrdemServicoTestadoComponent } from '../module/ordem-servico/ordem-servico/tela-cadastro-listagem-ordem-servico-testado/tela-cadastro-listagem-ordem-servico-testado.component';
import { TelaCadastroListagemOsVinculadaComponent } from '../module/ordem-servico/ordem-servico/tela-cadastro-listagem-os-vinculada/tela-cadastro-listagem-os-vinculada.component';
import { TelaCadastroMotivoAlteracaoComponent } from '../module/ordem-servico/ordem-servico/tela-cadastro-motivo-alteracao/tela-cadastro-motivo-alteracao.component';
import { TelaCadastroReleaseNotesComponent } from '../module/ordem-servico/ordem-servico/tela-cadastro-release-notes/tela-cadastro-release-notes.component';
import { TelaDetalheRetornoProgramadoComponent } from '../module/ordem-servico/ordem-servico/tela-detalhe-retorno-programado/tela-detalhe-retorno-programado.component';
import { TelaFormatoArquivoOrdemServicoComponent } from '../module/ordem-servico/ordem-servico/tela-formato-arquivo-ordem-servico/tela-formato-arquivo-ordem-servico.component';
import { TelaInformativaAtendimentoComponent } from '../module/ordem-servico/ordem-servico/tela-informativa-atendimento/tela-informativa-atendimento.component';
import { TelaListagemAtendimentoHistoricoPesquisaComponent } from '../module/ordem-servico/ordem-servico/tela-listagem-atendimento-historico-pesquisa/tela-listagem-atendimento-historico-pesquisa.component';
import { TelaMotivoOsNaoAceitaComponent } from '../module/ordem-servico/ordem-servico/tela-motivo-os-nao-aceita/tela-motivo-os-nao-aceita.component';
import { TelaOrdemServicoInformacoesTracComponent } from '../module/ordem-servico/ordem-servico/tela-ordem-servico-informacoes-trac/tela-ordem-servico-informacoes-trac.component';
import { TelaSenhaSuporteComponent } from '../module/ordem-servico/ordem-servico/tela-senha-suporte/tela-senha-suporte.component';
import { ModalListagemClientePesquisaComponent } from '../component/modal-listagem-cliente-pesquisa/modal-listagem-cliente-pesquisa.component';
import { TelaSLAComponent } from '../module/ordem-servico/ordem-servico/tela-sla/tela-sla.component';
import { AtaAlteracoesTicketComponent } from '../module/desenvolvimento/ata-reunioes/ata-alteracoes-ticket/ata-alteracoes-ticket.component';
import { AtaRetrospectivaComponent } from '../module/desenvolvimento/ata-reunioes/ata-retrospectiva/ata-retrospectiva.component';
import { AtaReviewComponent } from '../module/desenvolvimento/ata-reunioes/ata-review/ata-review.component';
import { AtaSp1Sp2Component } from '../module/desenvolvimento/ata-reunioes/ata-sp1-sp2/ata-sp1-sp2.component';
import { ListaParcipantesAtasComponent } from '../module/desenvolvimento/ata-reunioes/lista-parcipantes-atas/lista-parcipantes-atas.component';
import { SgListagemComponent } from '../component/sg-listagem/sg-listagem.component';
import { ListarProjetosComponent } from '../module/desenvolvimento/projeto/listar-projetos/listar-projetos.component';
import { ApontamentoHorasComponent } from '../module/desenvolvimento/apontamento-horas/apontamento-horas/apontamento-horas.component';
import { NovoProjetoComponent } from '../module/desenvolvimento/projeto/novo-projeto/novo-projeto.component';
import { GerarPlanoProjetoComponent } from '../module/desenvolvimento/projeto/gerar-plano-projeto/gerar-plano-projeto.component';
import { CompilarVersaoHarbourMelhoradaComponent } from '../module/desenvolvimento/projeto/compilar-versao-harbour-melhorada/compilar-versao-harbour-melhorada.component';
import { SelectCheckboxComponent } from '../component/select-checkbox/select-checkbox.component';
import { VisualizarProblemaCompilacaoHarbourComponent } from '../module/desenvolvimento/projeto/compilar-versao-harbour-melhorada/modal/visualizar-problema-compilacao-harbour/visualizar-problema-compilacao-harbour.component';
import { CompilacaoHarbourRepositorioComponent } from '../module/desenvolvimento/projeto/compilar-versao-harbour-melhorada/modal/compilacao-harbour-repositorio/compilacao-harbour-repositorio.component';
import { ReleaseNotesComponent } from '../module/desenvolvimento/projeto/release-notes/release-notes.component';
import { ModalAtendimentoOrdemServicoComponent } from '../module/suporte/monitor-operacoes/modal-atendimento-ordem-servico/modal-atendimento-ordem-servico.component';
import { MonitorOperacoesComponent } from '../module/suporte/monitor-operacoes/monitor-operacoes.component';
import { RelatoriosDesenvolvimentoComponent } from '../module/desenvolvimento/relatorios/relatorios-desenvolvimento.component';
import { RelatorioAgrupamentoApontamentoComponent } from '../module/desenvolvimento/relatorios/relatorio-agrupamento-apontamento/relatorio-agrupamento-apontamento.component';
import { RelatorioApontamentoAuditoriaDdComponent } from '../module/desenvolvimento/relatorios/relatorio-apontamento-auditoria-dd/relatorio-apontamento-auditoria-dd.component';
import { RelatorioApontamentoCleanCodeComponent } from '../module/desenvolvimento/relatorios/relatorio-apontamento-clean-code/relatorio-apontamento-clean-code.component';
import { RelatorioApontamentoHorasEquipeComponent } from '../module/desenvolvimento/relatorios/relatorio-apontamento-horas-equipe/relatorio-apontamento-horas-equipe.component';
import { RelatorioCalculoPontosPrEquipeComponent } from '../module/desenvolvimento/relatorios/relatorio-calculo-pontos-pr-equipe/relatorio-calculo-pontos-pr-equipe.component';
import { RelatorioIndicadorProdutividadeTicketComponent } from '../module/desenvolvimento/relatorios/relatorio-indicador-produtividade-ticket/relatorio-indicador-produtividade-ticket.component';
import { RelatorioIndicadoresDesenvolvimentoComponent } from '../module/desenvolvimento/relatorios/relatorio-indicadores-desenvolvimento/relatorio-indicadores-desenvolvimento.component';
import { RelatorioIndicadoresErroProdutoModuloComponent } from '../module/desenvolvimento/relatorios/relatorio-indicadores-erro-produto-modulo/relatorio-indicadores-erro-produto-modulo.component';
import { RelatorioIndicardorErroComponent } from '../module/desenvolvimento/relatorios/relatorio-indicardor-erro/relatorio-indicardor-erro.component';
import { RelatorioOsAbertaTicketFechadoComponent } from '../module/desenvolvimento/relatorios/relatorio-os-aberta-ticket-fechado/relatorio-os-aberta-ticket-fechado.component';
import { RelatorioRetrabalhoDesenvolvimentoComponent } from '../module/desenvolvimento/relatorios/relatorio-retrabalho-desenvolvimento/relatorio-retrabalho-desenvolvimento.component';
import { RelatorioProdutividadeIndividualComponent } from '../module/desenvolvimento/relatorios/relatorio-produtividade-individual/relatorio-produtividade-individual.component';
import { RelatorioTicketPlanejadoProjetoComponent } from '../module/desenvolvimento/relatorios/relatorio-ticket-planejado-projeto/relatorio-ticket-planejado-projeto.component';
import { RelatorioTicketPontoAlteradoComponent } from '../module/desenvolvimento/relatorios/relatorio-ticket-ponto-alterado/relatorio-ticket-ponto-alterado.component';
import { ListagemOrdemServicoComponent } from '../module/ordem-servico/listagem-ordem-servico/listagem-ordem-servico.component';
import { EstacaoComponent } from '../component/estacao/estacao.component';
import { ListagemApontamentoFaltaComponent } from '../module/desenvolvimento/apontamento-horas/listagem-apontamento-falta/listagem-apontamento-falta.component';
import { ListarTicketComponent } from '../module/desenvolvimento/ticket/listar-ticket/listar-ticket.component';
import { VersaoSistemaComponent } from '../module/geral/versao-sistema/versao-sistema.component';
import { VersaoSgpswebComponent } from '../module/sistema/versao-sgpsweb/versao-sgpsweb.component';
import { AcaoComponent } from '../module/geral/usuarios/acao/acao.component';
import { TelaFiltroApontamentoProjetoComponent } from '../module/desenvolvimento/apontamento-horas/tela-filtro-apontamento-projeto/tela-filtro-apontamento-projeto.component';
import { ApontamentoProjetoComponent } from '../module/desenvolvimento/apontamento-horas/tela-filtro-apontamento-projeto/apontamento-projeto/apontamento-projeto.component';
import { HoraMaskDirective } from './diretiva/hora-mask-directive';
import { CadastroParametroComponent } from '../module/sistema/cadastro-parametro/cadastro-parametro.component';
import { DepartamentoParametroComnent } from '../module/sistema/cadastro-parametro/departamentoParametro.component';
import { AcessoRapidoBarComponent } from '../component/acesso-rapido-bar/acesso-rapido-bar.component';
import { TelaCadastroQuestionarioDeAlteracaoDeOutraEquipeComponent } from '../module/desenvolvimento/ticket/alterar-ticket/tela-cadastro-questionario-de-alteracao-de-outra-equipe/tela-cadastro-questionario-de-alteracao-de-outra-equipe.component';
import { TelaFiltroAbrirOsProjetoComponent } from '../module/desenvolvimento/projeto/tela-filtro-abrir-os-projeto/tela-filtro-abrir-os-projeto.component';
import { TelaListagemAbrirOsProjetoComponent } from '../module/desenvolvimento/projeto/tela-filtro-abrir-os-projeto/tela-listagem-abrir-os-projeto/tela-listagem-abrir-os-projeto.component';
import { AlterarSenhaComponent } from '../module/geral/usuarios/alterar-senha/alterar-senha.component';
import { OpcoesMonitorComponent } from '../module/suporte/monitor-operacoes/opcoes-monitor/opcoes-monitor.component';
import { NovoControleVisitaComponent } from '../module/suporte/controle-visita/novo-controle-visita/novo-controle-visita.component';
import { ModalListagemSimplesClienteComponent } from '../module/suporte/controle-visita/novo-controle-visita/modal-listagem-simples-cliente/modal-listagem-simples-cliente.component';
import { CpfCnpjMaskDirective } from './diretiva/cpf-cnpj-mask-directive';
import { ControleVisitasComponent } from '../module/suporte/controle-visita/controle-visitas/controle-visitas.component';
import { ModulosProdutoComponent } from '../module/ordem-servico/cadastro-tabelas/modulos-produto/modulos-produto.component';
import { ListagemTicketNaoTestadosComponent } from '../module/desenvolvimento/ticket/listagem-ticket-nao-testados/listagem-ticket-nao-testados.component';
import { AlterarMensagemRevisaoComponent } from '../module/desenvolvimento/ticket/alterar-mensagem-revisao/alterar-mensagem-revisao.component';
import { RelatoriosSuporteComponent } from '../module/suporte/relatorios/relatorios-suporte.component';
import { RelatorioIndicadoresAtendimentoComponent } from '../module/suporte/relatorios/relatorio-indicadores-atendimento/relatorio-indicadores-atendimento.component';
import { RelatorioAtendimentoFaixaHorarioComponent } from '../module/suporte/relatorios/relatorio-atendimento-faixa-horario/relatorio-atendimento-faixa-horario.component';
import { RelatorioTecnicoNaoDisponivelRetornosComponent } from '../module/suporte/relatorios/relatorio-tecnico-nao-disponivel-retornos/relatorio-tecnico-nao-disponivel-retornos.component';
import { RelatorioResumoOrdemServicoComponent } from '../module/suporte/relatorios/relatorio-resumo-ordem-servico/relatorio-resumo-ordem-servico.component';
import { RelatorioComparativoOsvrxDesenvolvimentoComponent } from '../module/suporte/relatorios/relatorio-comparativo-osvrx-desenvolvimento/relatorio-comparativo-osvrx-desenvolvimento.component';
import { RelatorioTempoEntregaOsComponent } from '../module/suporte/relatorios/relatorio-tempo-entrega-os/relatorio-tempo-entrega-os.component';
import { RelatorioOrdemServicoTipoClienteComponent } from '../module/suporte/relatorios/relatorio-ordem-servico-tipo-cliente/relatorio-ordem-servico-tipo-cliente.component';
import { RelatorioOrdemServicoAbertoClienteComponent } from '../module/suporte/relatorios/relatorio-ordem-servico-aberto-cliente/relatorio-ordem-servico-aberto-cliente.component';
import { RelatorioAgendamentosRealizadosComponent } from '../module/suporte/relatorios/relatorio-agendamentos-realizados/relatorio-agendamentos-realizados.component';
import { RelatorioAgendamentoTecnicoPlanejadoRealizadoComponent } from '../module/suporte/relatorios/relatorio-agendamento-tecnico-planejado-realizado/relatorio-agendamento-tecnico-planejado-realizado.component';
import { RelatorioRealizadosTecnicoDetalhadoComponent } from '../module/suporte/relatorios/relatorio-realizados-tecnico-detalhado/relatorio-realizados-tecnico-detalhado.component';
import { RelatorioAcompanhamentoAgendamentosComponent } from '../module/suporte/relatorios/relatorio-acompanhamento-agendamentos/relatorio-acompanhamento-agendamentos.component';
import { RelatorioTempoPreenchimentoOsComponent } from '../module/suporte/relatorios/relatorio-tempo-preenchimento-os/relatorio-tempo-preenchimento-os.component';
import { RelatorioAtendimentoGrupoCategoriaComponent } from '../module/suporte/relatorios/relatorio-atendimento-grupo-categoria/relatorio-atendimento-grupo-categoria.component';
import { RelatorioRankVisitasComponent } from '../module/suporte/relatorios/relatorio-rank-visitas/relatorio-rank-visitas.component';
import { RelatorioClientesUfMunicipiosComponent } from '../module/suporte/relatorios/relatorio-clientes-uf-municipios/relatorio-clientes-uf-municipios.component';
import { RelatorioSgbiUltimoLoginComponent } from '../module/suporte/relatorios/relatorio-sgbi-ultimo-login/relatorio-sgbi-ultimo-login.component';
import { RelatorioClientesDistribuidorAtentimentosSuporteComponent } from '../module/suporte/relatorios/relatorio-clientes-distribuidor-atentimentos-suporte/relatorio-clientes-distribuidor-atentimentos-suporte.component';
import { RelatorioClientesTecnicoResponsavelAtendimentoSuporteComponent } from '../module/suporte/relatorios/relatorio-clientes-tecnico-responsavel-atendimento-suporte/relatorio-clientes-tecnico-responsavel-atendimento-suporte.component';
import { RelatorioTempoAgendamentoExternoControleVisitaComponent } from '../module/suporte/relatorios/relatorio-tempo-agendamento-externo-controle-visita/relatorio-tempo-agendamento-externo-controle-visita.component';
import { RelatorioResumoGeralComponent } from '../module/suporte/relatorios/relatorio-resumo-geral/relatorio-resumo-geral.component';
import { RelatorioParticipacaoResultadosEquipeComponent } from '../module/suporte/relatorios/relatorio-participacao-resultados-equipe/relatorio-participacao-resultados-equipe.component';
import { RelatorioSgbiUsabilidadeClientesComponent } from '../module/suporte/relatorios/relatorio-sgbi-usabilidade-clientes/relatorio-sgbi-usabilidade-clientes.component';
import { RelatorioSuporteProdutividadeTecnicosComponent } from '../module/suporte/relatorios/relatorio-suporte-produtividade-tecnicos/relatorio-suporte-produtividade-tecnicos.component';
import { AgendarTecnicoComponent } from '../module/suporte/agendamento/agendar-tecnico/agendar-tecnico.component';
import { ModalAgendamentoTecnicoComponent } from '../module/suporte/agendamento/agendar-tecnico/modal-agendamento-tecnico/modal-agendamento-tecnico.component';
import { ModalDiasComponent } from '../module/suporte/agendamento/modal-dias/modal-dias.component';
import { NovaOrdemServicoComponent } from '../module/ordem-servico/nova-ordem-servico/nova-ordem-servico.component';
import { PipesModule } from '../component/pipes/pipes.module';
import { AgendamentosRapidosComponent } from '../module/geral/usuarios/agendamentos-rapidos/agendamentos-rapidos.component';
import { AgendamentoRapidoAtalhosComponent } from '../component/agendamento-apontamento-rapido-atalhos/agendamento-rapido-atalhos/agendamento-rapido-atalhos.component';
import { ObservacaoAgendamentoRapidoComponent } from '../component/agendamento-apontamento-rapido-atalhos/observacao-agendamento-rapido/observacao-agendamento-rapido.component';
import { NotificacaoRetornoComponent } from '../component/agendamento-apontamento-rapido-atalhos/notificacao-retorno/notificacao-retorno.component';
import { NovoUsuarioComponent } from '../module/geral/usuarios/novo-usuario/novo-usuario.component';
import { TabelaPermissaoUsuarioComponent } from '../component/tabela-permissao-usuario/tabela-permissao-usuario.component';
import { NovoTreinamentoComponent } from '../module/geral/treinamento/novo-treinamento/novo-treinamento.component';
import { PessoasComponent } from '../module/geral/cadastro-tabelas/pessoas/pessoas.component';
import { InstituicaoTreinamentoComponent } from '../module/geral/cadastro-tabelas/instituicao-treinamento/instituicao-treinamento.component';
import { ListagemUsuarioComponent } from '../module/geral/usuarios/listagem-usuario/listagem-usuario.component';
import { ListagemAcessosRapidosComponent } from '../module/geral/usuarios/listagem-acessos-rapidos/listagem-acessos-rapidos.component';
import { ListagemFecharOsProjetoComponent } from '../module/desenvolvimento/projeto/listagem-fechar-os-projeto/listagem-fechar-os-projeto.component';
import { CadastroSolucaoTicketComponent } from '../module/desenvolvimento/projeto/listagem-fechar-od-projeto/cadastro-solucao-ticket/cadastro-solucao-ticket.component';
import { ListagemTreinamentoComponent } from '../module/geral/treinamento/listagem-treinamento/listagem-treinamento.component';
import { ListagemTicketsPesquisaComponent } from '../module/desenvolvimento/ticket/alterar-ticket/listagem-tickets-pesquisa/listagem-tickets-pesquisa.component';
import { ModalStatusAgendamentosComponent } from '../module/geral/treinamento/modal-status-agendamentos/modal-status-agendamentos.component';

@NgModule({
  declarations: [
    LoginComponent,
    HomeComponent,
    VersaoSistemaComponent,
    MenuComponent,
    AlterarTicketComponent,
    CardComponent,
    ModalBasicComponent,
    SganexoComponent,
    VisualizarImagemComponent,
    RenomearAnexoComponent,
    ModalMotivoPontoAlteradoComponent,
    ModalListagemApontamentoComponent,
    OrdemServicoComponent,
    TelaCadastroDetalheAtendimentoComponent,
    TelaCadastroListagemOrdemServicoPrevisaoComponent,
    TelaCadastroListagemOrdemServicoTestadoComponent,
    TelaCadastroListagemOsVinculadaComponent,
    TelaCadastroMotivoAlteracaoComponent,
    TelaCadastroReleaseNotesComponent,
    TelaDetalheRetornoProgramadoComponent,
    TelaFormatoArquivoOrdemServicoComponent,
    TelaInformativaAtendimentoComponent,
    TelaListagemAtendimentoHistoricoPesquisaComponent,
    TelaMotivoOsNaoAceitaComponent,
    TelaOrdemServicoInformacoesTracComponent,
    TelaSenhaSuporteComponent,
    ModalListagemClientePesquisaComponent,
    TelaSLAComponent,
    AtaAlteracoesTicketComponent,
    AtaRetrospectivaComponent,
    AtaReviewComponent,
    AtaSp1Sp2Component,
    ListaParcipantesAtasComponent,
    SgListagemComponent,
    ListarProjetosComponent,
    ApontamentoHorasComponent,
    NovoProjetoComponent,
    GerarPlanoProjetoComponent,
    CompilarVersaoHarbourMelhoradaComponent,
    SelectCheckboxComponent,
    VisualizarProblemaCompilacaoHarbourComponent,
    CompilacaoHarbourRepositorioComponent,
    ReleaseNotesComponent,
    ModalAtendimentoOrdemServicoComponent,
    MonitorOperacoesComponent,
    RelatoriosDesenvolvimentoComponent,
    RelatorioAgrupamentoApontamentoComponent,
    RelatorioApontamentoAuditoriaDdComponent,
    RelatorioApontamentoCleanCodeComponent,
    RelatorioApontamentoHorasEquipeComponent,
    RelatorioCalculoPontosPrEquipeComponent,
    RelatorioIndicadorProdutividadeTicketComponent,
    RelatorioIndicadoresDesenvolvimentoComponent,
    RelatorioIndicadoresErroProdutoModuloComponent,
    RelatorioIndicardorErroComponent,
    RelatorioOsAbertaTicketFechadoComponent,
    RelatorioProdutividadeIndividualComponent,
    RelatorioRetrabalhoDesenvolvimentoComponent,
    RelatorioTicketPlanejadoProjetoComponent,
    RelatorioTicketPontoAlteradoComponent,
    ListagemOrdemServicoComponent,
    EstacaoComponent,
    ListarTicketComponent,
    ListagemApontamentoFaltaComponent,
    VersaoSgpswebComponent,
    AcaoComponent,
    TelaFiltroApontamentoProjetoComponent,
    ApontamentoProjetoComponent,
    HoraMaskDirective,
    CadastroParametroComponent,
    DepartamentoParametroComnent,
    AcessoRapidoBarComponent,
    TelaCadastroQuestionarioDeAlteracaoDeOutraEquipeComponent,
    TelaFiltroAbrirOsProjetoComponent,
    TelaListagemAbrirOsProjetoComponent,
    AlterarSenhaComponent,
    OpcoesMonitorComponent,
    NovoControleVisitaComponent,
    ModalListagemSimplesClienteComponent,
    CpfCnpjMaskDirective,
    ControleVisitasComponent,
    ModulosProdutoComponent,
    ListagemTicketNaoTestadosComponent,
    AlterarMensagemRevisaoComponent,
    RelatoriosSuporteComponent,
    RelatorioIndicadoresAtendimentoComponent,
    RelatorioAtendimentoFaixaHorarioComponent,
    RelatorioTecnicoNaoDisponivelRetornosComponent,
    RelatorioResumoOrdemServicoComponent,
    RelatorioComparativoOsvrxDesenvolvimentoComponent,
    RelatorioTempoEntregaOsComponent,
    RelatorioOrdemServicoTipoClienteComponent,
    RelatorioOrdemServicoAbertoClienteComponent,
    RelatorioAgendamentosRealizadosComponent,
    RelatorioRealizadosTecnicoDetalhadoComponent,
    RelatorioAcompanhamentoAgendamentosComponent,
    RelatorioAgendamentoTecnicoPlanejadoRealizadoComponent,
    RelatorioTempoPreenchimentoOsComponent,
    RelatorioAtendimentoGrupoCategoriaComponent,
    RelatorioRankVisitasComponent,
    RelatorioClientesUfMunicipiosComponent,
    RelatorioSgbiUltimoLoginComponent,
    RelatorioClientesDistribuidorAtentimentosSuporteComponent,
    RelatorioClientesTecnicoResponsavelAtendimentoSuporteComponent,
    RelatorioTempoAgendamentoExternoControleVisitaComponent,
    RelatorioResumoGeralComponent,
    RelatorioParticipacaoResultadosEquipeComponent,
    RelatorioParticipacaoIndicadorEntregaSlaComponent,
    RelatorioSgbiUsabilidadeClientesComponent,
    RelatorioSuporteProdutividadeTecnicosComponent,
    AgendarTecnicoComponent,
    ModalAgendamentoTecnicoComponent,
    ModalDiasComponent,
    NovaOrdemServicoComponent,
    AgendamentosRapidosComponent,
    AgendamentoRapidoAtalhosComponent,
    ObservacaoAgendamentoRapidoComponent,
    NotificacaoRetornoComponent,
    NovoUsuarioComponent,
    TabelaPermissaoUsuarioComponent,
    NovoTreinamentoComponent,
    PessoasComponent,
    InstituicaoTreinamentoComponent,
    ListagemUsuarioComponent,
    ListagemAcessosRapidosComponent,
    ListagemUsuarioComponent,
    ListagemFecharOsProjetoComponent,
    CadastroSolucaoTicketComponent,
    ListagemTreinamentoComponent,
    ListagemTicketsPesquisaComponent,
    ModalStatusAgendamentosComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    BrowserAnimationsModule,
    BrowserModule,
    PipesModule,
    ToastrModule.forRoot({
      positionClass: 'toast-top-right'
    }),
    AngularEditorModule,
    NgSelectModule,
    FormsModule,
    HttpClientModule,
    CommonModule
  ],
  exports: [
    LoginComponent,
    HomeComponent,
    VersaoSistemaComponent,
    MenuComponent,
    AlterarTicketComponent,
    CardComponent,
    ModalBasicComponent,
    SganexoComponent,
    VisualizarImagemComponent,
    RenomearAnexoComponent,
    OrdemServicoComponent,
    SgListagemComponent
  ],
  providers: [

  ]
})
export class SharedModule { }
