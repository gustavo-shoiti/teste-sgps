import { Parametro } from 'src/app/model/web/parametro';
import { Component, ElementRef, ViewChild, HostListener } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Filtro } from 'src/app/model/filtro/filtro';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { AgendamentoGeral } from 'src/app/model/web/agendamento-geral';
import { AtividadeGeral } from 'src/app/model/web/atividade-geral';
import { ControleVisita } from 'src/app/model/web/controle-visita';
import { AtividadeGeralService } from 'src/app/service/web/atividade-geral.service';
import { FilialService } from 'src/app/service/sgps/cad-fil.service';
import { TipoVisitaService } from 'src/app/service/sgps/tipo-visita.service';
import { StringUtil } from 'src/app/util/string-util';
import { TreinamentoService } from 'src/app/service/web/treinamento.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { AmfUtil } from 'src/app/util/amf-util';
import { OrdemServico } from 'src/app/model/web/ordem-servico';

import { Usuario } from 'src/app/model/web/usuario';
import { Cliente } from 'src/app/model/sgps/cliente';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { ClienteService } from 'src/app/service/web/cliente.service';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { FiltroConst } from 'src/app/const/filtro-const';
import { ControleVisitaRespostas } from 'src/app/model/web/controle-visita-respostas';
import { FunctionsUtil } from 'src/app/util/functions-util';
import { DateField } from 'src/app/util/date-field-util';
import { AlertConst } from 'src/app/const/alert-const';
import { OrdemServicoComponent } from 'src/app/module/ordem-servico/ordem-servico/ordem-servico.component';
import { ControleVisitaService } from 'src/app/service/web/controle-visita.service';
import { ModalListagemClientePesquisaComponent } from 'src/app/component/modal-listagem-cliente-pesquisa/modal-listagem-cliente-pesquisa.component';
import { HomeComponent } from 'src/app/component/home/home.component';
import { environment } from 'src/environments/environment';
import { ParametroConst } from 'src/app/const/parametro-const';
import { NgSelectComponent } from '@ng-select/ng-select';
import { Option } from 'src/app/model/shared/option';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-novo-controle-visita',
  templateUrl: './novo-controle-visita.component.html',
  styleUrls: ['./novo-controle-visita.component.scss']
})
export class NovoControleVisitaComponent {

  @ViewChild('modalListagemClientePesquisa') modalListacemClientePesquisa!: ModalListagemClientePesquisaComponent;
  @ViewChild('cvCheckList') cvCheckList!: ElementRef;
  @ViewChild('cvDescricao') cvDescricao!: ElementRef;
  @ViewChild('filialHTML ', { static: false }) filialHTML!: NgSelectComponent;
  @ViewChild('tipoVisitaHTML ', { static: false }) tipoVisitaHTML!: NgSelectComponent;
  @ViewChild('tecnicoHTML ', { static: false }) tecnicoHTML!: NgSelectComponent;
  @ViewChild('cpfcnpjHTML ', { static: false }) cpfcnpjHTML!: ElementRef;
  @ViewChild('dataVisitaHTML ', { static: false }) dataVisitaHTML!: ElementRef;
  @ViewChild('deslocaIniHTML ', { static: false }) deslocaIniHTML!: ElementRef;
  @ViewChild('horaIniVisitaHTML ', { static: false }) horaIniVisitaHTML!: ElementRef;
  @ViewChild('intervaloIniHTML ', { static: false }) intervaloIniHTML!: ElementRef;
  @ViewChild('horaFimVisitaHTML ', { static: false }) horaFimVisitaHTML!: ElementRef;
  @ViewChild('intervaloFimHTML ', { static: false }) intervaloFimHTML!: ElementRef;
  @ViewChild('deslocamentoFinalHTML ', { static: false }) deslocamentoFinalHTML!: ElementRef;
  @ViewChild('contatoHTML ', { static: false }) contatoHTML!: ElementRef;
  @ViewChild('emailContatoHTML ', { static: false }) emailContatoHTML!: ElementRef;
  @ViewChild('assuntoHTML ', { static: false }) assuntoHTML!: ElementRef;


  formulario!: FormGroup;
  formularioAbas!: FormGroup;

  _rows_ordem_servico = new Array<OrdemServico>();
  _rows_controle_visita = new Array<any>();
  _rows_treinamento = new Array<any>();
  _filial = new Array();
  _tecnico = new Array();
  _tipoVisita = new Array();
  _statusOs = new Array();
  opcoesStatusOS = [
    { "valor": "TODAS_ABERTAS", "label": "Todas em aberto" },
    { "valor": "TODAS", "label": "Todas" },
    { "valor": "TODAS_FECHADAS", "label": "Todas fechadas" }];

  parametro: Parametro[] = [];
  usuario = new Usuario;
  cliente = new Cliente;
  controleVisita = new ControleVisita;
  atividadeAgendamentoControleVisita: AtividadeGeral = new AtividadeGeral();
  tipoAgendamentoTecnicoDeslocamento: AtividadeGeral = new AtividadeGeral();
  telaAnterior!: OrdemServicoComponent;
  clienteTreinamento = new Cliente;
  tecnicoSelecionado = new Usuario;
  idAgendamentoControleVisita = new Parametro;

  novoRegistro: boolean = true;
  manager: boolean = true;
  tipoVisita: boolean = false;
  gerarAgendamentoDeslocamentoControleVisita: boolean = false;
  bloquearSalvar: boolean = false;
  apenasVisualizar: boolean = false;
  btnSalvarEditar: boolean = true;
  validCpfCnpj: boolean = false;
  visible: boolean = false;
  carregandoOrdemServico: boolean = false;
  carregandoControleVisita: boolean = false;
  vbPergunta9: boolean = false;
  salvando: boolean = false;
  isModalOpen: boolean = false;

  dataAtual = new Date;

  cardName: string = 'novo-controle-visita';

  codigoCliente: number = 0;
  codigoSgscli: number = 0;
  QUANTIDADE_LISTAGEM_USUARIO: number = 1000;
  codigoPesquisa: number = 0;
  idPergunta1: number = 0;
  idPergunta3: number = 0;
  idPergunta4: number = 0;
  idPergunta7: number = 0;
  idPergunta8: number = 0;
  idPergunta9: number = 0;
  idPergunta10: number = 0;

  maskCpfCnpj: any;
  FORMATO_DATA_DDMMYYYY_BARRA: string = "DD/MM/YYYY";
  abaSelecionada: string = "";
  MESSAGE_ERROR: string = "CLIENTE_NAO_ENCONTRADO";
  cpfCnpjAtual: string = '';

  pergunta1 = "";
  pergunta3 = "";
  pergunta4 = "";
  pergunta7 = "";
  pergunta8 = "";
  pergunta9 = "";
  pergunta10 = "";

  constructor(private _filialService: FilialService,
    private _usuarioService: UsuarioService,
    private _usuarioStorageService: UsuarioStorageService,
    private _tipoVisitaService: TipoVisitaService,
    private _utilitarioService: UtilitarioService,
    private _alertService: AlertService,
    private _controleVisitaService: ControleVisitaService,
    private _parametroStorageService: ParametroStorageService,
    private _atividadeGeralService: AtividadeGeralService,
    private _clienteService: ClienteService,
    private _ordemServicoService: OrdemServicoService,
    private _treinamentoService: TreinamentoService,
    private _notificationService: NotificationService,
    private _homeComponent: HomeComponent,
    private _cardManagerService: CardmanagerService) {
    this.carregarFormulario();
    this.dataAtualServidor();
    this.dadosParametro();
  }

  open() {
    this.visible = true;
    this.dadosUsuario();
    this.listarFilial();
    this.dataAtualServidor();
    this.localizarAgendamento();
    this.localizarTipoAgendamentoDeslocamentoInicialFinal();
    this.listarPerguntasChecklist();
    this.listarUsuario();
    this.listarTipoVisita();
    if (this.cliente) {
      this.resultadoBuscaCliente(this.cliente);
    }
    this.abaSelecionada = "cvDescricao" + this.codigoPesquisa

    setTimeout(() => {
    this.filialHTML.focus();
    }, 100);
    console.log("Abrindo novo controle de visita")
  }


  enterNext(id: string) {
    switch (id) {
      case 'filialHTML':
        if (!this.filialHTML.isOpen) this.tipoVisitaHTML.focus();
        break;
      case 'tipoVisitaHTML':
        if (!this.tipoVisitaHTML.isOpen) this.tecnicoHTML.focus();
        break;
      case 'tecnicoHTML':
        if (!this.tecnicoHTML.isOpen) this.cpfcnpjHTML.nativeElement.focus();
        break;
      case 'cpfcnpjHTML':
        if (this.formulario.controls["cpf"].value) this.dataVisitaHTML.nativeElement.focus();
        break;
      case 'dataVisitaHTML':
        this.deslocaIniHTML.nativeElement.focus();
        break;
      case 'deslocaIniHTML':
        this.horaIniVisitaHTML.nativeElement.focus();
        break;
      case 'horaIniVisitaHTML':
        this.intervaloIniHTML.nativeElement.focus();
        break;
      case 'intervaloIniHTML':
        this.intervaloFimHTML.nativeElement.focus();
        break;
      case 'intervaloFimHTML':
        this.horaFimVisitaHTML.nativeElement.focus();
        break;
      case 'horaFimVisitaHTML':
        this.deslocamentoFinalHTML.nativeElement.focus();
        break;
      case 'deslocamentoFinalHTML':
        this.contatoHTML.nativeElement.focus();
        break;
      case 'contatoHTML':
        this.emailContatoHTML.nativeElement.focus();
        break;
      case 'emailContatoHTML':
        this.assuntoHTML.nativeElement.focus();
        break;
      case 'assuntoHTML':
        // Último campo do formulário, nenhuma ação necessária
        break;
      default:
    }
  }

  customSearch(term: string, item: Option) {
    return StringUtil.filterNgSelect(term, item);
  }

  closed() {
    this.visible = false
  }

  async dadosUsuario() {
    try {
      let res = await this._usuarioStorageService.get();
      this.usuario = Object.assign(new Usuario(), res);
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  async dadosParametro() {
    try {
      this.parametro = this._parametroStorageService.get();
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  async listarFilial() {
    try {
      let res = await this._filialService.listar(new Array);
      this._filial = res.data.body.map((filial: any) => ({ "label": filial.apelido99, "value": filial.codfil99 }));
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  async listarUsuario() {
    let filtros = new Array<Filtro>();
    let usuario: Filtro;

    try {
      usuario = new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N");
      filtros.push(usuario);
      let res = await this._usuarioService.listar(filtros, this.QUANTIDADE_LISTAGEM_USUARIO);
      this._tecnico = res.data.body.map((tecnico: any) => ({ "label": tecnico.nome, "value": tecnico.id }));
      this.formulario.controls['tecnico'].setValue(this.usuario.id.toString())
      let tecnicoId = this.formulario.controls['tecnico'].value;

      this.localizarUsuario(tecnicoId);

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  async localizarUsuario(idUsuario: string) {
    let id;
    if ((idUsuario.toString()).indexOf(":") !== -1) {
      id = idUsuario.toString().split(': ', 2);
      id = id[1];
    } else {
      id = idUsuario.toString();
    }

    try {
      let res = await this._usuarioService.localizar(Number(id));
      this.tecnicoSelecionado = Object.assign(new Usuario(), res.data.body);
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  async listarTipoVisita() {
    try {
      let res = await this._tipoVisitaService.listar(new Array);
      this._tipoVisita = res.data.body.map((tipo: any) => ({ "label": tipo.nomeTipo, "value": tipo.idTipo }));

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  async dataAtualServidor() {
    let formularioAbas = this.formularioAbas.value;
    let formulario = this.formulario.value;

    try {
      let res = await this._utilitarioService.dataAtual("YYYY-MM-DD");
      let dataAtual: Date = Object.assign(new Date, res.data.body);
      let dataAtualFormatada = dataAtual.getFullYear() + "-" + (dataAtual.getMonth() + 1 > 9 ? (dataAtual.getMonth() + 1).toString() : '0' + (dataAtual.getMonth() + 1).toString()) + "-" + (dataAtual.getDate() > 9 ? dataAtual.getDate() : '0' + dataAtual.getDate());

      if (formularioAbas.dataProximaVisita == "") {
        this.formularioAbas.controls['dataProximaVisita'].setValue(dataAtualFormatada);
      }
      if (formulario.dataVisita == "") {
        this.formulario.controls['dataVisita'].setValue(dataAtualFormatada);
      }
      if (formularioAbas.dataUtimoBackupSistema == "") {
        this.formularioAbas.controls['dataUtimoBackupSistema'].setValue(dataAtualFormatada);
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  async validacoesSalvar() {
    let formulario = this.formulario.value;
    this.cpfCnpjAtual = formulario.cpf;
    if (formulario.filial == "") {
      await this._alertService.message("Atenção", "Campo filial não selecionado!");
      return;
    } else if (formulario.tipoVisita == "") {
      await this._alertService.message("Atenção", "Campo tipo da visita não selecionado!");
      return;
    } else if (formulario.tecnico == "") {
      await this._alertService.message("Atenção", "Campo técnico não selecionado!");
      return;
    } else if (formulario.contato == "") {
      await this._alertService.message("Atenção", "Contato da visita é obrigatório.");
      return;
    } else if (formulario.assunto == "") {
      await this._alertService.message("Atenção", "Assunto da visita é obrigatório.");
      return;
    } else if (formulario.dataVisita == "") {
      await this._alertService.message("Atenção", "Data da visita é campo obrigatório.");
      return;
    } else if ((formulario.horaFimVisita == "" ? 0 : Number(formulario.horaFimVisita)) <= (formulario.horaInicialVisita == "" ? 0 : Number(formulario.horaInicialVisita))) {
      await this._alertService.message("Atenção", "Digite um horário final da visita posterior ao inicial.");
      return;
    } else if (formulario.intervaloIni != "" || formulario.intervaloFim != "") {
      if (formulario.intervaloIni != "" && formulario.intervaloFim == "") {
        await this._alertService.message("Atenção", "Intervalo final é obrigatório!");
        return;
      } else if (formulario.intervaloIni == "" && formulario.intervaloFim != "") {
        await this._alertService.message("Atenção", "Intervalo inicial é obrigatório!");
        return;
      } else if (Number(formulario.intervaloFim) <= Number(formulario.intervaloIni)) {
        await this._alertService.message("Atenção", "Digite um intervalo final posterior ao inicial.");
        return;
      } else if (formulario.horaInicialVisita > formulario.intervaloIni) {
        await this._alertService.message("Atenção", "Digite um horario inicial visita menor que o intervalo inicial.");
        return;
      }
      else if (formulario.horaFimVisita < formulario.intervaloIni) {
        await this._alertService.message("Atenção", "Digite um intervalo inicial menor que o horario final.");
        return;
      }
      else if (formulario.horaInicialVisita > formulario.intervaloFim) {
        await this._alertService.message("Atenção", "Digite um intervalo final maior que o horario inicial.");
        return;
      }
      else if (formulario.horaFimVisita < formulario.intervaloFim) {
        await this._alertService.message("Atenção", "Digite um intervalo final menor que o horario final.");
        return;
      }
    }
    this.validarPerguntaCheckList();
  }

  async validarPerguntaCheckList() {
    let formularioAbas = this.formularioAbas.value;
    let formulario = this.formulario.value;

    if (formularioAbas.descricao == '' && this.tipoVisita == false) {
      await this._alertService.message("Atenção", "Descrição da Visita é Obrigatório.");
      this.cvDescricao.nativeElement.click();
      return;
    } else if (formularioAbas.tarefa == '' && this.tipoVisita == true) {
      await this._alertService.message("Atenção", "Tarefas da Visita é Obrigatório.");
      this.cvDescricao.nativeElement.click();
      return;
    } else if (formularioAbas.backupSistema == '') {
      this.aviso(this.pergunta1)
      return;
    }
    else if (formularioAbas.rbgPergunta10 == '') {
      this.aviso(this.pergunta10)
      return;
    }
    else if (formularioAbas.rbgPergunta8 == '') {
      this.aviso(this.pergunta8)
      return;
    }
    else if (formularioAbas.backupRealizado == '' && this.vbPergunta9 == true) {
      this.aviso(this.pergunta9)
      return;
    }
    else if (formularioAbas.fechamento == '') {
      this.aviso(this.pergunta3)
      return;
    }
    else if (formularioAbas.rbgPergunta4 == '') {
      this.aviso(this.pergunta4)
      return;
    }
    else if (formularioAbas.clieneSGBI == '') {
      this.aviso(this.pergunta7)
      return;
    }

    if (formulario.ordemServico != "") {
      this.localizarOrdemServico();
    } else {
      this.salvar();
    }
  }

  async aviso(pergunta: string) {
    await this._alertService.message("Atenção", "Não preenchido na aba CheckList a questão: " + pergunta);
    this.cvCheckList.nativeElement.click();
  }

  async salvar() {
    let formularioAbas = this.formularioAbas.value;
    let formulario = this.formulario.value;

    this.controleVisita = new ControleVisita();
    this.controleVisita.cpfCnpj = formulario.cpf.toString();
    let dataVisita: Date = new Date(formulario.dataVisita);
    let dataVisitaFormatada: string = DateField.dateToString(new Date(dataVisita), this.FORMATO_DATA_DDMMYYYY_BARRA);

    this.controleVisita.id = Number(formulario.codigo);
    this.controleVisita.fkIdFilial = Number(formulario.filial);
    this.controleVisita.tipoVisita = Number(formulario.tipoVisita);
    this.controleVisita.dataVisita = dataVisitaFormatada;

    if (formulario.horaInicialVisita != "") {
      this.controleVisita.horarioInicio = formulario.horaInicialVisita + ":59";
    } else {
      this.controleVisita.horarioInicio = "";
    }
    if (formulario.deslocamentoInicial != "") {
      this.controleVisita.horarioDeslocamentoInicial = formulario.deslocamentoInicial + ":59";
    } else {
      this.controleVisita.horarioDeslocamentoInicial = "";
    }
    if (formulario.intervaloIni != "") {
      this.controleVisita.intervaloInicio = formulario.intervaloIni + ":00";
    } else {
      this.controleVisita.intervaloInicio = "";
    }
    if (formulario.intervaloFim != "") {
      this.controleVisita.intervaloFim = formulario.intervaloFim + ":00";
    } else {
      this.controleVisita.intervaloFim = "";
    }
    if (formulario.deslocamentoFinal != "") {
      this.controleVisita.horarioDeslocamentoFinal = formulario.deslocamentoFinal + ":59";
    } else {
      this.controleVisita.horarioDeslocamentoFinal = "";
    }
    if (formulario.horaFimVisita != "") {
      this.controleVisita.horarioFinal = formulario.horaFimVisita + ":00";
    } else {
      this.controleVisita.horarioFinal = "";
    }

    let dataProximaVisita: Date = new Date(formularioAbas.dataProximaVisita);
    let dataProximaVisitaFormatada = (dataProximaVisita.getDate() > 9 ? dataProximaVisita.getDate() : "0" + dataProximaVisita.getDate()) + "/" + ((dataProximaVisita.getMonth() + 1) > 9 ? (dataProximaVisita.getMonth() + 1).toString() : '0' + (dataProximaVisita.getMonth() + 1).toString()) + "/" + dataProximaVisita.getFullYear();

    this.controleVisita.fkIdUsuario = formulario.tecnico;
    this.controleVisita.contato = formulario.contato;
    this.controleVisita.assunto = formulario.assunto;
    this.controleVisita.descricao = formularioAbas.descricao;
    this.controleVisita.tarefas = formularioAbas.tarefa;
    this.controleVisita.pendencias = formularioAbas.pendencia;
    this.controleVisita.dataProximaVisita = dataProximaVisitaFormatada;
    this.controleVisita.email = formulario.email;
    this.controleVisita.fkIdOrdemServico = formulario.ordemServico == '' ? 0 : Number(formulario.ordemServico);
    this.controleVisita.agendamentoTecnico = new Array();

    let agendamentoTecnicoTemporaria = new AgendamentoGeral();

    if (this.gerarAgendamentoDeslocamentoControleVisita) {
      agendamentoTecnicoTemporaria = this.criarAgendamentoDeslocamentoInicial();
      if (agendamentoTecnicoTemporaria != null) {
        this.controleVisita.agendamentoTecnico.push(agendamentoTecnicoTemporaria);
      }

      agendamentoTecnicoTemporaria = this.criarAgendamentoDeslocamentoFinal();
      if (agendamentoTecnicoTemporaria != null) {
        this.controleVisita.agendamentoTecnico.push(agendamentoTecnicoTemporaria);
      }
    }

    let codcliControleVisita: Parametro = this.parametro.find((parametro: Parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_CODCLI_CONTROLE_VISITA) || new Parametro();

    try {
      agendamentoTecnicoTemporaria = this.criarAgendamentoControleVisita();
    } catch (e) {
      console.error(e);
      await this._alertService.question("Não foi possível encontrar o cliente desejado.\nO Agendamento será feito para o cliente " + codcliControleVisita.valorParametro + ". Deseja continuar?", "Salvar com cliente padrão", this.confirmarSalvar());
      return;
    }

    if (!agendamentoTecnicoTemporaria) {
      this.controleVisita.agendamentoTecnico.push(agendamentoTecnicoTemporaria);
    }

    let resposta1: ControleVisitaRespostas = new ControleVisitaRespostas();
    let resposta3: ControleVisitaRespostas = new ControleVisitaRespostas();
    let resposta4: ControleVisitaRespostas = new ControleVisitaRespostas();
    let resposta7: ControleVisitaRespostas = new ControleVisitaRespostas();
    let resposta8: ControleVisitaRespostas = new ControleVisitaRespostas();
    let resposta9: ControleVisitaRespostas = new ControleVisitaRespostas();
    let resposta10: ControleVisitaRespostas = new ControleVisitaRespostas();

    this.controleVisita.checklistRespostas = new Array();

    resposta1.fkIdPergunta = this.idPergunta1;

    if (formularioAbas.backupSistema != null) {
      resposta1.resposta1 = formularioAbas.backupSistema.toString();
    }
    if (formularioAbas.dataUtimoBackupSistema != "") {
      let data: Date = new Date(formularioAbas.dataUtimoBackupSistema);
      resposta1.resposta2 = data.getFullYear() + "-" + ((data.getMonth() + 1) > 9 ? (data.getMonth() + 1).toString() : '0' + (data.getMonth() + 1).toString()) + "-" + (data.getDate() > 9 ? data.getDate() : "0" + data.getDate());
    }
    if (formularioAbas.nomePessoaBackupSistema != "") {
      resposta1.resposta3 = formularioAbas.nomePessoaBackupSistema;
    }
    this.controleVisita.checklistRespostas.push(resposta1);
    resposta10.fkIdPergunta = this.idPergunta10;
    if (formularioAbas.rbgPergunta10 != null) {
      resposta10.resposta1 = formularioAbas.rbgPergunta10.toString();
    }
    if (formularioAbas.dtDataPergunta10 != "") {
      let data: Date = new Date(formularioAbas.dtDataPergunta10);
      resposta10.resposta2 = data.getFullYear() + "-" + ((data.getMonth() + 1) > 9 ? (data.getMonth() + 1).toString() : '0' + (data.getMonth() + 1).toString()) + "-" + (data.getDate() > 9 ? data.getDate() : "0" + data.getDate());
    }
    if (formularioAbas.txtPessoaPergunta10 != "") {
      resposta10.resposta3 = formularioAbas.txtPessoaPergunta10;
    }
    this.controleVisita.checklistRespostas.push(resposta10);
    resposta8.fkIdPergunta = this.idPergunta8;
    if (formularioAbas.rbgPergunta8 != null) {
      resposta8.resposta1 = formularioAbas.rbgPergunta8.toString();
    }
    this.controleVisita.checklistRespostas.push(resposta8);
    resposta9.fkIdPergunta = this.idPergunta9;
    if (formularioAbas.backupRealizado != null && formularioAbas.rbgPergunta8 != "Não Utiliza") {
      resposta9.resposta1 = formularioAbas.backupRealizado.toString();
    }
    if (formularioAbas.dataUltimoBackup != "" && formularioAbas.rbgPergunta8 != "Não Utiliza") {
      let data: Date = new Date(formularioAbas.dataUltimoBackup);
      resposta9.resposta2 = data.getFullYear() + "-" + ((data.getMonth() + 1) > 9 ? (data.getMonth() + 1).toString() : '0' + (data.getMonth() + 1).toString()) + "-" + (data.getDate() > 9 ? data.getDate() : "0" + data.getDate());
    }
    this.controleVisita.checklistRespostas.push(resposta9);
    resposta3.fkIdPergunta = this.idPergunta3;
    if (formularioAbas.fechamento != null) {
      resposta3.resposta1 = formularioAbas.fechamento.toString();
    }
    this.controleVisita.checklistRespostas.push(resposta3);
    resposta4.fkIdPergunta = this.idPergunta4;
    if (formularioAbas.rbgPergunta4 != null) {
      resposta4.resposta1 = formularioAbas.rbgPergunta4.toString();
    }
    this.controleVisita.checklistRespostas.push(resposta4);
    resposta7.fkIdPergunta = this.idPergunta7;
    if (formularioAbas.clieneSGBI != null) {
      resposta7.resposta1 = formularioAbas.clieneSGBI.toString();
    }
    if (formularioAbas.dataUtimaImportacao != "") {
      let data: Date = new Date(formularioAbas.dataUtimaImportacao);
      resposta7.resposta2 = data.getFullYear() + "-" + ((data.getMonth() + 1) > 9 ? (data.getMonth() + 1).toString() : '0' + (data.getMonth() + 1).toString()) + "-" + (data.getDate() > 9 ? data.getDate() : "0" + data.getDate());
    }

    this.controleVisita.checklistRespostas.push(resposta7);
    this.bloquearSalvar = false;

    try {
      this.salvando = true
      let res = await this._controleVisitaService.salvar(this.controleVisita, this.usuario.departamento.id.toString());
      this.onResultSalvar(res);
    } catch (e: any) {
      console.error(e);

      this.bloquearSalvar = true;
      await this._alertService.message(AlertConst.TITLE_DEFAULT, e.message);
      this.salvando = false
      return;
    }
  }

  async confirmarSalvar() {
    try {
      let res = await this._controleVisitaService.salvar(this.controleVisita, this.usuario.departamento.id.toString())
      this.onResultSalvar(res);
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  async onResultSalvar(res: any) {
    await this._alertService.message("Atenção", "Salvo com Sucesso");
    this.carregarFormulario();
    this.dataAtualServidor();
    this.salvando = false

    if (this.formulario.controls['codigo'].value == 0) {
      this._alertService.questionDinamic(AlertConst.TITLE_WARNING, "Novo controle de visita cadastrado com sucesso!\n Deseja Imprimir Visita? ", "Sim", "Não", () => {
        window.open(environment.urlHost + "/relatorio/RelatorioControleVisita.php?id=" + res.data.body["id"], "_blank");
      }, () => { })
    } else {
      this._alertService.questionDinamic(AlertConst.TITLE_WARNING, "Controle de visita alterado com sucesso!\n Deseja Imprimir Visita? ", "Sim", "Não", () => {
        window.open(environment.urlHost + "/relatorio/RelatorioControleVisita.php?id=" + res.data.body["id"], "_blank");
      }, () => { })
    }

    this.visible = false;
  }

  criarAgendamentoDeslocamentoInicial(): AgendamentoGeral {
    let formulario = this.formulario.value;

    let agendamentoTecnico: AgendamentoGeral = new AgendamentoGeral();
    if (this.tecnicoSelecionado.departamento.id == this.atividadeAgendamentoControleVisita.fkIdWebDepartamento) {
      if (formulario.deslocamentoInicial != "" && formulario.horaInicialVisita != "") {

        let dataVisita: Date = new Date(formulario.dataVisita);
        let dataVisitaFormatada: String = DateField.dateToString(new Date(dataVisita), this.FORMATO_DATA_DDMMYYYY_BARRA);

        agendamentoTecnico = new AgendamentoGeral();
        agendamentoTecnico.fkIdTecnico = this.tecnicoSelecionado.fkIdVendedor;
        agendamentoTecnico.dataInicio = dataVisitaFormatada + " " + formulario.deslocamentoInicial + ":01";
        agendamentoTecnico.horaInicio = formulario.deslocamentoInicial + ":01";

        agendamentoTecnico.descricao = formulario.assunto;

        agendamentoTecnico.atividadeGeral = this.tipoAgendamentoTecnicoDeslocamento;

        agendamentoTecnico.dataFim = dataVisitaFormatada + " " + formulario.horaInicialVisita + ":00";
        agendamentoTecnico.horaFim = formulario.horaInicialVisita + ":00";
        agendamentoTecnico.tempo = 0;

        agendamentoTecnico.agendadoPor = this.usuario.tabven.nome;
        agendamentoTecnico.diasSemana = [];
        agendamentoTecnico.tipo = AgendamentoGeral.REALIZADO;
        agendamentoTecnico.eDeslocamento = true;

        if (this.codigoCliente != 0) {
          agendamentoTecnico.fkCodcliCadcli = Number(this.codigoCliente);
        } else {
          agendamentoTecnico.fkCodcliCadcli = 0;
        }
      }
    }
    return agendamentoTecnico;
  }

  criarAgendamentoControleVisita(): AgendamentoGeral {
    let formulario = this.formulario.value;
    let agendamentoTecnico: AgendamentoGeral = new AgendamentoGeral();
    if (this.tecnicoSelecionado.departamento.id == this.atividadeAgendamentoControleVisita.fkIdWebDepartamento) {
      agendamentoTecnico = new AgendamentoGeral();

      let dataVisita: Date = new Date(formulario.dataVisita);
      let dataVisitaFormatada: String = DateField.dateToString(new Date(dataVisita), this.FORMATO_DATA_DDMMYYYY_BARRA);

      agendamentoTecnico.fkIdTecnico = this.tecnicoSelecionado.fkIdVendedor;
      agendamentoTecnico.dataInicio = dataVisitaFormatada + " " + formulario.horaInicialVisita + ":01";
      agendamentoTecnico.horaInicio = formulario.horaInicialVisita + ":01";

      if (formulario.intervaloIni != "") {
        agendamentoTecnico.intervaloInicio = formulario.intervaloIni + ":00";
        agendamentoTecnico.intervaloFim = formulario.intervaloFim + ":01";
      }

      agendamentoTecnico.descricao = formulario.assunto;
      agendamentoTecnico.atividadeGeral = this.atividadeAgendamentoControleVisita;
      agendamentoTecnico.dataFim = dataVisitaFormatada + " " + formulario.horaFimVisita + ":00";
      agendamentoTecnico.horaFim = formulario.horaFimVisita + ":00";

      agendamentoTecnico.tempo = 0;

      agendamentoTecnico.agendadoPor = this.usuario.tabven.nome;
      agendamentoTecnico.diasSemana = [];
      agendamentoTecnico.tipo = AgendamentoGeral.REALIZADO;

      if (this.codigoCliente != 0) {
        agendamentoTecnico.fkCodcliCadcli = Number(this.codigoCliente);
      } else {
        agendamentoTecnico.fkCodcliCadcli = 0;
      }
    }
    return agendamentoTecnico;
  }

  criarAgendamentoDeslocamentoFinal(): AgendamentoGeral {
    let formulario = this.formulario.value;
    let agendamentoTecnico: AgendamentoGeral = new AgendamentoGeral();

    if (this.tecnicoSelecionado.departamento.id == this.atividadeAgendamentoControleVisita.fkIdWebDepartamento) {
      if (formulario.deslocamentoFinal != "" && formulario.horaFimlVisita != "") {

        let dataVisita: Date = new Date(formulario.dataVisita);
        let dataVisitaFormatada: String = DateField.dateToString(new Date(dataVisita), this.FORMATO_DATA_DDMMYYYY_BARRA);

        agendamentoTecnico = new AgendamentoGeral();
        agendamentoTecnico.fkIdTecnico = this.tecnicoSelecionado.fkIdVendedor;
        agendamentoTecnico.dataInicio = dataVisitaFormatada + " " + formulario.horaFimVisita + ":01";
        agendamentoTecnico.horaInicio = formulario.horaFimVisita + ":01";

        agendamentoTecnico.descricao = formulario.assunto;
        agendamentoTecnico.atividadeGeral = this.tipoAgendamentoTecnicoDeslocamento;

        agendamentoTecnico.dataFim = dataVisitaFormatada + " " + formulario.deslocamentoFinal + ":00";
        agendamentoTecnico.horaFim = formulario.deslocamentoFinal + ":00";
        agendamentoTecnico.tempo = 0; // a ser calculado no banco

        agendamentoTecnico.agendadoPor = this.usuario.tabven.nome;
        agendamentoTecnico.diasSemana = [];
        agendamentoTecnico.tipo = AgendamentoGeral.REALIZADO;
        agendamentoTecnico.eDeslocamento = true;

        if (this.codigoCliente != 0) {
          agendamentoTecnico.fkCodcliCadcli = Number(this.codigoCliente);
        } else {
          agendamentoTecnico.fkCodcliCadcli = 0;
        }
      }
    }
    return agendamentoTecnico;
  }

  async localizarAgendamento() {
    let idAgendamentoControleVisita = 0;
    let parametro: Parametro = this.parametro.find((parametro: Parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CONTROLE_VISITA) || new Parametro();

    idAgendamentoControleVisita = Number(parametro.valorParametro);

    if (idAgendamentoControleVisita == 0) {
      return;
    }

    try {
      let res = await this._atividadeGeralService.localizar(idAgendamentoControleVisita);
      if (res != null) {
        this.atividadeAgendamentoControleVisita = Object.assign(new AtividadeGeral(), res.data.body);
      }
      else {
        await this._alertService.message("Falta de Parâmetro", "O parâmetro Agendamento Controle de Visita não está definido para o seu Departamento. Defina no menu Sistema >> Parâmetros.");
        this.closed();
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  async localizarTipoAgendamentoDeslocamentoInicialFinal() {
    let idAgendamentoDeslocamentoControleVisita = 0;
    let parametro: Parametro = this.parametro.find((parametro: Parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_DESLOCAMENTO_CONTROLE_VISITA) || new Parametro();
    idAgendamentoDeslocamentoControleVisita = Number(parametro.valorParametro);
    if (idAgendamentoDeslocamentoControleVisita == 0) {
      return;
    }
    this.gerarAgendamentoDeslocamentoControleVisita = true;
    try {
      let res = await this._atividadeGeralService.localizar(idAgendamentoDeslocamentoControleVisita);
      if (res != null) {
        this.tipoAgendamentoTecnicoDeslocamento = Object.assign(new AtividadeGeral(), res.data.body);
      }
    } catch (e: any) {
      console.error(e)
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  async listarPerguntasChecklist() {
    try {
      let res = await this._controleVisitaService.listarPerguntasChecklist();
      let arrayPerguntas: Array<any> = Object.assign(new Array(), res.data.body);
      let ordem: number = 0;
      let ehUsado: boolean = true;

      arrayPerguntas.forEach(perguntas => {
        ordem = perguntas.ordem;
        ehUsado = perguntas.ehUsado;
        if (ordem == 1 && ehUsado) {
          this.idPergunta1 = perguntas.id;
          this.pergunta1 = perguntas.descricao;
        } else if (ordem == 3 && ehUsado) {
          this.idPergunta3 = perguntas.id;
          this.pergunta3 = perguntas.descricao;
        } else if (ordem == 4 && ehUsado) {
          this.idPergunta4 = perguntas.id;
          this.pergunta4 = perguntas.descricao;
        }
        else if (ordem == 7 && ehUsado) {
          this.idPergunta7 = perguntas.id;
          this.pergunta7 = perguntas.descricao;
        } else if (ordem == 8 && ehUsado) {
          this.idPergunta8 = perguntas.id;
          this.pergunta8 = perguntas.descricao;
        } else if (ordem == 9 && ehUsado) {
          this.idPergunta9 = perguntas.id;
          this.pergunta9 = perguntas.descricao;
        }
        else if (ordem == 10 && ehUsado) {
          this.idPergunta10 = perguntas.id;
          this.pergunta10 = perguntas.descricao;
        }
      });


    } catch (e: any) {
      console.error(e)
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);

    }
  }

  mostrarPerguntaEsconder(event: any) {
    this.vbPergunta9 = false;
    if (event == "Manager" || event == "SGDFe") {
      this.vbPergunta9 = true;
    }
  }

  mudaAbaSelecionada(aba: string) {
    this.abaSelecionada = aba + this.codigoPesquisa.toString()
  }

  async alterarRegistro(id: number) {
    this.abaSelecionada = "cvDescricao" + this.codigoPesquisa
    this.codigoPesquisa = id;

    if (this.apenasVisualizar) {
      this.formulario.disable();
      this.formularioAbas.disable();
      this.btnSalvarEditar = false;
    } else {
      this.btnSalvarEditar = true;
      this.formulario.enable();
      this.formularioAbas.enable();
    }
    this.localizarPesquisa()
  }

  async localizarPesquisa() {
    try {
      let res = await this._controleVisitaService.localizar(this.codigoPesquisa);
      this.onResultLocalizar(res);
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  atribuirMascaraCPF() {
    let codigoCNPJCPF: String = this.controleVisita.cpfCnpj.toString();
    if (codigoCNPJCPF) {
      if (codigoCNPJCPF.length == 14) {
        return FunctionsUtil.formataCnpj(codigoCNPJCPF);
      } else if (codigoCNPJCPF.length == 11) {
        return FunctionsUtil.formataCpf(codigoCNPJCPF);
      } else {
        return codigoCNPJCPF;
      }
    } else {
      return "";
    }
  }

  onResultLocalizar(event: any) {
    if (event != null) {
      this.controleVisita = Object.assign(new ControleVisita(), event.data.body);
      this.cpfCnpjAtual = this.controleVisita.cpfCnpj;
      this.formulario.controls['codigo'].setValue(this.controleVisita.id);
      this.formulario.controls['filial'].setValue(this.controleVisita.fkIdFilial.toString());
      this.formulario.controls['tipoVisita'].setValue(this.controleVisita.tipoVisita.toString());
      this.formulario.controls['tecnico'].setValue(this.controleVisita.fkIdUsuario.toString());
      let formulario = this.formulario.value;
      this.formulario.controls['cpf'].setValue(this.controleVisita.cpfCnpj.toString());
      let data: Date = new Date(this.controleVisita.dataVisita.toString());
      this.formulario.controls['dataVisita'].setValue(data.getFullYear() + "-" + ((data.getMonth() + 1) > 9 ? (data.getMonth() + 1).toString() : '0' + (data.getMonth() + 1).toString()) + "-" + (data.getDate() > 9 ? data.getDate() : "0" + data.getDate()));

      if (this.controleVisita.horarioDeslocamentoInicial == null) {
        this.formulario.controls['deslocamentoInicial'].setValue("");
      } else {
        this.formulario.controls['deslocamentoInicial'].setValue(this.controleVisita.horarioDeslocamentoInicial.slice(0, 5));
      }
      if (this.controleVisita.horarioInicio == null) {
        this.formulario.controls['horaInicialVisita'].setValue("");
      } else {
        this.formulario.controls['horaInicialVisita'].setValue(this.controleVisita.horarioInicio.slice(0, 5));
      }
      if (this.controleVisita.intervaloInicio) {
        this.formulario.controls['intervaloIni'].setValue(this.controleVisita.intervaloInicio.slice(0, 5));
        this.formulario.controls['intervaloFim'].setValue(this.controleVisita.intervaloFim.slice(0, 5));
      }
      if (this.controleVisita.horarioFinal == null) {
        this.formulario.controls['horaFimVisita'].setValue("");
      } else {
        this.formulario.controls['horaFimVisita'].setValue(this.controleVisita.horarioFinal.slice(0, 5));
      }
      if (this.controleVisita.horarioDeslocamentoFinal == null) {
        this.formulario.controls['deslocamentoFinal'].setValue("");
      } else {
        this.formulario.controls['deslocamentoFinal'].setValue(this.controleVisita.horarioDeslocamentoFinal.slice(0, 5));
      }
      this.formulario.controls['contato'].setValue(this.controleVisita.contato);
      this.formulario.controls['email'].setValue(this.controleVisita.email);
      this.formulario.controls['assunto'].setValue(this.controleVisita.assunto);
      this.formularioAbas.controls['descricao'].setValue(this.controleVisita.descricao);
      this.formularioAbas.controls['pendencia'].setValue(this.controleVisita.pendencias);
      this.formularioAbas.controls['tarefa'].setValue(this.controleVisita.tarefas);
      this.formulario.controls['ordemServico'].setValue(this.controleVisita.fkIdOrdemServico ? this.controleVisita.fkIdOrdemServico.toString() : "");

      this.verificaEscolhaTipo();

      this.localizarChecklistResposta(Number(formulario.codigo));

      if (formulario.cpf) {
        this.pesquisaCnpjCpf();
      }
    }
  }

  async localizarChecklistResposta(idControleVisita: number) {
    try {
      let res = await this._controleVisitaService.localizarChecklistResposta(idControleVisita);
      this.onResultLocalizarChecklistResposta(res);
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  onResultLocalizarChecklistResposta(event: any) {
    let arrayResposta: Array<any>;
    arrayResposta = Object.assign(new Array, event.data.body);
    arrayResposta.forEach(resposta => {
      switch (Number(resposta.ordem)) {
        case 1:
          this.formularioAbas.controls['backupSistema'].setValue(resposta.resposta1)
          this.formularioAbas.controls['dataUtimoBackupSistema'].setValue(resposta.resposta2)
          this.formularioAbas.controls['nomePessoaBackupSistema'].setValue(resposta.resposta3)
          break;
        case 3:
          this.formularioAbas.controls['fechamento'].setValue(resposta.resposta1)
          break;
        case 4:
          this.formularioAbas.controls['rbgPergunta4'].setValue(resposta.resposta1)
          break;
        case 7:
          this.formularioAbas.controls['clieneSGBI'].setValue(resposta.resposta1)
          this.formularioAbas.controls['dataUtimaImportacao'].setValue(resposta.resposta2)
          break;
        case 8:
          this.formularioAbas.controls['rbgPergunta8'].setValue(resposta.resposta1)
          break;
        case 9:
          this.formularioAbas.controls['backupRealizado'].setValue(resposta.resposta1)
          this.formularioAbas.controls['dataUltimoBackup'].setValue(resposta.resposta2)
          break;
        case 10:
          this.formularioAbas.controls['rbgPergunta10'].setValue(resposta.resposta1)
          this.formularioAbas.controls['dtDataPergunta10'].setValue(resposta.resposta2)
          this.formularioAbas.controls['txtPessoaPergunta10'].setValue(resposta.resposta3)
          break;
      }
    });
  }

  resultadoBuscaCliente(cliente: Cliente) {
    this.codigoCliente = cliente.cadcli.codcli10;
    this.codigoSgscli = cliente.sgscli.empresa;
    this.clienteTreinamento = new Cliente();
    if (!this.IsCPF(this.cpfCnpjAtual.toString())) {
      this.clienteTreinamento = cliente;
    }
    this.formulario.controls['cpf'].setValue(cliente.cadcli.cgccpf10.toString());
    return true;
  }

  async pesquisaCnpjCpf() {
    let filtros = new Array<Filtro>();
    let cpf: Filtro;

    try {
      cpf = new Filtro(FiltroConst.CLIENTE_PESQUISA_CNPJ_CPF, this.cpfCnpjAtual.toString());
      filtros.push(cpf);

      let res = await this._clienteService.listar(filtros);
      let cliente = Object.assign(new Cliente(), res.data.body);
      this.cliente = cliente[0];
      this.formulario.controls['cpf'].setValue(cliente[0].cadcli.cgccpf10);

      this.resultadoBuscaCliente(this.cliente);
    } catch (e) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, "Cliente não encontrado");
    }
  }

  async pesquisaCpfCnpj() {
    let open: boolean = true;
    let filtro = [];
    if (this.formulario.value.cpf != '') {
      try {
        filtro.push(new Filtro(FiltroConst.CLIENTE_PESQUISA_CNPJ_CPF, this.formulario.value.cpf));
        let res = await this._clienteService.listar(filtro, 2);
        if (AmfUtil.validarResponse(res)) {
          if (res.data.body.length === 1 && res.data.body[0].cadcli.cgccpf10 === this.formulario.value.cpf) {
            open = false;
          }
        }
      } catch (e: any) {
        console.error(e);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
      }
    }
    if (open) {
      this.modalListacemClientePesquisa.textoFiltro = this.formulario.value.cpf.replace(/[^0-9]/g, '');
      this.modalListacemClientePesquisa.filtroSelecionado = FiltroConst.CLIENTE_PESQUISA_CNPJ_CPF;
      this.modalListacemClientePesquisa.open();
      open = true;
    } else {
      this.formulario.controls['dataVisita'].markAsTouched()
    }
  }

  validateCnpjCpf() {
    this.formulario.controls['cpf'].setValue(this.modalListacemClientePesquisa.afterBuscar.cadcli.cgccpf10);
    this.cpfCnpjAtual = this.modalListacemClientePesquisa.afterBuscar.cadcli.cgccpf10;
    this.codigoCliente = this.modalListacemClientePesquisa.afterBuscar.cadcli.codcli10;
    this.codigoSgscli = this.modalListacemClientePesquisa.afterBuscar.sgscli.empresa;
    this.cpfcnpjHTML.nativeElement.focus();
  }

  txtCPF_CNPJ_keyUpHandler() {
    let formulario = this.formulario.value;
    if (formulario.cpf != "" || formulario.cpf != null) {
      this.pesquisaCnpjCpf();
    }
  }

  abrirOrdemServico() {
    this._notificationService.warning(AlertConst.TITLE_WARNING, "Tela em Desenvolvimento");
  }

  visualizarOS() {
    this._homeComponent.openOrdemServico(this.formulario.controls['ordemServico'].value, false, true);
  }

  txtOrdemServico_enter(): void {
    let formulario = this.formulario.value;
    if (StringUtil.trim(formulario.ordemServico).length == 0) {
      return;
    }
    this.localizarOrdemServico();
  }

  async localizarOrdemServico() {
    let formulario = this.formulario.value;
    if (formulario.ordemServico.length < 6) {
      await this._alertService.message("** ATENÇÃO **", "Ordem de Serviço inválida!");
      return;
    }

    try {
      await this._ordemServicoService.localizar(formulario.ordemServico);
      this.salvar();
      return;

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Ordem de servico não cadastrada!");
    }

  }

  async listarControleDeVisitas() {
    this.carregandoControleVisita = true;
    let formulario = this.formulario.value;
    let formularioAbas = this.formularioAbas.value;
    if (this.codigoCliente <= 0) {
      await this._alertService.message("Atenção", "Selecione um cliente!");
      this.carregandoOrdemServico = false;
      return;
    }

    let filtros: Array<any> = new Array();
    let filtroDataDe: Filtro;
    let filtroDataAte: Filtro;
    let filtroCodigoCliente: Filtro;

    filtroCodigoCliente = new Filtro(FiltroConst.CONTROLE_VISITA_CODIGO_CLIENTE, this.codigoCliente.toString());
    filtros.push(filtroCodigoCliente);

    if (formularioAbas.dataDeControle != "") {
      let data = new Date(formularioAbas.dataDeControle);
      let dataFormat = data.getFullYear() + "-" + (data.getMonth() + 1 > 9 ? (data.getMonth() + 1).toString() : "0" + (data.getMonth() + 1).toString()) + "-" + (data.getDate() > 9 ? data.getDate() : "0" + data.getDate());
      filtroDataDe = new Filtro(FiltroConst.CONTROLE_VISITA_DATA_DE, dataFormat);
      filtros.push(filtroDataDe);
    }

    if (formularioAbas.dataAteControle != "") {
      let data = new Date(formularioAbas.dataAteControle);
      let dataFormat = data.getFullYear() + "-" + (data.getMonth() + 1 > 9 ? (data.getMonth() + 1).toString() : "0" + (data.getMonth() + 1).toString()) + "-" + (data.getDate() > 9 ? data.getDate() : "0" + data.getDate());
      filtroDataAte = new Filtro(FiltroConst.CONTROLE_VISITA_DATA_ATE, dataFormat);
      filtros.push(filtroDataAte);
    }
    try {
      let res = await this._controleVisitaService.listar(filtros);
      this.carregandoControleVisita = false;
      if (AmfUtil.validarResponse(res)) {
        this._rows_controle_visita = res.data.body.map((row: any) => Object.assign(ControleVisita.getInstance(), row));
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
      this.carregandoControleVisita = false;
    }
  }

  visualizaControleVisita(row: any) {
    this._homeComponent.openControleVisita(row.id, true)
  }

  alterarControleVisita(row: any) {
    this._homeComponent.openControleVisita(row.id)
  }

  async excluirControleVisita(row: any) {
    await this._alertService.question("Atenção", "Deseja excluir o Controle de Visita " + row + "?", () => this.excluirVisita(row));
  }

  async excluirVisita(row: any) {
    try {
      await this._controleVisitaService.excluir(row);
      this._notificationService.success(NotificationConst.TITLE_SUCCESS, 'Excluido com sucesso!');
      this.listarControleDeVisitas();
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }

  }

  imprimirControleVisita(row: any) {
    let link = environment.urlHost + "/relatorio/RelatorioControleVisita.php?id=" + row.id;
    window.open(link);
  }

  async listarOrdemServico() {
    this.carregandoOrdemServico = true;

    let formularioAbas = this.formularioAbas.value;

    if (this.codigoCliente <= 0) {
      await this._alertService.message("Atenção", "Selecione um cliente!")
      this.carregandoOrdemServico = false;
      return;
    }

    let filtros: Array<any> = new Array();
    let filtroDataDe: Filtro;
    let filtroDataAte: Filtro;
    let filtroStatus: Filtro;
    let status: String;
    this._rows_ordem_servico = new Array<OrdemServico>();

    filtros.push(new Filtro(FiltroConst.ORDEM_SERVICO_CODIGO_SGSCLI, this.codigoSgscli.toString()));

    if (formularioAbas.dataDeOs != "") {
      let data = new Date(formularioAbas.dataDeOs);
      let dataFormat = data.getFullYear() + "-" + (data.getMonth() + 1 > 9 ? (data.getMonth() + 1).toString() : "0" + (data.getMonth() + 1).toString()) + "-" + (data.getDate() > 9 ? data.getDate() : "0" + data.getDate());
      filtroDataDe = new Filtro(FiltroConst.ORDEM_SERVICO_DATA_DE, dataFormat);
      filtros.push(filtroDataDe);
    }

    if (formularioAbas.dataAteOs != "") {
      let data = new Date(formularioAbas.dataAteOs);
      let dataFormat = data.getFullYear() + "-" + (data.getMonth() + 1 > 9 ? (data.getMonth() + 1).toString() : "0" + (data.getMonth() + 1).toString()) + "-" + (data.getDate() > 9 ? data.getDate() : "0" + data.getDate());
      filtroDataAte = new Filtro(FiltroConst.ORDEM_SERVICO_DATA_ATE, dataFormat);
      filtros.push(filtroDataAte);
    }

    if (formularioAbas.filtroOs == "TODAS_ABERTAS") {
      status = 'null';
    } else if (formularioAbas.filtroOs == "TODAS_FECHADAS") {
      status = 'not null';
    } else {
      status = '';
    }
    filtroStatus = new Filtro(FiltroConst.ORDEM_SERVICO_STATUS, status.toString());
    filtros.push(filtroStatus);
    try {
      let res = await this._ordemServicoService.listar(filtros, 20);
      this.carregandoOrdemServico = false;
      this._rows_ordem_servico = res.data.body.map((row: any) => Object.assign(OrdemServico.getInstance(), row));
    } catch (e: any) {
      this.carregandoOrdemServico = false;
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async listarTreinamentos(limite: number) {
    let formularioAbas = this.formularioAbas.value;

    if (this.codigoCliente <= 0) {
      await this._alertService.message("Atenção", "Selecione um cliente!");
      this.carregandoOrdemServico = false;
      return;
    }

    let filtros: Array<any> = new Array();
    let filtroGeral: Filtro;

    if (!this.IsCPF(this.cpfCnpjAtual.toString())) {
      filtroGeral = new Filtro(FiltroConst.TREINAMENTO_CNPJ, this.cpfCnpjAtual.toString());
      filtros.push(filtroGeral);
    } else {
      await this._alertService.message("Atenção", "Não é posível fazer uma pesquisa por CPF!");
      return;
    }
    if (formularioAbas.dataDeTreinamento != "") {
      filtros.push(new Filtro(FiltroConst.TREINAMENTO_DATA_DE, formularioAbas.dataDeTreinamento));
    }
    if (formularioAbas.dataAteTreinamento) {
      filtros.push(new Filtro(FiltroConst.TREINAMENTO_DATA_ATE, formularioAbas.dataAteTreinamento));
    }
    try {
      let res = await this._treinamentoService.listar(filtros);
      this._rows_treinamento = Object.assign(new Array, res.data.body);
    } catch (e: any) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  cadastrarNovoTreinamento() {
    this._notificationService.error(AlertConst.TITLE_WARNING, "Tela em Desenvolvimento");
  }


  IsCPF(cpf: string) {
    if (cpf.length <= 11) {
      return true
    } else {
      return false
    }
  }

  verificaEscolhaTipo() {
    let formulario = this.formulario.value;
    if (formulario.tipoVisita == null) {
      return;
    }

    let tipo = formulario.tipoVisita.substr(3);
    if (tipo === "C") {
      this.tipoVisita = true;
    } else if (tipo === "T") {
      this.tipoVisita = false;
    }
    else {
      this.tipoVisita = false;
    }
  }

  carregarFormulario() {

    this.formulario = new FormGroup({
      codigo: new FormControl(0, Validators.required),
      filial: new FormControl('', Validators.required),
      tipoVisita: new FormControl('', Validators.required),
      tecnico: new FormControl('', Validators.required),
      cpf: new FormControl('', Validators.required),
      dataVisita: new FormControl('', Validators.required),
      deslocamentoInicial: new FormControl('', Validators.required),
      horaInicialVisita: new FormControl('', Validators.required),
      intervaloIni: new FormControl('', Validators.required),
      intervaloFim: new FormControl('', Validators.required),
      horaFimVisita: new FormControl('', Validators.required),
      deslocamentoFinal: new FormControl('', Validators.required),
      contato: new FormControl('', Validators.required),
      email: new FormControl('', Validators.required),
      assunto: new FormControl('', Validators.required),
      ordemServico: new FormControl('', Validators.required),
    });

    this.formularioAbas = new FormGroup({
      descricao: new FormControl('', Validators.required),
      dataProximaVisita: new FormControl('', Validators.required),
      pendencia: new FormControl('', Validators.required),
      tarefa: new FormControl('', Validators.required),
      // ---
      filtroOs: new FormControl('', Validators.required),
      dataDeOs: new FormControl('', Validators.required),
      dataAteOs: new FormControl('', Validators.required),
      // ---
      dataDeControle: new FormControl('', Validators.required),
      dataAteControle: new FormControl('', Validators.required),
      // ---
      dataDeTreinamento: new FormControl('', Validators.required),
      dataAteTreinamento: new FormControl('', Validators.required),

      // ---
      backupSistema: new FormControl('', Validators.required),
      dataUtimoBackupSistema: new FormControl('', Validators.required),
      nomePessoaBackupSistema: new FormControl('', Validators.required),
      // ---
      rbgPergunta10: new FormControl('', Validators.required),
      dtDataPergunta10: new FormControl('', Validators.required),
      txtPessoaPergunta10: new FormControl('', Validators.required),
      //---
      backupServidor: new FormControl('', Validators.required),
      dataUtimoBackupServidor: new FormControl('', Validators.required),
      nomePessoaBackupServidor: new FormControl('', Validators.required),
      // ---
      rbgPergunta8: new FormControl('', Validators.required),
      // ---
      backupRealizado: new FormControl('', Validators.required),
      dataUltimoBackup: new FormControl('', Validators.required),
      // ---
      fechamento: new FormControl('', Validators.required),
      // ---
      rbgPergunta4: new FormControl('', Validators.required),
      // ---
      sincronizacao: new FormControl('', Validators.required),
      // ---
      clieneSGBI: new FormControl('', Validators.required),
      dataUtimaImportacao: new FormControl('', Validators.required),

    })
  }

  changeUtilizaManage(event: any) {
    if (event == 'Não Utiliza') {
      this.manager = false;
    } else {
      this.manager = true;
    }
  }

  changeTipovisita(event: string) {
    let tipo = event.substring(3);
    if (tipo === "1" || tipo === "2") {
      this.tipoVisita = true;
    } else {
      this.tipoVisita = false;
    }
  }

  editar() {
    this.btnSalvarEditar = true;
    this.apenasVisualizar = false;
    this.formulario.enable();
    this.formularioAbas.enable();
  }

  alterarRegistro_dbClick(row: any) {
    this._notificationService.warning(AlertConst.TITLE_WARNING, "Tela em Desenvolvimento");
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
