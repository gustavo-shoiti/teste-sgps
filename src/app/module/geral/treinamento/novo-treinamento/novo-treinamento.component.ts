import { ChangeDetectorRef, Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { Treinamento } from 'src/app/model/web/treinamento';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { StringUtil } from '../../../../util/string-util';
import { Cliente } from 'src/app/model/sgps/cliente';
import { InstituicaoTreinamentoService } from 'src/app/service/web/instituicao-treinamento.service';
import { Option } from 'src/app/model/shared/option';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { FormControl, FormGroup, Validators, FormBuilder } from '@angular/forms';
import { InstituicaoTreinamento } from 'src/app/model/web/instituicao-treinamento';
import { NgSelectComponent } from '@ng-select/ng-select';
import { Filtro } from 'src/app/model/filtro/filtro';
import { SalaService } from 'src/app/service/web/sala.service';
import { Sala } from 'src/app/model/web/sala';
import { HomeComponent } from 'src/app/component/home/home.component';
import { TreinamentoService } from 'src/app/service/web/treinamento.service';
import { TreinamentoAvaliacaoService } from 'src/app/service/web/treinamento-avaliacao.service';
import { PessoaService } from 'src/app/service/web/pessoa.service';
import { Pessoa } from 'src/app/model/web/pessoa';
import { NotificationConst } from 'src/app/const/notification-const';
import { ModalListagemClientePesquisaComponent } from 'src/app/component/modal-listagem-cliente-pesquisa/modal-listagem-cliente-pesquisa.component';
import { FiltroConst } from 'src/app/const/filtro-const';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { Usuario } from 'src/app/model/web/usuario';
import { AlertConst } from 'src/app/const/alert-const';
import { ModuloService } from 'src/app/service/sgps/modulo.service';
import { Modatp } from 'src/app/model/sgps/modatp';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { DateField } from 'src/app/util/date-field-util';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { ListagemOrdemServicoComponent } from 'src/app/module/ordem-servico/listagem-ordem-servico/listagem-ordem-servico.component';
import { AlertService } from 'src/app/service/shared/alert.service';
import { OSManagerService } from 'src/app/service/sgps/osmanager.service';
import { Subscription } from 'rxjs';
import { ModalStatusAgendamentosComponent } from '../modal-status-agendamentos/modal-status-agendamentos.component';
import { TreinamentoAvaliacao } from 'src/app/model/web/treinamentoAvaliacao';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { TreinamentoInstrutorRespostas } from 'src/app/model/web/treinamentoInstrutorRespostas';
import { AgendamentoTecnicoMultiploService } from 'src/app/service/web/agendamento-tecnico-multiplo.service';
import { AgendamentoGeral } from 'src/app/model/web/agendamento-geral';
import { TreinamentoData } from 'src/app/model/web/treinamento-data';
import { AtividadeGeral } from 'src/app/model/web/atividade-geral';
import { Tabven } from 'src/app/model/web/tabven';

@Component({
  selector: 'app-novo-treinamento',
  templateUrl: './novo-treinamento.component.html',
  styleUrls: ['./novo-treinamento.component.scss'],
})
export class NovoTreinamentoComponent {
  @ViewChild('cmbTecnico') cmbTecnico!: NgSelectComponent;
  @ViewChild('modalListagemClientePesquisa') modalListagemClientePesquisa!: ModalListagemClientePesquisaComponent;
  @ViewChild('modalStatusAgendamentos') modalStatusAgendamentos!: ModalStatusAgendamentosComponent;
  @ViewChild('listagemOrdemServico') listagemOrdemServico!: ListagemOrdemServicoComponent;
  @ViewChild('HTMLInstituicao ', { static: false }) HTMLInstituicao!: NgSelectComponent;
  @ViewChild('txtOSHTML ', { static: false }) txtOSHTML!: ElementRef;

  @ViewChild('cmbLocal ', { static: false }) cmbLocal!: NgSelectComponent;
  @ViewChild('HTMLCliente1 ', { static: false }) HTMLCliente1!: ElementRef;
  @ViewChild('txtCliente2 ', { static: false }) txtCliente2!: ElementRef;
  @ViewChild('cmbInstrutor ', { static: false })
  cmbInstrutor!: NgSelectComponent;
  txtDescricaoServicos!: ElementRef;

  titulo: string = "Novo Treinamento";
  formulario!: FormGroup;
  formularioAbas!: FormGroup;
  formularioParticipante!: FormGroup;
  formularioInstrutor!: FormGroup;

  dataAtual = new Date;
  horaAtual: string = ""
  abaSelecionada: string = '';
  codigoPesquisa: number = 0;
  visible = false;
  treinamentoTabs = 'modulo';
  cardName: string = 'novo-treinamento';

  ckPlanejado: string = 'R';
  txtClientePendencia: string = '';
  eCopia: Boolean = false;
  nomeFantasia: string = '';
  usuarioEParticipante: Boolean = false;
  usuarioEInstrutor: Boolean = false;
  treinamento: Treinamento = new Treinamento();
  treinamentoAvaliacao: TreinamentoAvaliacao = new TreinamentoAvaliacao();
  treinamentoInstrutorRespostas: TreinamentoInstrutorRespostas = new TreinamentoInstrutorRespostas();
  agendamentoGeral: AgendamentoGeral = new AgendamentoGeral();
  private osIdSubscription!: Subscription;
  // telaAnterior: TelaListagemTreinamento;

  cmbInstituicoes = new Array();
  cmbLocaisTreinamento = new Array();
  _cmbInstrutor = new Array();
  _cmbInstrutorAll = new Array();
  _cmbParticipante = new Array();
  _cmbModulo = new Array();
  _gdParticipante = new Array();
  _gdInstrutor = new Array();
  _gdDatas = new Array();
  _gdModulo = new Array();
  _gdDataInicial = new Array();
  _gdTreinamento = new Array();
  _gdDados = new Array();


  idPerguntaInstrutor1: number = 0;
  idPerguntaInstrutor2: number = 0;
  idPerguntaInstrutor3: number = 0;
  instrutorPergunta1: string = '';
  instrutorPergunta2: string = '';
  instrutorPergunta3: string = '';

  participantesConcluido = new Array();
  cliente!: Cliente;
  private _usuario = new Usuario;

  oldIndexCmbInstituicao!: number;
  idLocal!: number;

  clienteLiberado: Boolean = false;
  ultimoInstrutor: string = '';
  ultimoParticipante: String = '';
  respondido: Boolean = false;
  isModalOpen: boolean = false;
  apenasVisualizar: boolean = true;
  // abasDesabilitadas: boolean = true;
  btnSalvarVisible: boolean = true;
  btnCopiarSalvarVisible: boolean = true;
  bntCopiarVisible: boolean = true;
  bntEditarVisible: boolean = true;
  vbAvaliacaoInstrutor: boolean = false;
  vbAvaliacaoParticipante: boolean = false;


  opcoesAtivas: boolean = true;

  constructor(
    private fb: FormBuilder,
    private _cardManagerService: CardmanagerService,
    private _instituicaoService: InstituicaoTreinamentoService,
    private _notificationService: NotificationService,
    private _salaService: SalaService,
    private _homeComponent: HomeComponent,
    private _treinamentoService: TreinamentoService,
    private _treinamentoAvaliacaoService: TreinamentoAvaliacaoService,
    private _pessoasService: PessoaService,
    private _usuarioService: UsuarioService,
    private _usuarioStorage: UsuarioStorageService,
    private _moduloService: ModuloService,
    private _utilitarioService: UtilitarioService,
    private _ordemservicoService: OrdemServicoService,
    private _alertService: AlertService,
    private ordemServicoService: OrdemServicoService,
    private _osManagerService: OSManagerService,
    private _agendamentoTecnicoMultiploService: AgendamentoTecnicoMultiploService

  ) {
    this._usuario = _usuarioStorage.get();
  }

  ngOnInit() {
  }

  async open(idUsuario?: number) {
    this._usuario = Object.assign(new Usuario(), this._usuarioStorage.get());

    if (idUsuario) {
      await this.localizarTecnico(idUsuario)
    }
    this.visible = true;
    // this.abasDesabilitadas = true;
    this.vbAvaliacaoInstrutor = true;
    this.vbAvaliacaoParticipante = true;
    this.listarInstituicaoTreinamento();
    this.listarLocalTreinamento();
    this.listarInstrutor();
    this.listarModuloProduto();
    this.carregarFormulario();
    this.abaSelecionada = 'tabDatas' + this.codigoPesquisa;
    this._cardManagerService.addCard('novo-treinamento');
    this.bntCopiarVisible = !this.apenasVisualizar;
    this.bntEditarVisible = !this.apenasVisualizar;
    // this.abasDesabilitadas = false;
    this.osIdSubscription = this._osManagerService.getOSIdObservable().subscribe((id) => {
      if (id) {
        this.formulario.controls['txtOSHTML'].setValue(id);
        this.listaOrdemServico();
      }
    });
    this.opcoesAtivas = true;

    // setTimeout(() => {
    //   this.HTMLInstituicao.focus();
    // }, 100);
  }

  async localizarTecnico(idUsuario: number) {
    try {
      let res = await this._usuarioService.localizar(idUsuario);
      this._usuario = Object.assign(new Usuario(), res.data.body);
      console.log('localizarTecnico', this._usuario.id);
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }


  carregarFormulario() {
    this.formulario = this.fb.group({
      cmbInstituicao: ['', Validators.required],
      txtOSHTML: ['', Validators.required],
      cmbLocal: ['', Validators.required],
      txtCliente1: ['', Validators.required],
      txtCliente2: ['', Validators.required],
      cmbInstrutor: ['', Validators.required],
      txtDescricaoServicos: ['', [Validators.required, Validators.minLength(6)]],
      ckPlanejado: [false],
    });

    this.formulario.get('ckPlanejado')?.valueChanges.subscribe((checked: boolean) => {
      this.ckPlanejado = checked ? 'P' : 'R';
    });

    this.formularioAbas = this.fb.group({
      data: ['', Validators.required],
      horaInicial: ['', Validators.required],
      intervaloInicio: [''],
      intervaloFim: [''],
      horaFinal: ['', Validators.required],
      _cmbParticipante: ['', Validators.required],
      _cmbModulo: ['', Validators.required],
      _gdDatas: ['', Validators.required],

    });

    this.formularioParticipante = this.fb.group({
      rbgConhecimentoAntesTreinamento: ['', Validators.required],
      txtAntesTreinamento: [''],
      rbgConhecimentoDepoisTreinamento: ['', Validators.required],
      txtDepoisTreinamento: [''],
      rbgConhecimentoInstrutor: ['', Validators.required],
      rbgDidaticaInstrutor: ['', Validators.required],
      ckApostila: [false],
      ckVideos: [false],
      ckManuais: [false],
      rbgAmbienteTreinamento: ['', Validators.required],
      txtRecadoConsideracao: ['']
    });

    this.formularioInstrutor = this.fb.group({
      rbgPergunta1: ['', Validators.required],
      txtPergunta1: [''],
      rbgPergunta2: ['', Validators.required],
      txtPergunta2: [''],
      rbgPergunta3: ['', Validators.required],
      txtPergunta3: ['']
    });
  }

  carregarTreinamentos() {
    this._treinamentoService.listar([]);
  }


  pesquisaCliente(value: string) {
    switch (value) {
      case 'CLIENTE_PESQUISA_CODIGO':
        this.modalListagemClientePesquisa.filtroSelecionado =
          FiltroConst.CLIENTE_PESQUISA_CODIGO;
        this.modalListagemClientePesquisa.textoFiltro =
          this.formulario.controls['txtCliente1'].value;
        this.modalListagemClientePesquisa.open();
        this.modalListagemClientePesquisa.loadClienteService();
        break;
      case 'CLIENTE_PESQUISA_NOME_FANTASIA':
        this.modalListagemClientePesquisa.filtroSelecionado =
          FiltroConst.CLIENTE_PESQUISA_NOME_FANTASIA;
        this.modalListagemClientePesquisa.textoFiltro =
          this.formulario.controls['txtCliente2'].value;
        this.modalListagemClientePesquisa.loadClienteService();
        this.modalListagemClientePesquisa.open();
        break;
      case 'BOTAO_PESQUISA':
        this.modalListagemClientePesquisa.open();
        this.modalListagemClientePesquisa.loadClienteService();
        this.isModalOpen = true;
        break;
    }
  }

  openModalStatusAgendamentos() {
    this.modalStatusAgendamentos.open();
  }

  listaInformacaoCliente(cliente: Cliente) {
    if (cliente) {
      this.formulario.controls['txtCliente1'].setValue(cliente.cadcli.codcli10);
      this.formulario.controls['txtCliente2'].setValue(cliente.cadcli.nomefan10);

      this.listarParticipante();
    }
  }

  onCloseModal() {
    this.listaInformacaoCliente(this.modalListagemClientePesquisa.afterBuscar);
  }

  novaInstituicao() {
    this._homeComponent.instituicaoTreinamento.open();
    this._cardManagerService.addCard('instituicao-treinamento');
  }

  abrirTelaListagemOrdemServico() {
    this._homeComponent.listagemOrdemServico.open();
    this._homeComponent.listagemOrdemServico.salvarFiltroSelecionado = false;
    this._homeComponent.listagemOrdemServico.limparTudo();
    this._homeComponent.listagemOrdemServico.listar();

    const hoje = new Date();
    this._homeComponent.listagemOrdemServico.dtDataDe = DateField.dateToString(hoje, "yyyy-mm-dd");
    this._homeComponent.listagemOrdemServico.dtDataAte = DateField.dateToString(hoje, "yyyy-mm-dd");

  }

  async listaOrdemServico() {
    const codOS = this.formulario.controls['txtOSHTML'].value;

    try {
      const resultado = await this._ordemservicoService.localizar(Number(codOS));
      const descricaoOS = resultado.data.body.descricaoOS || '';

      if (resultado?.data?.body?.cliente?.cadcli) {
        const cadcli = resultado.data.body.cliente.cadcli;

        this.formulario.controls['txtCliente1'].setValue(cadcli.codcli10 || '');
        this.formulario.controls['txtCliente2'].setValue(cadcli.nomefan10 || '');
        this.formulario.controls['txtDescricaoServicos'].setValue(descricaoOS);

        await this.listarParticipante();
      }

      if (this.osIdSubscription) {
        this.osIdSubscription.unsubscribe();
      } else {
        this._notificationService.warning(
          'Atenção',
          'Nenhuma Ordem de Serviço encontrada para o código informado.'
        );
      }
    } catch (error: any) {
      console.error('Erro ao localizar OS:', error);
      this._notificationService.error(
        'Erro',
        'Não foi possível localizar a Ordem de Serviço. Tente novamente.'
      );
    }
  }

  novaPessoa() {
    this._homeComponent.pessoa.open();
    this._cardManagerService.addCard('pessoas');
  }

  mudaAbaSelecionada(aba: string) {
    this.abaSelecionada = aba + this.codigoPesquisa.toString();
  }


  private validarFormulario(): boolean {
    const formulario = this.formulario.value;
    console.log('validarFormulario', formulario);

    if (!formulario.cmbInstituicao) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O campo "Instituição" é obrigatório.`);
      return false;
    }
    if (!formulario.txtOSHTML) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O campo "Ordem de Serviço" é obrigatório.`);
      return false;
    }
    if (!formulario.cmbLocal) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O campo "Local" é obrigatório.`);
      return false;
    }
    if (!formulario.txtCliente1 || !formulario.txtCliente2) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O campo "Cliente" é obrigatório.`);
      return false;
    }
    if (!formulario.cmbInstrutor) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O campo "Instrutor" é obrigatório.`);
      return false;
    }
    if (!formulario.txtDescricaoServicos || formulario.txtDescricaoServicos.length < 6) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O campo "Descrição de Serviços" deve ter no mínimo 6 caracteres.`);
      return false;
    }
    return true;
  }

  private validarFormularioAbas(): boolean {
    const formularioAbas = this.formularioAbas.value;
    console.log('validarFormularioAbas', formularioAbas);

    if (!Array.isArray(this._gdDatas) || this._gdDatas.length === 0) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, 'O campo "Datas" é obrigatório.');
      return false;
    }
    if (!Array.isArray(this._gdParticipante) || this._gdParticipante.length === 0) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, 'O campo "Participantes" é obrigatório.');
      return false;
    }
    if (!Array.isArray(this._gdModulo) || this._gdModulo.length === 0) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, 'O campo "Módulo" é obrigatório.');
      return false;
    }
    return true;
  }

  validarTreinamento() {
    if (!this.validarFormulario()) return;
    if (!this.validarFormularioAbas()) return;
    this.salvar();
  }

  async salvar() {
    const formulario = this.formulario.value;

    try {
      const numeroOS = formulario.txtOSHTML;
      const ordemServico = await this.ordemServicoService.localizar(numeroOS);
      const ordemServicoBody = ordemServico.data.body;

      const treinamento = this.treinamento;
      console.log('salvar', treinamento);

      treinamento.fkIdInstituicao = formulario.cmbInstituicao;
      treinamento.fkIdSala = formulario.cmbLocal;
      treinamento.fkCodcliCadcli = formulario.txtCliente1;
      treinamento.nomeCliCadCli = formulario.txtCliente2;
      treinamento.descricao = formulario.txtDescricaoServicos;
      treinamento.fkIdInstrutor = formulario.cmbInstrutor;

      treinamento.ordemServico = ordemServicoBody;

      treinamento.tipo = formulario.ckPlanejado ? "P" : "R";

      this.onInstrutorChange();
      console.log('teste instrutor', this._gdInstrutor)

      treinamento.instrutores = this._gdInstrutor.map((instrutor) => {
        return {
          _explicitType: "web.TreinamentoParticipante",
          id: instrutor.fkIdParticipante || 0,
          fkIdParticipante: instrutor.fkIdParticipante || 0,
          presenca: instrutor.presenca.value = "P",
          pessoaNome: instrutor.pessoaNome || "",
          pessoaDepartamento: instrutor.pessoaDepartamento || "",
          fkIdUsuario: instrutor.fkIdUsuario || 0,
          fkIdVendedor: instrutor.fkIdVendedor || 0,
          valorParametro: instrutor.valorParametro || 0,
          nomeAtividade: instrutor.nomeAtividade || "Curso/Palestra",
          nomefanCadcli: instrutor.nomefanCadcli || ""
        };
      });

      treinamento.participantes = this._gdParticipante.map((participante) => {
        return {
          _explicitType: "web.TreinamentoParticipante",
          id: participante.fkIdParticipante || 0,
          fkIdParticipante: participante.fkIdParticipante || 0,
          presenca: participante.presenca?.value ? "P" : "F",
          pessoaNome: participante.pessoaNome || "",
          pessoaDepartamento: participante.pessoaDepartamento || "",
          fkIdUsuario: participante.fkIdUsuario || 0,
          fkIdVendedor: participante.fkIdVendedor || 0,
          valorParametro: participante.valorParametro || 0,
          nomeAtividade: participante.nomeAtividade || "Curso/Palestra",
          nomefanCadcli: participante.nomefanCadcli || ""
        };
      });

      treinamento.datas = this._gdDatas.map((data) => {
        let formattedDate = data.data;
        if (!/^\d{4}\/\d{2}\/\d{2}$/.test(formattedDate)) {
          const [day, month, year] = formattedDate.split('/');
          formattedDate = `${year}/${month}/${day}`;
        }
        return {
          _explicitType: "web.TreinamentoData",
          data: formattedDate,
          horaInicial: data.horaInicial,
          horaFinal: data.horaFinal,
          duracao: data.duracao
        };
      });

      console.log('salvar', this._gdModulo);
      treinamento.modulos = this._gdModulo.map((modulo) => {
        return {
          _explicitType: "web.TreinamentoModulo",
          fkCodModulo: modulo.fkCodModulo
        };
      });

      await this._treinamentoService.salvar(treinamento);
      this._notificationService.success("Sucesso", "Treinamento salvo com sucesso!");

      console.log('usuarioEParticipante em salvar', this.usuarioEParticipante);
      console.log('this.eCopia em salvar', this.eCopia);
      if (this.usuarioEParticipante) {
        this.salvarAvaliacao();
      }

      if (this.usuarioEInstrutor && !this.eCopia) {
        this.salvarAvaliacaoInstrutor();
      }

      if (this._gdDatas !== this._gdDataInicial) {
        this.salvarAgendamentos();
      } else {
        // if (this.telaAnterior != null) {
        //   this.telaAnterior.listar();
        // }
        // if (this.podeFecharTela) {
        //   this.fecharTela(false);
        // }
      }

      // this.limparFormulario();
    } catch (error: any) {
      console.error("Erro ao salvar treinamento:", error);
      this._notificationService.error("Erro", "Algo deu errado: " + error.message);
    }
  }

  limparFormulario() {
    this.carregarFormulario();

    this.formularioAbas.reset();
    this.formularioInstrutor.reset();
    this.formularioParticipante.reset();

    this._gdParticipante = [];
    this._gdDatas = [];
    this._gdModulo = [];
  }

  async copiarSalvar() {
    if (!this.validarFormulario()) return;
    if (!this.validarFormularioAbas()) return;
    this.salvar();

    const treinamentoCopiado = this.treinamento;
    treinamentoCopiado.id = 0;
    treinamentoCopiado.datas = [];
    treinamentoCopiado.participantes = [];
    treinamentoCopiado.modulos = [];

    await this.alterarRegistro(treinamentoCopiado);
  }

  editar() {
    console.log('editar', this.treinamento);
    this.mudarEstadoComponentes(false);
    this.bntEditarVisible = !this.apenasVisualizar;
    this.bntCopiarVisible = !this.apenasVisualizar;
  }

  async copiar() {
    this.editar();

    const treinamentoCopiado = this.treinamento;
    treinamentoCopiado.id = 0;
    treinamentoCopiado.datas = [];
    treinamentoCopiado.participantes = [];
    treinamentoCopiado.modulos = [];
    console.log("Treinamento Copiado", treinamentoCopiado);

    await this.alterarRegistro(treinamentoCopiado);
  }

  mudarEstadoComponentes(apenasVisualizar: boolean = true): void {
    const controles = this.formulario.controls;
    const controlesAbas = this.formularioAbas.controls;
    const controlesParticipante = this.formularioParticipante.controls;
    const controlesInstrutor = this.formularioInstrutor.controls;

    Object.keys(controles).forEach(key => {
      if (apenasVisualizar) {
        controles[key].disable();
      } else {
        controles[key].enable();
      }
    });

    Object.keys(controlesAbas).forEach(key => {
      if (apenasVisualizar) {
        controlesAbas[key].disable();
      } else {
        controlesAbas[key].enable();
      }
    });

    Object.keys(controlesParticipante).forEach(key => {
      if (apenasVisualizar) {
        controlesParticipante[key].disable();
      } else {
        controlesParticipante[key].enable();
      }
    });

    Object.keys(controlesInstrutor).forEach(key => {
      if (apenasVisualizar) {
        controlesInstrutor[key].disable();
      } else {
        controlesInstrutor[key].enable();
      }
    });

    this.btnSalvarVisible = !apenasVisualizar;
    this.btnCopiarSalvarVisible = !apenasVisualizar;
    this.bntCopiarVisible = this.apenasVisualizar;
    this.bntEditarVisible = this.apenasVisualizar;
    this.opcoesAtivas = !apenasVisualizar;

  }

  async obterTreinamentoPorId(id: number) {
    try {
      const treinamento = await this._treinamentoService.localizar(Number(id));
      if (treinamento?.data?.body) {
        this.alterarRegistro(treinamento.data.body);
      } else {
        console.warn('Treinamento não encontrado.');
      }
    } catch (error: any) {
      console.error('Erro ao obter treinamento por ID:', error);
    }
  }

  async alterarRegistro(treinamento: Treinamento) {
    if (treinamento.id != 0) {
      this.eCopia = false;
      try {
        if (!treinamento) {
          console.warn('Treinamento não encontrado.');
          return;
        }
        console.log("alterarRegistro", treinamento);
        this.carregarRegistro(treinamento);


        this.mudarEstadoComponentes(true);
      } catch (error: any) {
        console.error('Erro ao localizar treinamento:', error);
        this._notificationService.error(
          'Erro',
          'Não foi possível localizar o treinamento. Tente novamente.'
        );
      }
    } else {
      this.eCopia = true;
      treinamento.id = 0;
      treinamento.datas = [];
      treinamento.participantes = [];
      treinamento.modulos = [];
      this.carregarRegistro(treinamento);
    }
  }

  async carregarRegistro(treinamento: Treinamento): Promise<void> {
    this.open();
    this.carregarFormulario();
    this.listarAvaliacaoInstrutor(treinamento);


    console.log('treinamento', treinamento)

    this.formulario.patchValue({
      cmbInstituicao: treinamento.fkIdInstituicao?.toString() || '',
      cmbLocal: treinamento.fkIdSala?.toString() || '',
      ckPlanejado: treinamento.tipo === 'P',
      txtCliente1: treinamento.fkCodcliCadcli?.toString() || '',
      txtCliente2: treinamento.nomeCliCadCli || '',
      cmbInstrutor: treinamento.fkIdInstrutor?.toString() || '',
      txtDescricaoServicos: treinamento.descricao || ''
    });

    if (treinamento.ordemServico) {
      this.formulario.controls['txtOSHTML'].setValue(treinamento.ordemServico.id?.toString() || '');
    }
    this.treinamento.id = treinamento.id;

    this._gdParticipante = (treinamento.participantes || []).map(participante => ({
      fkIdParticipante: participante.fkIdParticipante,
      pessoaNome: participante.pessoaNome,
      pessoaDepartamento:
        participante.pessoaDepartamento || 'Sem Departamento',
      presenca: new FormControl(participante.presenca === 'P'),
      opcoes: participante.opcoes || '',
      fkIdUsuario: participante.fkIdUsuario,
      fkIdVendedor: participante.fkIdVendedor,
      valorParametro: participante.valorParametro,
      nomeAtividade: participante.nomeAtividade,
      nomefanCadcli: participante.nomefanCadcli
    }));

    this._gdDatas = (treinamento.datas || []).map(data => {
      const [year, month, day] = data.data.split('/');
      const formattedDate = `${day}/${month}/${year}`;
      return {
        data: formattedDate,
        horaInicial: data.horaInicial,
        horaFinal: data.horaFinal,
        duracao: data.duracao
      };
    });

    this._gdDataInicial = treinamento.datas || [];

    this._gdModulo = (treinamento.modulos || []).map(modulo => ({
      fkCodModulo: modulo.codigo,
      moduloProduto: modulo.moduloProduto,
      descricao: modulo.descricao
    }));
    console.log('carregarRegistro', this._gdDataInicial);

    this.treinamento = treinamento;

    if (!this.eCopia) {
      await this.listarParticipante();
      await this.listarModuloProduto();
    }

    if (treinamento.idUsuarioInstrutor == this._usuario.id && !this.eCopia) {
      this.vbAvaliacaoInstrutor = false;
      this.usuarioEInstrutor = true;
    } else {
      this.vbAvaliacaoInstrutor = true;
      this.usuarioEInstrutor = false;
    }

    if (this.eCopia) {
      this.vbAvaliacaoParticipante = false;
      this.usuarioEParticipante = false;
    } else {
      this.vbAvaliacaoParticipante = this._gdParticipante.some(participante => participante.fkIdParticipante === this._usuario.id);
      this.vbAvaliacaoParticipante = true;
      this.usuarioEParticipante = true;
    }

    console.log('this.usuarioEInstrutor', this.usuarioEInstrutor);
    console.log('this.usuarioEParticipante', this.usuarioEParticipante)
    console.log('this.vbAvaliacaoInstrutor', this.vbAvaliacaoInstrutor);
    console.log('this.vbAvaliacaoParticipante', this.vbAvaliacaoParticipante);

  }

  async listarParticipante() {
    try {
      const clienteNomeFantasia = this.formulario.controls['txtCliente2'].value;

      const res = await this._pessoasService.listar([]);

      if (res.data.body && res.data.body.length > 0) {


        const participantesFiltrados = res.data.body.filter(
          (participante: any) =>
            participante.nomefanCadcli === clienteNomeFantasia
        );

        this._cmbParticipante = participantesFiltrados.map(
          (participante: any) => ({
            label: `${participante.nome} - ${participante.nomefanCadcli}`,
            value: participante.id,
          })
        );

        if (this._cmbParticipante.length === 0) {
          this._notificationService.warning(
            'Atenção',
            'Nenhum participante encontrado para o cliente selecionado.'
          );
        }
      } else {
        this._cmbParticipante = [];
        this._notificationService.warning(
          'Atenção',
          'Nenhum participante encontrado.'
        );
      }
    } catch (error: any) {
      this._notificationService.error('Erro', 'Falha ao listar participantes.');
      console.error('Erro ao listar participantes:', error);
    }
  }

  salvarParticipante() {
    const codigoSelecionado =
      this.formularioAbas.controls['_cmbParticipante'].value;

    if (!codigoSelecionado) {
      this._notificationService.warning(
        'Atenção',
        'Por favor, selecione um participante antes de salvar.'
      );
      return;
    }

    const participanteSelecionado = this._cmbParticipante.find(
      (participante) => participante.value === codigoSelecionado
    );

    if (!participanteSelecionado) {
      this._notificationService.error(
        'Erro',
        'Participante selecionado não encontrado na lista.'
      );
      return;
    }

    if (
      this._gdParticipante.some(
        (participante) => participante.fkIdParticipante === participanteSelecionado.value
      )
    ) {
      this._notificationService.warning(
        'Atenção',
        'O participante já foi adicionado.'
      );
      return;
    }

    this._gdParticipante.push({
      fkIdParticipante: participanteSelecionado.value,
      pessoaNome: participanteSelecionado.label.split(' - ')[0],
      pessoaDepartamento:
        participanteSelecionado.label.split(' - ')[1] || 'Sem Departamento',
      presenca: new FormControl(true),
      opcoes: '',
      valorParametro: participanteSelecionado.valorParametro
    });
  }

  removerParticipante(fkIdParticipante: string) {
    const participanteRemovido = this._gdParticipante.find(
      (participante) => participante.fkIdParticipante === fkIdParticipante
    );

    this._gdParticipante = this._gdParticipante.filter(
      (participante) => participante.fkIdParticipante !== fkIdParticipante
    );

    if (this.formularioAbas.controls['_cmbParticipante'].value === fkIdParticipante) {
      this.formularioAbas.controls['_cmbParticipante'].reset();
    }
  }

  salvarData() {
    const { data, horaInicial, intervaloInicio, intervaloFim, horaFinal } = this.formularioAbas.value;

    if (!data || !horaInicial || !horaFinal) {
      this._notificationService.warning(
        'Atenção',
        'Preencha os campos obrigatórios (Data, Hora Inicial e Hora Final).'
      );
      return;
    }

    const dataFormatada = data.replace(/-/g, "/");

    const horaInicialFormatada = horaInicial.includes(":") ? `${horaInicial}:00` : `${horaInicial}:00`;
    const horaFinalFormatada = horaFinal.includes(":") ? `${horaFinal}:00` : `${horaFinal}:00`;

    const horaInicioDate = new Date(`1970-01-01T${horaInicialFormatada}`);
    const horaFinalDate = new Date(`1970-01-01T${horaFinalFormatada}`);
    const diferencaMinutos = (horaFinalDate.getTime() - horaInicioDate.getTime()) / (1000 * 60);

    if (diferencaMinutos <= 0) {
      this._notificationService.warning(
        'Atenção',
        'A Hora Final deve ser maior que a Hora Inicial.'
      );
      return;
    }

    const duracao = this.formatarHoraMinutos(diferencaMinutos);

    if (this._gdDatas.some((d) => d.data === dataFormatada)) {
      this._notificationService.warning(
        'Atenção',
        'Essa data já foi adicionada.'
      );
      return;
    }

    const novaData = {
      data: dataFormatada,
      horaInicial: horaInicialFormatada,
      intervaloInicio: intervaloInicio || '',
      intervaloFim: intervaloFim || '',
      horaFinal: horaFinalFormatada,
      duracao,
    };

    this._gdDatas.push(novaData);
  }

  private formatarHoraMinutos(minutosTotais: number): string {
    const horas = Math.floor(minutosTotais / 60);
    const minutos = minutosTotais % 60;
    return `${horas.toString().padStart(2, '0')}:${minutos
      .toString()
      .padStart(2, '0')}`;
  }

  removerData(dia: string): void {
    const index = this._gdDatas.findIndex((d) => d.dia === dia);

    if (index !== -1) {
      this._gdDatas.splice(index, 1);
    } else {
      this._notificationService.warning(
        'Atenção',
        'Data não encontrada para remoção.'
      );
    }
  }

  async listarModuloProduto() {
    try {
      const res = await this._moduloService.listar([]);
      if (res && res.data && res.data.body.length > 0) {
        this._cmbModulo = res.data.body.map((modulo: Modatp) => ({
          label: modulo.moduloProduto,
          value: modulo.codigo,
          nomeSistema: modulo.descricao,
        }));

        if (this.formulario) {
          this.formulario.controls['_cmbModulo']?.markAsTouched();
        }
      } else {
        this._notificationService.warning(
          'Atenção',
          'Nenhum módulo de produto encontrado.'
        );
      }
    } catch (error: any) {
      console.error('Erro ao listar módulos:', error);
      this._notificationService.error(
        'Erro',
        'Falha ao listar módulos de produto.'
      );
    }
  }

  salvarModulo() {
    const codigoSelecionado = this.formularioAbas.controls['_cmbModulo'].value;

    if (!codigoSelecionado) {
      this._notificationService.warning(
        'Atenção',
        'Por favor, selecione um módulo antes de salvar.'
      );
      return;
    }

    const moduloSelecionado = this._cmbModulo.find(
      (modulo) => modulo.value === codigoSelecionado
    );

    if (
      this._gdModulo.some((modulo) => modulo.fkCodModulo === moduloSelecionado.value)
    ) {
      this._notificationService.warning(
        'Atenção',
        'O módulo já foi adicionado.'
      );
      return;
    }

    this._gdModulo.push({
      fkCodModulo: moduloSelecionado.value,
      descricao: moduloSelecionado.nomeSistema || 'N/A',
      moduloProduto: moduloSelecionado.label,
    });
  }

  removerModulo(fkCodModulo: string) {
    const moduloRemovido = this._gdModulo.find(
      (modulo) => modulo.fkCodModulo === fkCodModulo
    );
    this._gdModulo = this._gdModulo.filter(
      (modulo) => modulo.fkCodModulo !== fkCodModulo
    );

    if (this.formularioAbas.controls['_cmbModulo'].value === fkCodModulo) {
      this.formularioAbas.controls['_cmbModulo'].reset();
    }
  }

  async listarInstrutor() {
    try {
      const res = await this._pessoasService.listar([]);

      console.log(res.data.body);

      if (res.data.body && res.data.body.length > 0) {

        this._cmbInstrutorAll = res.data.body;

        console.log(`_cmbInstrutorAll`,this._cmbInstrutorAll);

        this._cmbInstrutor = res.data.body.map((pessoa: any) => ({"label":pessoa.nome + " - " + pessoa.nomefanCadcli, "value":pessoa.id}));



        // this._cmbInstrutor = res.data.body.map((pessoa: any) => ({
        //   label: `${pessoa.nome} - ${pessoa.nomefanCadcli}`,
        //   value: pessoa.id,
        // }));

        if (this.formulario) {
          this.formulario.controls['cmbInstrutor']?.markAsTouched();
        }
      } else {
        this._notificationService.warning(
          NotificationConst.TITLE_WARNING,
          'Nenhum instrutor encontrado'
        );
      }
    } catch (error: any) {
      console.error('Erro ao listar instrutores', error);
      this._notificationService.error('Erro', 'Falha ao listar instrutores.');
    }
  }

  onInstrutorChange() {
    const instrutorSelecionado = this.formulario.controls['cmbInstrutor'].value;

    console.log(`_cmbInstrutor`,this._cmbInstrutorAll);


    const instrutor = this._cmbInstrutor.find(
      (instrutor) => instrutor.value === instrutorSelecionado
    );

    const intrutorAll = this._cmbInstrutorAll.find((ins) =>
      ins.id == instrutor.value
    )

    console.log('teste 2 intrutor', intrutorAll);

    if (intrutorAll) {
      this._gdInstrutor.push({
        fkIdParticipante: instrutor.value,
        pessoaNome: instrutor.label.split(' - ')[0],
        pessoaDepartamento: instrutor.label.split(' - ')[1] || 'Sem Departamento',
        presenca: new FormControl(true),
        fkIdUsuario: intrutorAll.fkIdUsuario,
        fkIdVendedor: intrutorAll.fkIdVendedor,
        valorParametro: intrutorAll.valorParametro,
        opcoes: '',
      });
    }

    console.log('teste 3', this._gdInstrutor);

    this._gdInstrutor
  }

  async listarInstituicaoTreinamento() {
    try {
      const res = await this._instituicaoService.listar([]);

      if (res && res.length > 0) {
        this.cmbInstituicoes = res.map(
          (instituicao: InstituicaoTreinamento) => ({
            label: instituicao.nome,
            value: instituicao.id,
          })
        );

        if (this.formulario) {
          this.formulario.controls['cmbInstituicao'].markAsTouched();
        }
      } else {
        this._notificationService.warning(
          NotificationConst.TITLE_WARNING,
          'Nenhuma instituição encontrada'
        );
      }
    } catch (error: any) {
      console.error('Erro ao listar instituições', error);
      this._notificationService.error('Erro', 'Falha ao listar instituições.');
    }
  }

  private async listarLocalTreinamento() {
    try {
      const filtros: Filtro[] = [new Filtro('SALA_ATIVA', 'null')];

      const res = await this._salaService.listar(filtros);

      if (res && res.length > 0) {
        this.cmbLocaisTreinamento = res.map((local: Sala) => ({
          label: local.descricao,
          value: local.id,
        }));

        if (this.idLocal) {
          const localSelecionado = this.cmbLocaisTreinamento.find(
            (local) => local.value === this.idLocal
          );
          if (localSelecionado) {
            this.formulario.controls['cmbLocal'].setValue(
              localSelecionado.value
            );
          }
        }
      } else {
        this._notificationService.warning(
          NotificationConst.TITLE_WARNING,
          'Nenhum local de treinamento encontrado'
        );
      }
    } catch (error: any) {
      console.error('Erro ao listar locais de treinamento', error);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        error.message
      );
    }
  }

  customSearch(term: string, item: Option) {
    return StringUtil.filterNgSelect(term, item);
  }

  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {
    if (
      this.visible &&
      this._cardManagerService.getLastCard() === this.cardName
    )
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        this.onClose();
        return;
      }
  }

  onClose() {
    this._cardManagerService.removeCard(this.cardName);
    this.visible = false;
    this.limparFormulario();
  }

  onFocus() {
    this._cardManagerService.moveToLast(this.cardName);
  }

  async salvarAvaliacao() {
    const treinamentoAvaliacao = this.treinamentoAvaliacao;
    const formularioParticipante = this.formularioParticipante.value;

    treinamentoAvaliacao.ambienteTreinamento = formularioParticipante.rbgAmbienteTreinamento;
    treinamentoAvaliacao.antesTreinamento = formularioParticipante.txtAntesTreinamento;
    treinamentoAvaliacao.apostila = formularioParticipante.ckApostila ? 'S' : 'N';
    treinamentoAvaliacao.avaliacaoAntesTreinamento = formularioParticipante.rbgConhecimentoAntesTreinamento;
    treinamentoAvaliacao.avaliacaoDepoisTreinamento = formularioParticipante.rbgConhecimentoDepoisTreinamento;
    treinamentoAvaliacao.conhecimentoInstrutor = formularioParticipante.rbgConhecimentoInstrutor;
    treinamentoAvaliacao.depoisTreinamento = formularioParticipante.txtDepoisTreinamento;
    treinamentoAvaliacao.didaticaInstrutor = formularioParticipante.rbgDidaticaInstrutor;
    treinamentoAvaliacao.fkIdParticipante = this._usuario.id;
    treinamentoAvaliacao.fkIdTreinamento = this.treinamento.id;
    treinamentoAvaliacao.fkIdUsuario = this._usuario.id;
    treinamentoAvaliacao.manual = formularioParticipante.ckManuais ? 'S' : 'N';
    treinamentoAvaliacao.recadoConsideracao = formularioParticipante.txtRecadoConsideracao;
    treinamentoAvaliacao.video = formularioParticipante.ckVideos ? 'S' : 'N';

    try {
      await this._treinamentoAvaliacaoService.salvar(treinamentoAvaliacao);
    } catch (error: any) {
      console.error("Erro ao salvar avaliação:", error);

      this._notificationService.error("Erro", "Algo deu errado: " + error.message);
    }
  }

  listarAvaliacaoInstrutor(treinamento: Treinamento) {
    this._treinamentoService.listarPerguntasERespostasInstrutor(treinamento).then(result => {
      if (result?.data?.body) {
        const instrutorPerguntas = result.data.body.perguntas || [];
        const idUsuarioInstrutor = result.data.body.idUsuarioInstrutor || [];

        this.usuarioEInstrutor = idUsuarioInstrutor[0] === this._usuario.id;
        this.treinamentoInstrutorRespostas = new TreinamentoInstrutorRespostas();

        instrutorPerguntas.forEach((pergunta: any) => {
          const ordem = Number(pergunta.ordem);
          switch (ordem) {
            case 1:
              this.idPerguntaInstrutor1 = Number(pergunta.id);
              this.instrutorPergunta1 = pergunta.descricao;
              break;
            case 2:
              this.idPerguntaInstrutor2 = Number(pergunta.id);
              this.instrutorPergunta2 = pergunta.descricao;
              break;
            case 3:
              this.idPerguntaInstrutor3 = Number(pergunta.id);
              this.instrutorPergunta3 = pergunta.descricao;
              break;
          }
        });
      }
    }).catch(error => {
      console.error('Erro ao listar avaliação do instrutor:', error);
      this._notificationService.error('Erro', 'Não foi possível carregar as perguntas do instrutor.');
    });
  }

  async salvarAvaliacaoInstrutor() {
    const formularioInstrutor = this.formularioInstrutor.value;
    try {
      const respostas = [];

      for (let i = 1; i <= 3; i++) {
        const resposta = new TreinamentoInstrutorRespostas();
        resposta.fkIdTreinamento = this.treinamento.id.valueOf();
        resposta.fkIdWebUsuario = this._usuario.id;
        resposta.ordem = i;

        switch (i) {
          case 1:
            resposta.fkIdPergunta = this.idPerguntaInstrutor1;
            resposta.resposta1 = formularioInstrutor.rbgPergunta1;
            resposta.resposta2 = formularioInstrutor.txtPergunta1;
            break;
          case 2:
            resposta.fkIdPergunta = this.idPerguntaInstrutor2;
            resposta.resposta1 = formularioInstrutor.rbgPergunta2;
            resposta.resposta2 = formularioInstrutor.txtPergunta2;
            break;
          case 3:
            resposta.fkIdPergunta = this.idPerguntaInstrutor3;
            resposta.resposta1 = formularioInstrutor.rbgPergunta3;
            resposta.resposta2 = formularioInstrutor.txtPergunta3;
            break;
        }

        respostas.push(resposta);
      }
      await this._treinamentoService.salvarRespostasInstrutor(respostas);

    } catch (error: any) {
      console.error("Erro ao salvar avaliação do instrutor:", error);
      this._notificationService.error("Erro", "Algo deu errado ao salvar a avaliação do instrutor: " + error.message);
    }
  }

  async salvarAgendamentos() {
    console.log("teste", this.treinamento.instrutores);
    console.log("teste2", this.treinamento.participantes);
    let agen = await this.enviarAgendamentos(this.treinamento.instrutores)
    //  let agen = await this.enviarAgendamentos(this.treinamento.instrutores).then(async () => {

    // })
    let agen2 = await this.enviarAgendamentos(this.treinamento.participantes)
    console.log(`ag`, agen);
    console.log(`ag2`, agen2);


    //lógica correta
    // console.log("instrutor ",  await this.enviarAgendamentos(this.treinamento.instrutores))
    // console.log('participante',  )
}

  private async enviarAgendamentos(participantes: any[]) {
    if (!participantes || participantes.length === 0) {
      return null;
    }

    console.log('v1', participantes)
    const tecnicos = this.converterParaTabven(this.filtrarTecnicos(participantes));

    console.log('v2', tecnicos)

    if (tecnicos.length === 0) {
      return null;
    }

    const agendamentos = this.criarAgendamentos();

    console.log('Enviar agendamentos', agendamentos)
    if (!agendamentos || agendamentos.length === 0) {
      return null;
    }


    try {
      console.log('enviarAgendamentos tecnicos', tecnicos)
      console.log('enviarAgendamentos agendamentos', agendamentos)

      await this._agendamentoTecnicoMultiploService.salvar(tecnicos, agendamentos,  "treinamento")

      console.log(`passou 2`);

    } catch (e: any) {
      console.error("erro", e);

    }
    return agendamentos;
  }

  private converterParaTabven(participantes: any[]): any[] {
    var vendedores :Tabven[] = []

    for (let treinamentoParticipante of participantes) {
      var participante: Tabven = new Tabven();
      participante.codigo = treinamentoParticipante.fkIdVendedor;
      participante.nome = treinamentoParticipante.pessoaNome;
      participante.valorparametro = treinamentoParticipante.valorParametro;
      participante.nomeatividade = treinamentoParticipante.nomeAtividade;
      vendedores.push(participante);
      console.log("participante", treinamentoParticipante);

    }

    console.log('vendedores', vendedores);

    return vendedores;

    // return participantes.map((participante => ({
    //   codigo: participante.fkIdVendedor,
    //   nome: participante.pessoaNome,
    //   valorparametro: participante.valorParametro,
    //   nomeatividade: participante.nomeAtividade
    // }));
  }

  private criarAgendamentos(): AgendamentoGeral[] {
    const agendamentosTecnicos: AgendamentoGeral[] = [];

    if (this.treinamento.datas.length === 0) {
      return [];
    }

    for (let treinamentodata of this.treinamento.datas) {
      // const dataInicioFim = new Date(treinamentodata.data.replace(/-/g, "/"));
      const agendamentoTecnico = new AgendamentoGeral();

      agendamentoTecnico.atividadeGeral = new AtividadeGeral();
      agendamentoTecnico.diasSemana = null;
      agendamentoTecnico.dataInicio = DateField.dateToString(new Date(treinamentodata.data), "DD/MM/yyyy") + " " + treinamentodata.horaInicial;
      agendamentoTecnico.horaInicio = treinamentodata.horaInicial;

      agendamentoTecnico.intervaloInicio = "";
      agendamentoTecnico.intervaloFim = "";

      if( treinamentodata.horaFinal == "" ) {
        agendamentoTecnico.dataFim = null;
      } else {
        agendamentoTecnico.dataFim = DateField.dateToString(new Date(treinamentodata.data), "DD/MM/yyyy") + " " + treinamentodata.horaFinal;
        agendamentoTecnico.horaFim = treinamentodata.horaFinal;
      }

      agendamentoTecnico.tempo = 0; // a ser calculado no banco
      agendamentoTecnico.ticket = 0;
      agendamentoTecnico.fkCodcliCadcli = Number(this.treinamento.fkCodcliCadcli);
      agendamentoTecnico.descricao = this.treinamento.descricao.toString();
      agendamentoTecnico.diasSemana = null;
      agendamentoTecnico.agendadoPor = this._usuario.tabven.nome;

      if ( this._usuario.equipeSelecionada != null && this._usuario.equipeSelecionada.equipe.id != 0 ) {
        agendamentoTecnico.fkIdWebEquipe = this._usuario.equipeSelecionada.equipe.id;
      }
      agendamentoTecnico.tipo = this.treinamento.tipo.toString();
      agendamentosTecnicos.push(agendamentoTecnico);
    }

    console.log('criarAgendamentos agendamentosTecnicos', agendamentosTecnicos);
    return agendamentosTecnicos;
  }

  private filtrarTecnicos(participantes: any[]): any[] {
    return participantes.filter(participante => participante.fkIdVendedor !== 0);
  }

}
