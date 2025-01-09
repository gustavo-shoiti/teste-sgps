import { Component, ViewChild, ViewContainerRef } from '@angular/core';
import { ParametroConst } from 'src/app/const/parametro-const';
import { Parametro } from 'src/app/model/web/parametro';
import { Usuario } from 'src/app/model/web/usuario';
import { AlterarTicketComponent } from 'src/app/module/desenvolvimento/ticket/alterar-ticket/alterar-ticket.component';
import { ApontamentoHorasComponent } from 'src/app/module/desenvolvimento/apontamento-horas/apontamento-horas/apontamento-horas.component';
import { ListagemApontamentoFaltaComponent } from 'src/app/module/desenvolvimento/apontamento-horas/listagem-apontamento-falta/listagem-apontamento-falta.component';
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
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { ListarTicketComponent } from 'src/app/module/desenvolvimento/ticket/listar-ticket/listar-ticket.component';
import { VersaoSgpswebComponent } from 'src/app/module/sistema/versao-sgpsweb/versao-sgpsweb.component';
import { AcaoComponent } from 'src/app/module/geral/usuarios/acao/acao.component';
import { TelaFiltroApontamentoProjetoComponent } from 'src/app/module/desenvolvimento/apontamento-horas/tela-filtro-apontamento-projeto/tela-filtro-apontamento-projeto.component';
import { ApontamentoProjetoComponent } from 'src/app/module/desenvolvimento/apontamento-horas/tela-filtro-apontamento-projeto/apontamento-projeto/apontamento-projeto.component';
import { CadastroParametroComponent } from 'src/app/module/sistema/cadastro-parametro/cadastro-parametro.component';
import { TelaFiltroAbrirOsProjetoComponent } from 'src/app/module/desenvolvimento/projeto/tela-filtro-abrir-os-projeto/tela-filtro-abrir-os-projeto.component';
import { AlterarSenhaComponent } from 'src/app/module/geral/usuarios/alterar-senha/alterar-senha.component';
import { DateField } from 'src/app/util/date-field-util';
import { FiltroConst } from 'src/app/const/filtro-const';
import { AlertService } from 'src/app/service/shared/alert.service';
import { AlertConst } from 'src/app/const/alert-const';
import { NovoControleVisitaComponent } from 'src/app/module/suporte/controle-visita/novo-controle-visita/novo-controle-visita.component';
import { ControleVisitasComponent } from 'src/app/module/suporte/controle-visita/controle-visitas/controle-visitas.component';
import { ModulosProdutoComponent } from 'src/app/module/ordem-servico/cadastro-tabelas/modulos-produto/modulos-produto.component';
import { ListagemTicketNaoTestadosComponent } from 'src/app/module/desenvolvimento/ticket/listagem-ticket-nao-testados/listagem-ticket-nao-testados.component';
import { AlterarMensagemRevisaoComponent } from 'src/app/module/desenvolvimento/ticket/alterar-mensagem-revisao/alterar-mensagem-revisao.component';
import { RelatoriosSuporteComponent } from 'src/app/module/suporte/relatorios/relatorios-suporte.component';
import { AgendarTecnicoComponent } from 'src/app/module/suporte/agendamento/agendar-tecnico/agendar-tecnico.component';
import { NovaOrdemServicoComponent } from 'src/app/module/ordem-servico/nova-ordem-servico/nova-ordem-servico.component';
import { AgendamentosRapidosComponent } from 'src/app/module/geral/usuarios/agendamentos-rapidos/agendamentos-rapidos.component';
import { NovoUsuarioComponent } from 'src/app/module/geral/usuarios/novo-usuario/novo-usuario.component';
import { NovoTreinamentoComponent } from 'src/app/module/geral/treinamento/novo-treinamento/novo-treinamento.component';
import { PessoasComponent } from 'src/app/module/geral/cadastro-tabelas/pessoas/pessoas.component';
import { InstituicaoTreinamentoComponent } from 'src/app/module/geral/cadastro-tabelas/instituicao-treinamento/instituicao-treinamento.component';
import { ListagemUsuarioComponent } from 'src/app/module/geral/usuarios/listagem-usuario/listagem-usuario.component';
import { ListagemAcessosRapidosComponent } from 'src/app/module/geral/usuarios/listagem-acessos-rapidos/listagem-acessos-rapidos.component';
import { ListagemFecharOsProjetoComponent } from 'src/app/module/desenvolvimento/projeto/listagem-fechar-os-projeto/listagem-fechar-os-projeto.component';
import { ListagemTreinamentoComponent } from 'src/app/module/geral/treinamento/listagem-treinamento/listagem-treinamento.component';
import { AlturaAtalhoSuporte } from 'src/app/service/util/altura-atalho-suporte';
import { ModalListagemClientePesquisaComponent } from '../modal-listagem-cliente-pesquisa/modal-listagem-cliente-pesquisa.component';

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
  @ViewChild('listarTicket', {static: false}) listarTicket!: ListarTicketComponent;
  @ViewChild('listarApontamentoFalta', {static: false}) listarApontamentoFalta!: ListagemApontamentoFaltaComponent;
  @ViewChild('versaoSGPSWeb', {static: false}) versaoSGPSWeb!: VersaoSgpswebComponent;
  @ViewChild('acao', {static: false}) acao!: AcaoComponent;
  @ViewChild('filtroApontamentoProjeto', {static: false}) filtroApontamentoProjeto!: TelaFiltroApontamentoProjetoComponent;
  @ViewChild('apontamentoProjeto', {static: false}) apontamentoProjeto!: ApontamentoProjetoComponent;
  @ViewChild('cadastroParametro', {static: false}) cadastroParametro!: CadastroParametroComponent;
  @ViewChild('telaFiltroAbrirOsProjeto', {static: false}) telaFiltroAbrirOsProjeto!: TelaFiltroAbrirOsProjetoComponent;
  @ViewChild('alterarSenha', {static: false}) alterarSenha!: AlterarSenhaComponent;
  @ViewChild('novoControleVisita',{ read: ViewContainerRef, static: false }) novoControleVisita!: ViewContainerRef;
  @ViewChild('controleVisitas',{static: false }) controleVisitas!: ControleVisitasComponent;
  @ViewChild('modulosProduto', {static: false}) modulosProduto!: ModulosProdutoComponent;
  @ViewChild('listagemTicketNaoTestado', {static: false}) listagemTicketNaoTestado!: ListagemTicketNaoTestadosComponent
  @ViewChild('alterarMensagemRevisao', {static: false}) alterarMensagemRevisao!: AlterarMensagemRevisaoComponent
  @ViewChild('relatorioSuporte', {static: false}) relatorioSuporte!: RelatoriosSuporteComponent
  @ViewChild('agendamentoTecnico', {static: false}) agendamentoTecnico!: AgendarTecnicoComponent;
  @ViewChild('novaOrdemServico', {static: false}) novaOrdemServico!: NovaOrdemServicoComponent;
  @ViewChild('agendamentosRapidos', {static: false}) agendamentosRapidos!: AgendamentosRapidosComponent;
  @ViewChild('novoUsuario', {static: false}) novoUsuario!: NovoUsuarioComponent;
  @ViewChild('novoTreinamento', {static: false}) novoTreinamento!: NovoTreinamentoComponent;
  @ViewChild('pessoa', {static: false}) pessoa!: PessoasComponent;
  @ViewChild('instituicaoTreinamento', {static: false}) instituicaoTreinamento!: InstituicaoTreinamentoComponent;
  @ViewChild('listagemUsuario', {static: false}) listagemUsuario!: ListagemUsuarioComponent
  @ViewChild('listagemAcessosRapidos', {static: false}) listagemAcessosRapidos!: ListagemAcessosRapidosComponent
  @ViewChild('listagemfecharOsProjeto', {static: false}) listagemfecharOsProjeto!: ListagemFecharOsProjetoComponent;
  @ViewChild('listagemTreinamento', {static: false}) listagemTreinamento!: ListagemTreinamentoComponent;
  @ViewChild('modalListagemClientePesquisa', { static: false }) modalListagemClientePesquisa!: ModalListagemClientePesquisaComponent;

  public consideraMonitorOperacoes: boolean = false;
  parametro: Parametro[] = [];
  isSuporte = false

  constructor(private _usuarioStorage: UsuarioStorageService,
              private _parametroStorage: ParametroStorageService,
              private _alertService: AlertService,
              private _alturaAtalhoSuporte: AlturaAtalhoSuporte) {
    this.loadUsuario();
  }


  ngAfterViewInit() {
    this.instituicaoTreinamento.instituicaoAtualizada.subscribe(() => {
      this.atualizarNovoTreinamento();
    });

    this.pessoa.pessoaAtualizado.subscribe(() => {
      this.atualizarNovoInstrutor();
    });
  }

  atualizarNovoTreinamento() {
    this.novoTreinamento.listarInstituicaoTreinamento();
  }

  atualizarNovoInstrutor() {
    this.novoTreinamento.listarInstrutor();
  }


  async openTicket(idCodOrd: number = 0) {
    await this.ticket.abrirTicket(idCodOrd)
    await this.ticket.localizarPelaListagem(idCodOrd);
  }

  async openOrdemServico(idCodOrd: number = 0, alterarOS = true, apenasVisualizar = true, atualizaCamposTela = true, situacaoGeraOutroProcedimento = false) {
      const ordemServicoRef = this.ordemServico.createComponent(OrdemServicoComponent);
      ordemServicoRef.instance.txtReabrirOS = idCodOrd ?  idCodOrd.toString() : "";
      ordemServicoRef.instance.buscarOrdemServico(idCodOrd.toString())
      ordemServicoRef.instance.apenasVisualizar = apenasVisualizar;
      ordemServicoRef.instance.alterarOS = alterarOS;
      ordemServicoRef.instance.atualizaCamposTela = atualizaCamposTela;
      ordemServicoRef.instance.situacaoGeraOutroProcedimento = situacaoGeraOutroProcedimento;
  }

  openReabrirOs(){
    const ordemServicoRef = this.ordemServico.createComponent(OrdemServicoComponent);
    ordemServicoRef.instance.reabrirOS = true;
    ordemServicoRef.instance.buscarOrdemServico('0')
    ordemServicoRef.instance.tituloOS = "Reabrir O.S:"
  }

  loadUsuario() {
    let usuario = Object.assign(new Usuario(), this._usuarioStorage.get());
    this.isSuporte = false
    this._alturaAtalhoSuporte.alturaAtalhoSuporte = false
    if(usuario.departamento.nome == "Suporte"){
      this.isSuporte = true
      this._alturaAtalhoSuporte.alturaAtalhoSuporte = true
    }

    this.parametro = this._parametroStorage.get()
    if (usuario.consideraMonitorOperacoes == "S" && (usuario.fkIdRamal == 0 || usuario.fkIdRamal == null)){
      this.consideraMonitorOperacoes = true;
      usuario.fkIdEstacao = 0;
      this._usuarioStorage.set(usuario);
    }

    let parametroIdDepartamentoDesenvolvimento = this.parametro.find((parametro: any) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_DESENVOLVIMENTO) || new Parametro;
    let idDepartamentoQualidadeInovacao = this.parametro.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_QUALIDADE_INOVACAO) || new Parametro;

    if(usuario.departamento.id == Number(parametroIdDepartamentoDesenvolvimento.valorParametro) || usuario.departamento.id == Number(idDepartamentoQualidadeInovacao.valorParametro)){
      this.consideraMonitorOperacoes = false;
    }else{
      this.consideraMonitorOperacoes = true;
    }
  }

  async abrirTelaListagemOrdemServico(_idTecnico: number = 0, _tipoFiltro: string = "", dataInicio: string = "", dataFim: string = "" ){
    if( _idTecnico != 0 && _tipoFiltro != "" ) {
      await this.listagemOrdemServico.open();
      await this.listagemOrdemServico.limparTudo();
      this.listagemOrdemServico.salvarFiltroSelecionado = false;

      switch( _tipoFiltro ) {
        case "ordemServicoHoje":
          this.listagemOrdemServico.status = "null or suptec.codsit is not null";
          this.listagemOrdemServico.cmbFiltrarPor1 = FiltroConst.ORDEM_SERVICO_CODIGO_TECNICO;
          await this.listagemOrdemServico.filtroPorFiltroChange(1);
          this.listagemOrdemServico.selectValueFiltro1 = _idTecnico.toString();
          this.listagemOrdemServico.dtDataDe = DateField.dateToString(new Date(), "yyyy-mm-dd");
          this.listagemOrdemServico.dtDataAte = DateField.dateToString(new Date(), "yyyy-mm-dd");
          this.listagemOrdemServico.listar();
          break;
        case "ordemServicoAberta":
          this.listagemOrdemServico.status = "null";
          this.listagemOrdemServico.cmbFiltrarPor1 = FiltroConst.ORDEM_SERVICO_CODIGO_TECNICO;
          await this.listagemOrdemServico.filtroPorFiltroChange(1);
          this.listagemOrdemServico.selectValueFiltro1 = _idTecnico.toString();
          let dataAtual = new Date();
          let data6MesesAtras = new Date(dataAtual.getFullYear(), dataAtual.getMonth() - 6, dataAtual.getDate());
          this.listagemOrdemServico.dtDataDe = DateField.dateToString(data6MesesAtras, "yyyy-mm-dd");
          this.listagemOrdemServico.listar();
          break;
        case "ordemServicoAcompanhamentoAgendamento":
          this.listagemOrdemServico.status = "null or suptec.codsit is not null";
          this.listagemOrdemServico.cmbFiltrarPor1 = FiltroConst.ORDEM_SERVICO_CODIGO_TECNICO;
          this.listagemOrdemServico.filtroPrimeiroTecnico = true;
          this.listagemOrdemServico.listar();
          break;
        case "atendimentosDeHoje":
          this.listagemOrdemServico.status = "null or suptec.codsit is not null";
          this.listagemOrdemServico.cmbFiltrarPor1 = FiltroConst.ORDEM_SERVICO_CODIGO_TECNICO;
          await this.listagemOrdemServico.filtroPorFiltroChange(1);
          this.listagemOrdemServico.selectValueFiltro1 = _idTecnico.toString();
          this.listagemOrdemServico.dtDataDe = DateField.dateToString(new Date(), "yyyy-mm-dd");
          this.listagemOrdemServico.dtDataAte = DateField.dateToString(new Date(), "yyyy-mm-dd")
          this.listagemOrdemServico.listarOrdemServicoComAtendimentoDeHoje();
          break;
        default:
          this._alertService.message(AlertConst.TITLE_DEFAULT, "Não Implementado")
          break;
      }
    } else {
      this.listagemOrdemServico.salvarFiltroSelecionado = true;
      this.listagemOrdemServico.selecionarFiltroPadraoDoUsuario();
    }
  }

  openControleVisita(id: number = 0, apenasVisualizar: boolean = false){
    const controleVisitaRef = this.novoControleVisita.createComponent(NovoControleVisitaComponent);
    controleVisitaRef.instance.open();
    if(id > 0){
      controleVisitaRef.instance.apenasVisualizar = apenasVisualizar;
      controleVisitaRef.instance.codigoPesquisa = id;
      controleVisitaRef.instance.alterarRegistro(id)
    }
  }
  }
