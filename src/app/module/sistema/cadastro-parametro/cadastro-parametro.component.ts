import { Component, HostListener } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { ParametroConst } from 'src/app/const/parametro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Parametro } from 'src/app/model/web/parametro';
import { Usuario } from 'src/app/model/web/usuario';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { ListarSGPSService } from 'src/app/service/sgps/listar-sgps.service';
import { ModatpService } from 'src/app/service/sgps/modatp.service';
import { TabVenService } from 'src/app/service/sgps/tabven.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { AtividadeGeralService } from 'src/app/service/web/atividade-geral.service';
import { CategoriaService } from 'src/app/service/web/categoria.service';
import { CidadePadraoSGRotaService } from 'src/app/service/web/cidade-padrao-sg-rota.service';
import { ClienteService } from 'src/app/service/web/cliente.service';
import { DepartamentoService } from 'src/app/service/web/departamento.service';
import { ParametroService } from 'src/app/service/web/parametro.service';
import { StatusProspeccaoService } from 'src/app/service/web/status-prospeccao.service';
import { TracService } from 'src/app/service/web/trac.service';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';

export class InputDepartamento {
  id: string = "";
  name: string = "";
  labelParametro: string = "";
  dataProvider: any[] = []
  padrao: string = "";
  valor: string = "";
  selectCheckBox: boolean = false;

  InputDepartamento(id: string, name: string, labelParametro: string, dataProvider: [], padrao: string, valor: string) {
    this.id = id;
    this.name = name;
    this.labelParametro = labelParametro;
    this.dataProvider = dataProvider;
    this.padrao = padrao;
    this.valor = valor;
  }
}

@Component({
  selector: 'app-cadastro-parametro',
  templateUrl: './cadastro-parametro.component.html',
  styleUrls: ['./cadastro-parametro.component.scss']
})

export class CadastroParametroComponent {

  formularioTreinamento!: FormGroup;
  formularioMonitor!: FormGroup;
  formularioGeral!: FormGroup;
  formularioEmpresaParceira!: FormGroup;
  formularioDepartamento!: FormGroup;

  _atividadeApontamentoAgendamento = new Array();
  _atividadeApontamentoAgendamentoProvider = new Array();

  _clienteControleVisita = new Array();
  _clienteControleVisitaProvider = new Array();

  _departamento = new Array();
  _tipoRetrabalhoErro = new Array();
  _tipoRetrabalhoErroProvider = new Array();

  _tecnicos = new Array();
  _cmbTecnicoOSTreinamentoAutomatico = new Array();

  _categorias = new Array();
  _cmbCategoriaOSTreinamentoAutomatico = new Array();
  _categoriaSelectCheckValor = new Array();
  _cmbCkCategoriaOSDestacarNotificacoes = new Array();

  _situacoes = new Array();
  _cmbSituacaoPassarOSSG = new Array();
  _cmbSituacaoOSTreinamentoAutomatico = new Array()

  _statusProspeccaoComercial = new Array();
  _statusProspeccaoComercialProvider = new Array();

  _cidadePadraoSGRotaComercial = new Array();
  _cidadePadraoSGRotaComercialProvider = new Array();

  _parametroAtribuicoes = new Array();
  _cmbParametroOptions = new Array();
  _cmbParametro = new Array();

  _parametroDepartamento = new Array()
  _parametroAtribuicoesRemovido = new Array();
  _parametros: Parametro[] = new Array<Parametro>();
  _todosParametros = new Array<Parametro>();

  _cmbProdutoOSTreinamentoAutomatico = new Array();
  _cmbModuloOSTreinamentoAutomatico = new Array();

  _camposParametroDepartamento = Array();
  inputDepartamento = new InputDepartamento() || null;

  // model Atribuiçoes Departamento
  cmbDepartamento: number = 0;
  cmbParametro: string = "";
  cmbDepartamentoImportar: string = "";

  //parametroDepDesenvolvimento

  idApontamentoCorrecaoErro: Parametro = new Parametro();
  idApontamentoDesenvolvimento: Parametro = new Parametro();
  idApontamentoCleanCode: Parametro = new Parametro();
  idApontamentoAuditoriaDD: Parametro = new Parametro();
  tipoRetrabalhoErro: Parametro = new Parametro();
  idApontamentoCafe: Parametro = new Parametro();
  idApontamentoGinastica: Parametro = new Parametro();
  idApontamentoTeste: Parametro = new Parametro();

  //parametroDepSuporte

  categoriaOSImplantacao: Parametro = new Parametro();
  situacaoOSMotivoNaoAceita: Parametro = new Parametro();
  situacaoOSSolicitarMotivo: Parametro = new Parametro();
  categoriaOSSolicitarMotivo: Parametro = new Parametro();
  idAgendamentoPlantao: Parametro = new Parametro();
  idAgendamentoCafe: Parametro = new Parametro();
  idAgendamentoOutro: Parametro = new Parametro();
  idAgendamentoAjudaSuporte: Parametro = new Parametro();
  idAgendamentoAtendimento: Parametro = new Parametro();
  idAgendamentoControleVisita: Parametro = new Parametro();
  idAgendamentoDeslocamentoControleVisita: Parametro = new Parametro();
  codcliControleVisita: Parametro = new Parametro();
  idAgendamentoCafeProgramado: Parametro = new Parametro();
  idAgendamentoAtualizacao: Parametro = new Parametro();
  idAgendamentoBanheiro: Parametro = new Parametro();
  idAgendamentoReview: Parametro = new Parametro();
  idUsuarioRetorno: Parametro = new Parametro();
  idAgendamentoTreinamentoInstrutor: Parametro = new Parametro();
  idAgendamentoTreinamentoParticipante: Parametro = new Parametro();
  idAgendamentoChecklist: Parametro = new Parametro();

  //parametroDepComercial

  tempoPesquisa: Parametro = new Parametro();
  idAgendamentoProspeccao: Parametro = new Parametro();
  satisfacaoClienteDias: Parametro = new Parametro();
  atendimentoTelefonicoDias: Parametro = new Parametro();
  controleVisitaDias: Parametro = new Parametro();
  statusProspeccaoComercial: Parametro = new Parametro();
  cidadePadraoSGRotaComercial: Parametro = new Parametro();

  usuario: Usuario = new Usuario();

  visible = false;
  cardName: string = "cadastro-parametro"

  constructor(private _router: Router,
    private _atividadeGeralService: AtividadeGeralService,
    private _clienteService: ClienteService,
    private _departamentoService: DepartamentoService,
    private _notificationService: NotificationService,
    private _tracService: TracService,
    private _tabvenService: TabVenService,
    private _categoriaService: CategoriaService,
    private _listarSGPSService: ListarSGPSService,
    private _statusProspeccaoService: StatusProspeccaoService,
    private _cidadePadraoSGRotaService: CidadePadraoSGRotaService,
    private _parametrosService: ParametroService,
    private _modatpService: ModatpService,
    private _paremetroStorageService: ParametroStorageService,
    private _usuarioStorageService: UsuarioStorageService,
    private _cardManagerService: CardmanagerService
  ) {
    this.carregarFormularioMonitor();
    this.carregarFormulariGeral();
    this.carregarFormulariEmpresaParceira();
    this.carregarFormularioTreinamento();
    this.carregarParametros();
  }

  open() {
    this.usuario = this._usuarioStorageService.get()
    this.listarAtividadeApontamentoAgendamento();
    this.listarClientes();
    this.listarDepartamento();
    this.listarTipoRetrabalho();
    this.listaTecnico();
    this.listarCategoria();
    this.listaSituacao();
    this.listarCidadesSGRota();
    this.listarStatusProspeccaoComercial();
    this.listarParametroAtribuicoes();
    this.listaProduto();
    this.visible = true
  }

  onClose() {
    this.carregarFormularioMonitor();
    this.carregarFormulariGeral();
    this.carregarFormulariEmpresaParceira();
    this.carregarFormularioTreinamento();
    this.carregarParametros();
    this._camposParametroDepartamento = [];
    this.visible = false;
  }

  private async carregarParametros() {
    await this.dadosParametro();
    //monitorDeOperações
    this.formularioMonitor = new FormGroup({
      nsTempoAtendimentoTel: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_MAXIMO_ATENDIMENTO_TELEFONE)!.valorParametro, Validators.required),
      nsTempoAtendimentoChat: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_MAXIMO_ATENDIMENTO_CHAT)!.valorParametro, Validators.required),
      nsTempoAtendimentoSupRemoto: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_MAXIMO_ATENDIMENTO_SUPORTE_REMOTO)!.valorParametro, Validators.required),
      nsTempoATendimentoRetorno: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_MAXIMO_ATENDIMENTO_RETORNO)!.valorParametro, Validators.required),
      nsIntervaloAtualizaMonitor: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_INTERVALO_ATUALIZACAO_MONITOR_OPERACAO)!.valorParametro, Validators.required),
      nsIntervaloAtualizaMonitorTV: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_INTERVALO_ATUALIZACAO_MONITOR_OPERACAO_TV)!.valorParametro, Validators.required),
      nsIntervaloGravaOrdemServico: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_INTERVALO_GRAVACAO_AUTOMATICA_ORDEM_SERVICO)!.valorParametro, Validators.required),
      nsEstacaoTV: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_ESTACAO_USUARIO_MONITOR_TV)!.valorParametro, Validators.required),
      nsTempoMaximoAgendamentoCafe: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_MAXIMO_AGENDAMENTO_CAFE)!.valorParametro, Validators.required),
    })
    //geral
    this.formularioGeral = new FormGroup({
      nsTempoAlertaAgendamento: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_ALERTA_AGENDAMENTO)!.valorParametro, Validators.required),
      nsIntervaloAtualizacaoNotificacoes: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_INTERVALO_ATUALIZACAO_NOTIFICACAO)!.valorParametro, Validators.required),
      cmbSituacaoOSSubirVersao: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SITUACAO_OS_SUBIR_VERSAO)!.valorParametro, Validators.required),
      cmbDepartamentoDesenvolvimento: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_DESENVOLVIMENTO)!.valorParametro, Validators.required),
      nsTempoAtualizacaoListagemTelefone: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_ATUALIZACAO_LISTAGEM_TELEFONE)!.valorParametro, Validators.required),
      cmbDepartamentoSuporte: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_SUPORTE)!.valorParametro, Validators.required),
      cmbDepartamentoComercial: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_COMERCIAL)!.valorParametro, Validators.required),
      cmbDepartamentoSuporteAnalise: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_SUPORTE_ANALISE)!.valorParametro, Validators.required),
      cmbDepartamentoQualidadeInovacao: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_QUALIDADE_INOVACAO)!.valorParametro, Validators.required),
      nsTempoIntervaloAtualizarSenha: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_INTERVALO_ATUALIZAR_SENHA)!.valorParametro, Validators.required),
    })
    //empresa parceira
    this.formularioEmpresaParceira = new FormGroup({
      cmbSituacaoPassarOSSG: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_SITUACAO_PASSAR_OS_SG)!.valorParametro,),
      txtParceiroClienteOS: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_CLIENTE_OS)!.valorParametro),
      txtParceiroEmailAcompanhamentoOS: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_EMAIL_ACOMPANHAMENTO_OS)!.valorParametro),
      txtParceiroProdutoOS: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_PRODUTO_OS)!.valorParametro),
      txtParceiroModuloOS: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_MODULO_OS)!.valorParametro, Validators.required),
      txtParceiroTecnicoOS: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_TECNICO_OS)!.valorParametro),
      txtParceiroCodSituacaoFinalizarOS: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_CODIGO_SITUACAO_FINALIZAR_OS_SG)!.valorParametro),
      cmbDepartamentoQualidadeInovacao: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_QUALIDADE_INOVACAO)!.valorParametro),
      txtParceiroSituacaoOS: new FormControl(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_SITUACAO_OS)!.valorParametro),
    })
    //treinamento
    this.formularioTreinamento.controls['cmbProdutoOSTreinamentoAutomatico'].setValue(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AUTOMATICO_PRODUTO_OS_TREINAMENTO)!.valorParametro);
    this.listaModulos();
    this.formularioTreinamento.controls['cmbModuloOSTreinamentoAutomatico'].setValue(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AUTOMATICO_MODULO_OS_TREINAMENTO)!.valorParametro);
    this.formularioTreinamento.controls['cmbCategoriaOSTreinamentoAutomatico'].setValue(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AUTOMATICO_CATEGORIA_OS_TREINAMENTO)!.valorParametro);
    this.formularioTreinamento.controls['cmbTecnicoOSTreinamentoAutomatico'].setValue(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AUTOMATICO_TECNICO_OS_TREINAMENTO)!.valorParametro);
    this.formularioTreinamento.controls['cmbSituacaoOSTreinamentoAutomatico'].setValue(this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AUTOMATICO_SITUACAO_OS_TREINAMENTO)!.valorParametro);

    this.validaFormularioEmpresaParceira();
  }

  carregarFormularioMonitor() {
    this.formularioMonitor = new FormGroup({
      nsTempoAtendimentoTel: new FormControl('', Validators.required),
      nsTempoAtendimentoChat: new FormControl('', Validators.required),
      nsTempoAtendimentoSupRemoto: new FormControl('', Validators.required),
      nsTempoATendimentoRetorno: new FormControl('', Validators.required),
      nsIntervaloAtualizaMonitor: new FormControl('', Validators.required),
      nsIntervaloAtualizaMonitorTV: new FormControl('', Validators.required),
      nsIntervaloGravaOrdemServico: new FormControl('', Validators.required),
      nsEstacaoTV: new FormControl('', Validators.required),
      nsTempoMaximoAgendamentoCafe: new FormControl('', Validators.required),
    })
  }

  carregarFormulariGeral() {
    this.formularioGeral = new FormGroup({
      nsTempoAlertaAgendamento: new FormControl('', Validators.required),
      nsIntervaloAtualizacaoNotificacoes: new FormControl('', Validators.required),
      cmbSituacaoOSSubirVersao: new FormControl('', Validators.required),
      cmbDepartamentoDesenvolvimento: new FormControl('', Validators.required),
      nsTempoAtualizacaoListagemTelefone: new FormControl('', Validators.required),
      cmbDepartamentoSuporte: new FormControl('', Validators.required),
      cmbDepartamentoComercial: new FormControl('', Validators.required),
      cmbDepartamentoSuporteAnalise: new FormControl('', Validators.required),
      cmbDepartamentoQualidadeInovacao: new FormControl('', Validators.required),
      nsTempoIntervaloAtualizarSenha: new FormControl('', Validators.required),
    })
  }

  carregarFormulariEmpresaParceira() {
    this.formularioEmpresaParceira = new FormGroup({
      cmbSituacaoPassarOSSG: new FormControl('', Validators.required),
      lblSituacaoAbrirOSSG: new FormControl('', Validators.required),
      txtParceiroClienteOS: new FormControl('', Validators.required),
      txtParceiroEmailAcompanhamentoOS: new FormControl('', Validators.required),
      txtParceiroProdutoOS: new FormControl('', Validators.required),
      txtParceiroModuloOS: new FormControl('', Validators.required),
      txtParceiroTecnicoOS: new FormControl('', Validators.required),
      txtParceiroCodSituacaoFinalizarOS: new FormControl('', Validators.required),
      cmbDepartamentoQualidadeInovacao: new FormControl('', Validators.required),
      txtParceiroSituacaoOS: new FormControl('', Validators.required),
    })
  }

  carregarFormularioTreinamento() {
    this.formularioTreinamento = new FormGroup({
      cmbProdutoOSTreinamentoAutomatico: new FormControl('', Validators.required),
      cmbModuloOSTreinamentoAutomatico: new FormControl('', Validators.required),
      cmbCategoriaOSTreinamentoAutomatico: new FormControl('', Validators.required),
      cmbTecnicoOSTreinamentoAutomatico: new FormControl('', Validators.required),
      cmbSituacaoOSTreinamentoAutomatico: new FormControl('', Validators.required)
    })
  }

  async dadosParametro() {
    try {
      this._parametros = this._paremetroStorageService.get();
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async cmbDepartamento_Change() {
    this.cmbDepartamento = this.usuario.fkIdDepartamento;
    if (!this.cmbDepartamento) {
      return;
    }
    this._camposParametroDepartamento = new Array()
    let filtros = new Array();
    filtros.push(new Filtro(FiltroConst.PARAMETRO_DEPARTAMENTO_FK_ID_DEPARTAMENTO, this.cmbDepartamento.toString()));

    try {
      let res = await this._parametrosService.listarPorDepartamento(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._parametroDepartamento = res.data.body;
        this._parametroDepartamento.forEach(paramDept => {
          this.adicionarParametro(paramDept);
          let index = this._cmbParametro.map(param => param.value).indexOf(paramDept.nomeParametro);
          this._cmbParametro.splice(index, 1);
        });

        this._cmbParametro = [... this._cmbParametro]

      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private carregarParametrosDepartamentoDesenvolvimento() {
    this.idApontamentoCorrecaoErro = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idApontamentoCorrecaoErro');
    this.idApontamentoDesenvolvimento = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idApontamentoDesenvolvimento');
    this.idApontamentoCleanCode = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idApontamentoCleanCode');
    this.idApontamentoAuditoriaDD = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idApontamentoAuditoriaDD');
    this.tipoRetrabalhoErro = this._parametroAtribuicoes.find(param => param.nomeParametro == 'tipoRetrabalhoErro');
    this.idApontamentoCafe = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idApontamentoCafe');
    this.idApontamentoGinastica = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idApontamentoGinastica');
    this.idApontamentoTeste = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idApontamentoTeste');

    this.categoriaOSImplantacao = this._parametroAtribuicoes.find(param => param.nomeParametro == 'categoriaOSImplantacao');
    this.situacaoOSMotivoNaoAceita = this._parametroAtribuicoes.find(param => param.nomeParametro == 'situacaoOSMotivoNaoAceita');
    this.situacaoOSSolicitarMotivo = this._parametroAtribuicoes.find(param => param.nomeParametro == 'situacaoOSSolicitarMotivo');
    this.categoriaOSSolicitarMotivo = this._parametroAtribuicoes.find(param => param.nomeParametro == 'categoriaOSSolicitarMotivo');
    this.idAgendamentoPlantao = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoPlantao');
    this.idAgendamentoCafe = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoCafe');
    this.idAgendamentoOutro = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoOutro');
    this.idAgendamentoAjudaSuporte = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoAjudaSuporte');
    this.idAgendamentoAtendimento = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoAtendimento');
    this.idAgendamentoControleVisita = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoControleVisita');
    this.idAgendamentoDeslocamentoControleVisita = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoDeslocamentoControleVisita');
    this.codcliControleVisita = this._parametroAtribuicoes.find(param => param.nomeParametro == 'codcliControleVisita');
    this.idAgendamentoCafeProgramado = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoCafeProgramado');
    this.idAgendamentoAtualizacao = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoAtualizacao');
    this.idAgendamentoBanheiro = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoBanheiro');
    this.idAgendamentoReview = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoReview');
    this.idUsuarioRetorno = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idUsuarioRetorno');
    this.idAgendamentoTreinamentoInstrutor = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoTreinamentoInstrutor');
    this.idAgendamentoTreinamentoParticipante = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoTreinamentoParticipante');
    this.idAgendamentoChecklist = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoChecklist');

    this.tempoPesquisa = this._parametroAtribuicoes.find(param => param.nomeParametro == 'tempoPesquisa');
    this.idAgendamentoProspeccao = this._parametroAtribuicoes.find(param => param.nomeParametro == 'idAgendamentoProspeccao');
    this.satisfacaoClienteDias = this._parametroAtribuicoes.find(param => param.nomeParametro == 'satisfacaoClienteDias');
    this.atendimentoTelefonicoDias = this._parametroAtribuicoes.find(param => param.nomeParametro == 'atendimentoTelefonicoDias');
    this.controleVisitaDias = this._parametroAtribuicoes.find(param => param.nomeParametro == 'controleVisitaDias');
    this.statusProspeccaoComercial = this._parametroAtribuicoes.find(param => param.nomeParametro == 'statusProspeccaoComercial');
    this.cidadePadraoSGRotaComercial = this._parametroAtribuicoes.find(param => param.nomeParametro == 'cidadePadraoSGRotaComercial');
  }

  async importarDepartamento() {
    if (!this.cmbDepartamentoImportar || this.cmbDepartamentoImportar == "") {
      return this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Selecione um Departamento a ser importado!")
    }

    if (this.cmbDepartamentoImportar == this.cmbDepartamento.toString()) {
      return this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Não é possível fazer importação do mesmo Departamento!")
    }

    let filtros = new Array();
    filtros.push(new Filtro(FiltroConst.PARAMETRO_DEPARTAMENTO_FK_ID_DEPARTAMENTO, this.cmbDepartamentoImportar));
    filtros.push(new Filtro(FiltroConst.PARAMETRO_DEPARTAMENTO_PADRAO, "S"));

    try {
      let res = await this._parametrosService.listarPorDepartamentoImportar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._parametroDepartamento = Object.assign(new Array(), res.data.body);
        let adicionar = true
        this._parametroDepartamento.forEach(paramDept => {
          this._parametroAtribuicoesRemovido.forEach(param => {
            if (param.nomeParametro == paramDept.nomeParametro) {
              adicionar = false;
            }
          });
          if (adicionar) {
            this.adicionarParametro(paramDept);
          }
          adicionar = true;
        });
      } else {
        this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Departamento " + this.cmbDepartamentoImportar + " não possui parâmetro padrão!")
      }
      this.cmbDepartamentoImportar = "";
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  removerParametro(parametro: any) {
    this._camposParametroDepartamento.splice(this._camposParametroDepartamento.indexOf(parametro), 1)
    this._cmbParametro.push(new Option(`${parametro.labelParametro}`, parametro.name));
    this._cmbParametro = [... this._cmbParametro];
  }

  localizarParametroAdd(nomeParametro: string) {
    let parametro = this._parametroAtribuicoes.find(param => param.nomeParametro == nomeParametro);
    let index = this._cmbParametro.map(param => param.value).indexOf(nomeParametro);
    this._cmbParametro.splice(index, 1)
    this._cmbParametro = [... this._cmbParametro]
    this.cmbParametro = "";
    this.adicionarParametro(parametro)
  }

  private async adicionarParametro(parametro: Parametro) {
    if (!this.cmbDepartamento) {
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Selecione um Departamento!");
      return;
    }
    await this.carregarParametrosDepartamentoDesenvolvimento();
    this.inputDepartamento = new InputDepartamento();
    let parametroValor = new Parametro;
    //desenvolvimento
    switch (parametro.nomeParametro) {
      case this.idApontamentoCorrecaoErro.nomeParametro:
        this.inputDepartamento.id = "cmbApontamentoCorrecaoErro";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_APONTAMENTO_CORRECAO_ERRO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_CORRECAO_ERRO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idApontamentoDesenvolvimento.nomeParametro:
        this.inputDepartamento.id = "cmbApontamentoDesenvolvimento";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_APONTAMENTO_DESENVOLVIMENTO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_DESENVOLVIMENTO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idApontamentoCleanCode.nomeParametro:
        this.inputDepartamento.id = "cmbApontamentoCleanCode";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_APONTAMENTO_CLEAN_CODE;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_CLEAN_CODE);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idApontamentoAuditoriaDD.nomeParametro:
        this.inputDepartamento.id = "cmbApontamentoAuditoriaDD";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_APONTAMENTO_AUDITORIA_DD;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_AUDITORIA_DD);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.tipoRetrabalhoErro.nomeParametro:
        this.inputDepartamento.id = "cmbTipoRetrabalhoErro";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_TIPO_RETRABALHO_ERRO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._tipoRetrabalhoErroProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TIPO_RETRABALHO_ERRO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idApontamentoCafe.nomeParametro:
        this.inputDepartamento.id = "cmbApontamentoCafe";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_APONTAMENTO_CAFE;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_CAFE);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idApontamentoGinastica.nomeParametro:
        this.inputDepartamento.id = "cmbApontamentoGinastica";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_APONTAMENTO_GINASTICA;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_GINASTICA);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idApontamentoTeste.nomeParametro:
        this.inputDepartamento.id = "cmbApontamentoTeste";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_APONTAMENTO_TESTE;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_TESTE);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.categoriaOSImplantacao.nomeParametro:
        this.inputDepartamento.id = "cmbCategoriaOSImplantacao";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_CATEGORIA_OS_IMPLANTACAO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._cmbCategoriaOSTreinamentoAutomatico;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CATEGORIA_OS_IMPLANTACAO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.situacaoOSMotivoNaoAceita.nomeParametro:
        this.inputDepartamento.id = "cmbSituacaoOSMotivoNaoAceita";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITA_MOTIVO_NAO_ACEITA;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._cmbSituacaoPassarOSSG;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITA_MOTIVO_NAO_ACEITA);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.situacaoOSSolicitarMotivo.nomeParametro:
        this.inputDepartamento.id = "cmbSituacaoOSSolicitarMotivo";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITAR_MOTIVO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITAR_MOTIVO);
        let valoresSelecionadosSituacao = parametroValor ? parametroValor.valorParametro.split(',') : new Array();
        this.inputDepartamento.dataProvider = this._situacoes;

        if (parametroValor) {
          this.inputDepartamento.dataProvider.forEach(s => {
            valoresSelecionadosSituacao.forEach(v => {
              s['texto'] = s.descricao;
              if (s.codsit == v) {
                s['selected'] = true;
              }
            })
          });
        } else {
          this.inputDepartamento.dataProvider.forEach(s => {
            s['texto'] = s.descricao;
          });
        }

        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITAR_MOTIVO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this.inputDepartamento.selectCheckBox = true;
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.categoriaOSSolicitarMotivo.nomeParametro:
        this.inputDepartamento.id = "cmbCategoriaOSSolicitarMotivo";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_CATEGORIA_OS_SOLICITAR_MOTIVO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CATEGORIA_OS_SOLICITAR_MOTIVO);
        let valoresSelecionadosCategoria = parametroValor ? parametroValor.valorParametro.split(',') : new Array();
        this.inputDepartamento.dataProvider = this._categorias;

        if (parametroValor) {
          this.inputDepartamento.dataProvider.forEach(s => {
            valoresSelecionadosCategoria.forEach(v => {
              s['texto'] = s.descricao;
              if (s.codigo == v) {
                s['selected'] = true;
              }
            })
          });
        } else {
          this.inputDepartamento.dataProvider.forEach(s => {
            s['texto'] = s.descricao;
          });
        }

        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CATEGORIA_OS_SOLICITAR_MOTIVO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this.inputDepartamento.selectCheckBox = true;
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoPlantao.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoPlantao";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_PLANTAO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_PLANTAO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoCafe.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoCafe";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_CAFE;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CAFE);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoOutro.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoOutro";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_OUTRO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_OUTRO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoAjudaSuporte.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoAjudaSuporte";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_AJUDA_SUPORTE;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_AJUDA_SUPORTE);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoAtendimento.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoAtendimento";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_ATENDIMENTO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_ATENDIMENTO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoControleVisita.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoControleVisita";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_CONTROLE_VISITA;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CONTROLE_VISITA);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoDeslocamentoControleVisita.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoDeslocamentoControleVisita";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_DESLOCAMENTO_CONTROLE_VISITA;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_DESLOCAMENTO_CONTROLE_VISITA);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.codcliControleVisita.nomeParametro:
        this.inputDepartamento.id = "cmbClienteControleVisita";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_CODCLI_CONTROLE_VISITA;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._clienteControleVisitaProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CODCLI_CONTROLE_VISITA);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoCafeProgramado.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoCafeProgramado";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_CAFE_PROGRAMADO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CAFE_PROGRAMADO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoAtualizacao.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoAtualizacao";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_ATUALIZACAO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_ATUALIZACAO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoBanheiro.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoBanheiro";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_BANHEIRO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_BANHEIRO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoReview.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoReview";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_REVIEW;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_REVIEW);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idUsuarioRetorno.nomeParametro:
        this.inputDepartamento.id = "cmbTecnicos";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_USUARIO_RETORNO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._cmbTecnicoOSTreinamentoAutomatico;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_USUARIO_RETORNO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoTreinamentoInstrutor.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoTreinamentoInstrutor";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_TREINAMENTO_INSTRUTOR;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_TREINAMENTO_INSTRUTOR);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoTreinamentoParticipante.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoTreinamentoParticipante";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_TREINAMENTO_PARTICIPANTE;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_TREINAMENTO_PARTICIPANTE);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoChecklist.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoChecklist";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_CHECKLIST;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CHECKLIST);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.tempoPesquisa.nomeParametro:
        this.inputDepartamento.id = "nsTempoPesquisa";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_TEMPO_PESQUISA;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = [];
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_PESQUISA);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.idAgendamentoProspeccao.nomeParametro:
        this.inputDepartamento.id = "cmbAgendamentoProspeccao";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_AGENDAMENTO_PROSPECCAO;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._atividadeApontamentoAgendamentoProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_PROSPECCAO);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.satisfacaoClienteDias.nomeParametro:
        this.inputDepartamento.id = "nsSatisfacaoClienteDias";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_SATISFACAO_CLIENTE_DIAS;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = [];
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SATISFACAO_CLIENTE_DIAS);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.atendimentoTelefonicoDias.nomeParametro:
        this.inputDepartamento.id = "nsAtendimentoTelefonicoDias";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_ATENDIMENTO_TELEFONICO_DIAS;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = [];
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_ATENDIMENTO_TELEFONICO_DIAS);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.controleVisitaDias.nomeParametro:
        this.inputDepartamento.id = "nsControleVisitaDias";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_CONTROLE_VISITA_DIAS;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = [];
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CONTROLE_VISITA_DIAS);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.statusProspeccaoComercial.nomeParametro:
        this.inputDepartamento.id = "cmbStatusProspeccaoComercial";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_STATUS_PROSPECCAO_COMERCIAL;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._statusProspeccaoComercialProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_STATUS_PROSPECCAO_COMERCIAL);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
      case this.cidadePadraoSGRotaComercial.nomeParametro:
        this.inputDepartamento.id = "cmbCidadePadraoSGRotaComercial";
        this.inputDepartamento.name = ParametroConst.PARAMETRO_CIDADE_PADRAO_SGROTA_COMERCIAL;
        this.inputDepartamento.labelParametro = parametro.labelParametro;
        this.inputDepartamento.dataProvider = this._cidadePadraoSGRotaComercialProvider;
        this.inputDepartamento.padrao = parametro.padrao;
        parametroValor = this._parametroDepartamento.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CIDADE_PADRAO_SGROTA_COMERCIAL);
        this.inputDepartamento.valor = parametroValor ? parametroValor.valorParametro : "";
        this._camposParametroDepartamento.push(this.inputDepartamento)
        break;
    }

  }

  cmbProdutoOSTreinamentoAutomatico_change() {
    if (this.formularioTreinamento.controls['cmbProdutoOSTreinamentoAutomatico'].value) {
      this.listaModulos();
    }
  }

  private async listaModulos() {
    if (this.formularioTreinamento.controls['cmbProdutoOSTreinamentoAutomatico'].value) {
      let filtros = new Array();
      filtros.push(new Filtro(FiltroConst.PRODUTO_MODULO_CODIGO_PRODUTO, this.formularioTreinamento.controls['cmbProdutoOSTreinamentoAutomatico'].value))

      try {
        let res = await this._modatpService.listar(filtros)
        if (AmfUtil.validarResponse(res)) {
          this._cmbModuloOSTreinamentoAutomatico = res.data.body.map((option: any) => new Option(`${option.descricao}`, option.codigo));
        }
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    }
  }

  private async listaProduto() {
    try {
      let res = await this._listarSGPSService.listar_produtos()
      if (AmfUtil.validarResponse(res)) {
        this._cmbProdutoOSTreinamentoAutomatico = res.data.body["DADOS"].map((option: any) => new Option(`${option.descricao}`, option.codigo));
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarParametroAtribuicoes() {
    await this.loadParam();

    try {
      let res = await this._parametrosService.listarParametroAtribuicoes()
      if (AmfUtil.validarResponse(res)) {
        this._parametroAtribuicoes = res.data.body;
        this._cmbParametro = this._parametroAtribuicoes.map((option: any) => new Option(`${option.labelParametro}`, option.nomeParametro));
      }
      await this.cmbDepartamento_Change();

    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarCidadesSGRota() {
    try {
      let res = await this._cidadePadraoSGRotaService.listar();
      if (AmfUtil.validarResponse(res)) {
        this._cidadePadraoSGRotaComercial = res.data.body;
        this._cidadePadraoSGRotaComercialProvider = this._cidadePadraoSGRotaComercial.map((option: any) => new Option(`${option.cidade.nome} - ${option.estado.nome}`, option.id));
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarStatusProspeccaoComercial() {
    try {
      let res = await this._statusProspeccaoService.listar(new Array());
      if (AmfUtil.validarResponse(res)) {
        this._statusProspeccaoComercial = res.data.body;
        this._statusProspeccaoComercialProvider = this._statusProspeccaoComercial.map((option: any) => new Option(`${option.nome}`, option.id));
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listaSituacao() {
    try {
      let res = await this._listarSGPSService.listar_situacoes()
      if (AmfUtil.validarResponse(res)) {
        this._situacoes = res.data.body["DADOS"];
        this._cmbSituacaoPassarOSSG = res.data.body["DADOS"].map((option: any) => new Option(`${option.descricao}`, option.codsit));
        this._cmbSituacaoOSTreinamentoAutomatico = res.data.body["DADOS"].map((option: any) => new Option(`${option.descricao}`, option.codsit));

      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarCategoria() {
    try {
      let res = await this._categoriaService.listar(new Array())
      if (AmfUtil.validarResponse(res)) {
        this._categorias = res.data.body;
        this._categoriaSelectCheckValor = this._categorias.map(opcao => ({ codigo: opcao.codigo, texto: opcao.descricao, selected: false }));
        this._cmbCategoriaOSTreinamentoAutomatico = this._categorias.map((option: any) => new Option(`${option.descricao}`, option.codigo))
        let parametroSelecionado = this._parametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CATEGORIA_OS_DESTACAR_NOTIFICACOES)!.valorParametro.split(',')
        this._categoriaSelectCheckValor.forEach(categoria => {
          parametroSelecionado.forEach(parametro => {
            if (categoria.codigo == parametro) {
              categoria.selected = true;
            }
          })
        });
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listaTecnico() {
    let filtros = new Array();
    filtros.push(new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, "null"));

    try {
      let res = await this._tabvenService.listarAtivo(filtros)
      if (AmfUtil.validarResponse(res)) {
        this._tecnicos = res.data.body;
        this._cmbTecnicoOSTreinamentoAutomatico = this._tecnicos.map((option: any) => new Option(`${option.nome}`, option.codigo))
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }

  }

  private async listarTipoRetrabalho() {
    try {
      let res = await this._tracService.listarReworkType()
      if (AmfUtil.validarResponse(res)) {
        this._tipoRetrabalhoErro = res.data.body;
        this._tipoRetrabalhoErroProvider = this._tipoRetrabalhoErro.map((option: any) => new Option(`${option.descricao}`, option.id))
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarDepartamento() {
    try {
      let res = await this._departamentoService.listar(new Array())
      if (AmfUtil.validarResponse(res)) {
        this._departamento = res.data.body.map((option: any) => new Option(`${option.nome}`, option.id));
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarClientes() {
    let filtros = new Array();
    filtros.push(new Filtro(FiltroConst.CLIENTE_PESQUISA_SITUACAO_DIFERENTE, '2'));

    try {
      let res = await this._clienteService.listarCadcli(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._clienteControleVisita = res.data.body;
        this._clienteControleVisitaProvider = this._clienteControleVisita.map((option: any) => new Option(`${option.endcli10}`, option.codcli10))
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarAtividadeApontamentoAgendamento() {
    let filtros = new Array();
    filtros.push(new Filtro(FiltroConst.ATIVIDADE_GERAL_ATIVO, "null"));
    try {
      let res = await this._atividadeGeralService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._atividadeApontamentoAgendamento = res.data.body;
        this._atividadeApontamentoAgendamentoProvider = this._atividadeApontamentoAgendamento.map((option: any) => new Option(`${option.nome}`, option.id))
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async transformarEmArrayEmail() {
    let conteudo = this.formularioEmpresaParceira.controls['txtParceiroEmailAcompanhamentoOS'].value;
    return this.validarEmails(conteudo.split(","))
  }

  async validarEmails(array: any) {
    for (var i: number = 0; i < array.length; i++) {
      var emailExpression: RegExp = /^[\w.-]+@\w[\w.-]+\.[\w.-]*[a-z][a-z]$/i;
      if (!emailExpression.test(array[i])) {
        await this._notificationService.warning(NotificationConst.TITLE_WARNING, "O seguinte e-mail está inválido: " + array[i]);
        this.formularioEmpresaParceira.controls['txtParceiroEmailAcompanhamentoOS'].markAsTouched();
        this.formularioEmpresaParceira.controls['txtParceiroEmailAcompanhamentoOS'].setErrors({ 'customError': true })
        return false;
      }
    }
    return true;
  }

  validaFormularioEmpresaParceira() {
    if (this.formularioEmpresaParceira.controls['cmbSituacaoPassarOSSG'].value) {
      if (!this.formularioEmpresaParceira.controls['txtParceiroClienteOS'].value ||
        !this.formularioEmpresaParceira.controls['txtParceiroEmailAcompanhamentoOS'].value ||
        !this.formularioEmpresaParceira.controls['txtParceiroProdutoOS'].value ||
        !this.formularioEmpresaParceira.controls['txtParceiroModuloOS'].value ||
        !this.formularioEmpresaParceira.controls['txtParceiroCodSituacaoFinalizarOS'].value ||
        !this.formularioEmpresaParceira.controls['txtParceiroSituacaoOS'].value) {
        this.formularioEmpresaParceira.setErrors({ 'customError': true });
        return false
      }
    }
    return true;
  }

  localizarIndexParametro(parametroConst: string): number {
    let parametro = this._parametros.find((parametro) => parametro.nomeParametro == parametroConst) || null;
    let index = 0
    if (parametro) {
      let index: number = this._parametros.indexOf(parametro);
      return index;
    }
    return index;
  }

  private async loadParam() {
    try {
      let res = await this._parametrosService.listar([]);
      if (AmfUtil.validarResponse(res)) {
        this._todosParametros = this.removerDuplicados(res.data.body);
      }

    } catch (error: any) {
      console.error('LoginComponent.loadParam', error);
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, error.message);
    }
  }

  async salvar() {
    if (this.formularioEmpresaParceira.controls['txtParceiroEmailAcompanhamentoOS'].value) {
      if (!this.transformarEmArrayEmail()) {
        return;
      }
    }

    if (!this.cmbDepartamento) {
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Selecione um Departamento na aba Atribuições!");
      return;
    }

    if (this.formularioEmpresaParceira.controls['cmbSituacaoPassarOSSG'].value) {
      let situacao = this._situacoes.find(situacao => situacao.codsit == this.formularioEmpresaParceira.controls['cmbSituacaoPassarOSSG'].value)
      if (situacao.integtrac == "S") {
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Situação inválida para passar OS para SG. Situação não deve integrar com o Trac!");
        return;
      } else if (situacao.outro_proc != "S") {
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Situação inválida para passar OS para SG. Situação não deve ser final!");
        return;
      }

      this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_SITUACAO_PASSAR_OS_SG)!)].valorParametro = this.formularioEmpresaParceira.controls['cmbSituacaoPassarOSSG'].value;

    } else {
      this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_SITUACAO_PASSAR_OS_SG)!)].valorParametro = this.formularioEmpresaParceira.controls['cmbSituacaoPassarOSSG'].value;
    }

    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_MAXIMO_ATENDIMENTO_TELEFONE)!)].valorParametro = this.formularioMonitor.controls['nsTempoAtendimentoTel'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_MAXIMO_ATENDIMENTO_CHAT)!)].valorParametro = this.formularioMonitor.controls['nsTempoAtendimentoChat'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_MAXIMO_ATENDIMENTO_SUPORTE_REMOTO)!)].valorParametro = this.formularioMonitor.controls['nsTempoAtendimentoSupRemoto'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_MAXIMO_ATENDIMENTO_RETORNO)!)].valorParametro = this.formularioMonitor.controls['nsTempoATendimentoRetorno'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_INTERVALO_ATUALIZACAO_MONITOR_OPERACAO)!)].valorParametro = this.formularioMonitor.controls['nsIntervaloAtualizaMonitor'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_INTERVALO_ATUALIZACAO_MONITOR_OPERACAO_TV)!)].valorParametro = this.formularioMonitor.controls['nsIntervaloAtualizaMonitorTV'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_INTERVALO_GRAVACAO_AUTOMATICA_ORDEM_SERVICO)!)].valorParametro = this.formularioMonitor.controls['nsIntervaloGravaOrdemServico'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_ESTACAO_USUARIO_MONITOR_TV)!)].valorParametro = this.formularioMonitor.controls['nsEstacaoTV'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_MAXIMO_AGENDAMENTO_CAFE)!)].valorParametro = this.formularioMonitor.controls['nsTempoMaximoAgendamentoCafe'].value;

    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_ALERTA_AGENDAMENTO)!)].valorParametro = this.formularioGeral.controls['nsTempoAlertaAgendamento'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_INTERVALO_ATUALIZACAO_NOTIFICACAO)!)].valorParametro = this.formularioGeral.controls['nsIntervaloAtualizacaoNotificacoes'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_ATUALIZACAO_LISTAGEM_TELEFONE)!)].valorParametro = this.formularioGeral.controls['nsTempoAtualizacaoListagemTelefone'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_INTERVALO_ATUALIZAR_SENHA)!)].valorParametro = this.formularioGeral.controls['nsTempoIntervaloAtualizarSenha'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_DESENVOLVIMENTO)!)].valorParametro = this.formularioGeral.controls['cmbDepartamentoDesenvolvimento'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_SUPORTE)!)].valorParametro = this.formularioGeral.controls['cmbDepartamentoSuporte'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_COMERCIAL)!)].valorParametro = this.formularioGeral.controls['cmbDepartamentoComercial'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_SUPORTE_ANALISE)!)].valorParametro = this.formularioGeral.controls['cmbDepartamentoSuporteAnalise'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_QUALIDADE_INOVACAO)!)].valorParametro = this.formularioGeral.controls['cmbDepartamentoQualidadeInovacao'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SITUACAO_OS_SUBIR_VERSAO)!)].valorParametro = this.formularioGeral.controls['cmbSituacaoOSSubirVersao'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CATEGORIA_OS_DESTACAR_NOTIFICACOES)!)].valorParametro = this.getStringItensCategoriaSelecionados(this._categoriaSelectCheckValor, ",");

    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_CLIENTE_OS)!)].valorParametro = this.formularioEmpresaParceira.controls['txtParceiroClienteOS'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_EMAIL_ACOMPANHAMENTO_OS)!)].valorParametro = this.formularioEmpresaParceira.controls['txtParceiroEmailAcompanhamentoOS'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_PRODUTO_OS)!)].valorParametro = this.formularioEmpresaParceira.controls['txtParceiroProdutoOS'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_MODULO_OS)!)].valorParametro = this.formularioEmpresaParceira.controls['txtParceiroModuloOS'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_TECNICO_OS)!)].valorParametro = this.formularioEmpresaParceira.controls['txtParceiroTecnicoOS'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_SITUACAO_OS)!)].valorParametro = this.formularioEmpresaParceira.controls['txtParceiroSituacaoOS'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_PARCEIRO_CODIGO_SITUACAO_FINALIZAR_OS_SG)!)].valorParametro = this.formularioEmpresaParceira.controls['txtParceiroCodSituacaoFinalizarOS'].value;

    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AUTOMATICO_PRODUTO_OS_TREINAMENTO)!)].valorParametro = this.formularioTreinamento.controls['cmbProdutoOSTreinamentoAutomatico'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AUTOMATICO_MODULO_OS_TREINAMENTO)!)].valorParametro = this.formularioTreinamento.controls['cmbModuloOSTreinamentoAutomatico'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AUTOMATICO_CATEGORIA_OS_TREINAMENTO)!)].valorParametro = this.formularioTreinamento.controls['cmbCategoriaOSTreinamentoAutomatico'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AUTOMATICO_TECNICO_OS_TREINAMENTO)!)].valorParametro = this.formularioTreinamento.controls['cmbTecnicoOSTreinamentoAutomatico'].value;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AUTOMATICO_SITUACAO_OS_TREINAMENTO)!)].valorParametro = this.formularioTreinamento.controls['cmbSituacaoOSTreinamentoAutomatico'].value;

    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_CORRECAO_ERRO)!)].idDepartamento = this.cmbDepartamento;
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AUTOMATICO_MODULO_OS_TREINAMENTO)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_DESENVOLVIMENTO)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_DESENVOLVIMENTO)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_CLEAN_CODE)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_CLEAN_CODE)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_AUDITORIA_DD)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_AUDITORIA_DD)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TIPO_RETRABALHO_ERRO)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TIPO_RETRABALHO_ERRO)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_CAFE)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_CAFE)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_GINASTICA)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_GINASTICA)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_TESTE)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_TESTE)!)].mostrar = 'N';

    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_PLANTAO)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_PLANTAO)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_SUPORTE_ANALISE)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_DEPARTAMENTO_SUPORTE_ANALISE)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CAFE)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CAFE)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_OUTRO)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_OUTRO)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_AJUDA_SUPORTE)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_AJUDA_SUPORTE)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_ATENDIMENTO)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_ATENDIMENTO)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CONTROLE_VISITA)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CONTROLE_VISITA)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_DESLOCAMENTO_CONTROLE_VISITA)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_DESLOCAMENTO_CONTROLE_VISITA)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CODCLI_CONTROLE_VISITA)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CODCLI_CONTROLE_VISITA)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CAFE_PROGRAMADO)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CAFE_PROGRAMADO)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_ATUALIZACAO)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_ATUALIZACAO)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_BANHEIRO)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_BANHEIRO)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_REVIEW)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_REVIEW)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_USUARIO_RETORNO)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_USUARIO_RETORNO)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_TREINAMENTO_INSTRUTOR)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_TREINAMENTO_INSTRUTOR)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_TREINAMENTO_PARTICIPANTE)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_TREINAMENTO_PARTICIPANTE)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CHECKLIST)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CHECKLIST)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_PESQUISA)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_PESQUISA)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SATISFACAO_CLIENTE_DIAS)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SATISFACAO_CLIENTE_DIAS)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_STATUS_PROSPECCAO_COMERCIAL)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_STATUS_PROSPECCAO_COMERCIAL)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CIDADE_PADRAO_SGROTA_COMERCIAL)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CIDADE_PADRAO_SGROTA_COMERCIAL)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CATEGORIA_OS_IMPLANTACAO)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CATEGORIA_OS_IMPLANTACAO)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITA_MOTIVO_NAO_ACEITA)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITA_MOTIVO_NAO_ACEITA)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CATEGORIA_OS_SOLICITAR_MOTIVO)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CATEGORIA_OS_SOLICITAR_MOTIVO)!)].mostrar = 'N';
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITAR_MOTIVO)!)].idDepartamento = this.cmbDepartamento
    this._todosParametros[this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITAR_MOTIVO)!)].mostrar = 'N';

    this._camposParametroDepartamento.forEach(parametro => {
      let indexParametro = -1;

      if (parametro.name == ParametroConst.PARAMETRO_APONTAMENTO_CORRECAO_ERRO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_CORRECAO_ERRO)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_APONTAMENTO_DESENVOLVIMENTO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_DESENVOLVIMENTO)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_APONTAMENTO_CLEAN_CODE) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_CLEAN_CODE)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_APONTAMENTO_AUDITORIA_DD) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_AUDITORIA_DD)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_TIPO_RETRABALHO_ERRO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TIPO_RETRABALHO_ERRO)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'N';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'N';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_APONTAMENTO_CAFE) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_CAFE)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_APONTAMENTO_GINASTICA) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_GINASTICA)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_APONTAMENTO_TESTE) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_APONTAMENTO_TESTE)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
        //SUPORTE
      } else if (parametro.name == ParametroConst.PARAMETRO_CATEGORIA_OS_IMPLANTACAO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CATEGORIA_OS_IMPLANTACAO)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'N';
        } else {
          this._notificationService.warning(NotificationConst.TITLE_WARNING, "Por favor, defina a Categoria de O.S. de Implantação.");
          return;
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITA_MOTIVO_NAO_ACEITA) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITA_MOTIVO_NAO_ACEITA)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'N';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_CATEGORIA_OS_SOLICITAR_MOTIVO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CATEGORIA_OS_SOLICITAR_MOTIVO)!);
        if (parametro.dataProvider.find((valor: any) => valor.selected)) {
          this._todosParametros[indexParametro].valorParametro = this.getStringItensCategoriaSelecionados(parametro.dataProvider, ',');
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'N';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITAR_MOTIVO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITAR_MOTIVO)!);
        if (parametro.dataProvider.find((valor: any) => valor.selected)) {
          this._todosParametros[indexParametro].valorParametro = this.getStringItensSituacaoSelecionados(parametro.dataProvider, ',');
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'N';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_PLANTAO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_PLANTAO)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_CAFE) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CAFE)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_OUTRO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_OUTRO)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_AJUDA_SUPORTE) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_AJUDA_SUPORTE)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_ATENDIMENTO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_ATENDIMENTO)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_CONTROLE_VISITA) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CONTROLE_VISITA)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_DESLOCAMENTO_CONTROLE_VISITA) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_DESLOCAMENTO_CONTROLE_VISITA)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_CODCLI_CONTROLE_VISITA) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CODCLI_CONTROLE_VISITA)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'N';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'N';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_CAFE_PROGRAMADO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CAFE_PROGRAMADO)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_ATUALIZACAO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_ATUALIZACAO)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_BANHEIRO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_BANHEIRO)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_REVIEW) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_REVIEW)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_USUARIO_RETORNO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_USUARIO_RETORNO)!);
        this._todosParametros[indexParametro].valorParametro = parametro.valor;
        this._todosParametros[indexParametro].padrao = parametro.padrao;
        this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
        this._todosParametros[indexParametro].mostrar = 'S';
        this._todosParametros[indexParametro].atividade = 'N';
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_TREINAMENTO_INSTRUTOR) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_USUARIO_RETORNO)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_TREINAMENTO_PARTICIPANTE) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_TREINAMENTO_PARTICIPANTE)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_CHECKLIST) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CHECKLIST)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
        //COMERCIAL
      } else if (parametro.name == ParametroConst.PARAMETRO_TEMPO_PESQUISA) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_PESQUISA)!);
        this._todosParametros[indexParametro].valorParametro = parametro.valor;
        this._todosParametros[indexParametro].padrao = parametro.padrao;
        this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
        this._todosParametros[indexParametro].mostrar = 'S';
        this._todosParametros[indexParametro].atividade = 'N';
      } else if (parametro.name == ParametroConst.PARAMETRO_AGENDAMENTO_PROSPECCAO) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_TEMPO_PESQUISA)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'S';
        }
      } else if (parametro.name == ParametroConst.PARAMETRO_SATISFACAO_CLIENTE_DIAS) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_SATISFACAO_CLIENTE_DIAS)!);
        this._todosParametros[indexParametro].valorParametro = parametro.valor;
        this._todosParametros[indexParametro].padrao = parametro.padrao;
        this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
        this._todosParametros[indexParametro].mostrar = 'S';
        this._todosParametros[indexParametro].atividade = 'N';
      } else if (parametro.name == ParametroConst.PARAMETRO_ATENDIMENTO_TELEFONICO_DIAS) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_ATENDIMENTO_TELEFONICO_DIAS)!);
        this._todosParametros[indexParametro].valorParametro = parametro.valor;
        this._todosParametros[indexParametro].padrao = parametro.padrao;
        this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
        this._todosParametros[indexParametro].mostrar = 'S';
        this._todosParametros[indexParametro].atividade = 'N';
      } else if (parametro.name == ParametroConst.PARAMETRO_CONTROLE_VISITA_DIAS) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CONTROLE_VISITA_DIAS)!);
        this._todosParametros[indexParametro].valorParametro = parametro.valor;
        this._todosParametros[indexParametro].padrao = parametro.padrao;
        this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
        this._todosParametros[indexParametro].mostrar = 'S';
        this._todosParametros[indexParametro].atividade = 'N';
      } else if (parametro.name == ParametroConst.PARAMETRO_STATUS_PROSPECCAO_COMERCIAL) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_STATUS_PROSPECCAO_COMERCIAL)!);
        this._todosParametros[indexParametro].valorParametro = parametro.valor;
        this._todosParametros[indexParametro].padrao = parametro.padrao;
        this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
        this._todosParametros[indexParametro].mostrar = 'S';
        this._todosParametros[indexParametro].atividade = 'N';
      } else if (parametro.name == ParametroConst.PARAMETRO_CIDADE_PADRAO_SGROTA_COMERCIAL) {
        indexParametro = this._todosParametros.indexOf(this._todosParametros.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CIDADE_PADRAO_SGROTA_COMERCIAL)!);
        if (parametro.valor) {
          this._todosParametros[indexParametro].valorParametro = parametro.valor;
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'N';
        } else {
          this._todosParametros[indexParametro].valorParametro = '';
          this._todosParametros[indexParametro].padrao = parametro.padrao;
          this._todosParametros[indexParametro].idDepartamento = this.cmbDepartamento;
          this._todosParametros[indexParametro].mostrar = 'S';
          this._todosParametros[indexParametro].atividade = 'N';
        }
      }
    });

    try {
      let res = await this._parametrosService.salvar(this._todosParametros);
      if (AmfUtil.validarResponse(res)) {
        this._paremetroStorageService.set(res.data.body);
        this.onClose();
      }
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message)
    }
  }

  removerDuplicados(array: Parametro[]) {
    const uniqueObjects: Record<string, any> = {};
    return array.reduce((result: any, obj) => {
      const key = obj.nomeParametro;

      if (!uniqueObjects[key]) {
        uniqueObjects[key] = true;
        result.push(obj);
      }
      return result;
    }, []);
  }

  alterarValorParametro(parametro: Parametro, valor: any) {
    this._camposParametroDepartamento[this._camposParametroDepartamento.indexOf(parametro)].valor = valor;
  }

  getStringItensCategoriaSelecionados(array: any[], separador: string): string {
    let itensSelecionados: string = "";
    array.forEach(item => {
      if (item.selected) {
        itensSelecionados += item.codigo + separador;
      }
    });

    if (itensSelecionados.length > 0) {
      itensSelecionados = itensSelecionados.substring(0, itensSelecionados.length - 1);
    }
    return itensSelecionados;
  }

  getStringItensSituacaoSelecionados(array: any[], separador: string): string {
    let itensSelecionados: string = "";
    array.forEach(item => {
      if (item.selected) {
        itensSelecionados += item.codsit + separador;
      }
    });

    if (itensSelecionados.length > 0) {
      itensSelecionados = itensSelecionados.substring(0, itensSelecionados.length - 1);
    }
    return itensSelecionados;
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

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }
}
