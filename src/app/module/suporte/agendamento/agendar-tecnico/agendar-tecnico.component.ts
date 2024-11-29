import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TabVenService } from 'src/app/service/sgps/tabven.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { AtividadeGeralService } from 'src/app/service/web/atividade-geral.service';
import { AgendamentoGeralSuporteService } from 'src/app/service/web/agendamento-geral-suporte.service';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { AgendamentoGeral } from 'src/app/model/web/agendamento-geral';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ObjetoUtil } from 'src/app/service/util/objeto-util';
import { AtividadeGeral } from 'src/app/model/web/atividade-geral';
import { Usuario } from 'src/app/model/web/usuario';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { AmfUtil } from 'src/app/util/amf-util';

import { NotificationConst } from 'src/app/const/notification-const';
import { DateField } from 'src/app/util/date-field-util';
import { AlertConst } from 'src/app/const/alert-const';
import { UsuarioEquipe } from 'src/app/model/web/usuario-equipe';
import { ModalDiasComponent } from '../modal-dias/modal-dias.component';
import { HomeComponent } from 'src/app/component/home/home.component';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { Parametro } from 'src/app/model/web/parametro';
import { ParametroConst } from 'src/app/const/parametro-const';
import { NgSelectComponent } from '@ng-select/ng-select';
import { StringUtil } from 'src/app/util/string-util';
import { Option } from 'src/app/model/shared/option';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-agendar-tecnico',
  templateUrl: './agendar-tecnico.component.html',
  styleUrls: ['./agendar-tecnico.component.scss']
})
export class AgendarTecnicoComponent {
  @ViewChild('modalDias') modalDias!: ModalDiasComponent;

  @ViewChild("dataInicioHTML", { static: false }) dataInicioHTML!: ElementRef;
  @ViewChild("dataFimHTML", { static: false }) dataFimHTML!: ElementRef;
  @ViewChild("horaInicioHTML", { static: false }) horaInicioHTML!: ElementRef;
  @ViewChild("intervaloInicioHTML", { static: false }) intervaloInicioHTML!: ElementRef;
  @ViewChild("intervaloFimHTML", { static: false }) intervaloFimHTML!: ElementRef;
  @ViewChild("horaFimHTML", { static: false }) horaFimHTML!: ElementRef;
  @ViewChild("ticketHTML", { static: false }) ticketHTML!: ElementRef;
  @ViewChild("descricaoHTML", { static: false }) descricaoHTML!: ElementRef;

  @ViewChild('fkIdTecnico') fkIdTecnico!: NgSelectComponent;
  @ViewChild('atividadeGeral') atividadeGeral!: NgSelectComponent;

  formulario!: FormGroup;

  private _usuario = new Usuario;
  dataAtual = new Date;

  tecnicosSelectOptions = new Array();
  tecnicos = new Array();

  atividadesSelectOptions = new Array();
  atividadeSelecionada = new AtividadeGeral();
  atividades = new Array();

  agendamentoDia = new Array();
  arrayDiasSemanasSelecionados = new Array();

  visualizar: boolean = true;
  prospeccaoValidado: boolean = false;
  controleVisitaValido: boolean = false;
  abriuTelaDiasSemana: boolean = false;
  visible: boolean = false;
  editando: boolean = false;
  btnFinalizar: boolean = false;

  numeroDaProspeccao: string = "";
  numeroProspeccaoValido: string = "";

  HoraAtual: string = "";
  lblDias: string = "";
  titulo: string = "Agendamento Técnico"
  horaAtual: string = ""
  agendamentoGeral = new AgendamentoGeral();
  cardName: string = 'agendar-tecnico';
  isModalOpen: boolean = false;

  selectAtivida: AtividadeGeral = new AtividadeGeral();

  _parametro: Parametro[] = []

  constructor(private _usuarioStorage: UsuarioStorageService,
    private _tabvemService: TabVenService,
    private _atividadeGeral: AtividadeGeralService,
    private _agendamentoGeralSuporte: AgendamentoGeralSuporteService,
    private _utilitarioService: UtilitarioService,
    private _alertService: AlertService,
    private _notificationService: NotificationService,
    private _homeComponent: HomeComponent,
    private _usuarioService: UsuarioService,
    _parametroStorageServe: ParametroStorageService,
    private _cardManagerService: CardmanagerService) {

    this._parametro = _parametroStorageServe.get();
    this.carregaFormulario();
  }

  async open(idUsuario?: number) {
    this._usuario = Object.assign(new Usuario(), this._usuarioStorage.get());

    if(idUsuario){
      await this.localizarTecnico(idUsuario)
    }

    this.carregaFormulario();
    this.carregarDataAtualServidor();
    this.carregarTecnicos();
    this.visible = true
  }

  async localizarTecnico(idUsuario: number){
    try {
      let res = await this._usuarioService.localizar(idUsuario);
      this._usuario = Object.assign(new Usuario(), res.data.body);
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, e.message);
    }
  }

  async carregarTecnicos() {
    try {
      let filtros = new Array<Filtro>();
      let filtro: Filtro;

      filtro = new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, "null");
      filtros.push(filtro);

      let res = await this._tabvemService.listarAtivo(filtros);
      if (AmfUtil.validarResponse(res)) {
        let tecnicosResult = res.data.body;
        this.tecnicos = tecnicosResult;
        this.tecnicosSelectOptions = tecnicosResult.map((tecnico: any) => new Option(`${tecnico.codigo} - ${tecnico.nome}`, tecnico.codigo));

        this.tecnico_change();
      }

    } catch (e: any) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async carregarAtividasGeral() {
    let filtros = new Array<Filtro>();
    let fkIdDepartamento;
    let formulario = this.formulario.value;

    if (this.tecnicos) {
      this.tecnicos.forEach(tecnico => {
        if (tecnico.codigo == formulario.fkIdTecnico) {
          fkIdDepartamento = tecnico.fkIdDepartamento;
          return;
        }
      });
    }

    filtros.push(new Filtro(FiltroConst.TIPO_AGENDAMENTO_TECNICO_DATA_INATIVACAO_NULL));
    filtros.push(new Filtro(FiltroConst.TIPO_AGENDAMENTO_TECNICO_FKIDDEPARTAMENTO, fkIdDepartamento));

    try {

      let res = await this._atividadeGeral.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        let atividadesResult = res.data.body;
        this.atividades = atividadesResult;
        this.atividadesSelectOptions = atividadesResult.map((atividade: any) => new Option(`${atividade.nome}`, atividade.id));
      }

    } catch (e: any) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  carregarAgendamentoDoDiaChange(event: any) {
    if (event.target.value) {
      this.carregarAgendamentoDoDia(event.target.value)
    }
  }

  async carregarAgendamentoDoDia(data = "") {
    let filtros = new Array<Filtro>();
    let filtroIntervalo: Array<any> = new Array;
    let filtro: Filtro;

    filtroIntervalo.push(data + " 00:00");
    filtroIntervalo.push(data + " 23:59");
    filtroIntervalo.push(data + " 00:00");
    filtroIntervalo.push(data + " 23:59");

    filtro = new Filtro(FiltroConst.AGENDAMENTO_TECNICO_FK_ID_TECNICO, this.formulario.controls['fkIdTecnico'].value);
    let filtroDataIntervalor: Filtro = new Filtro(FiltroConst.AGENDAMENTO_TECNICO_INTERVALO, filtroIntervalo.toString().replace(/,/gi, FiltroConst.SEPARADOR_VALORES_FILTRO));

    filtros.push(filtro);
    filtros.push(filtroDataIntervalor);

    try {
      let res = await this._agendamentoGeralSuporte.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.agendamentoDia = res.data.body;
      }
    } catch (e: any) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async carregarDataAtualServidor() {
    try {
      let res = await this._utilitarioService.dataAtual("YYYY-MM-DD");
      if (AmfUtil.validarResponse(res)) {
        let dataAtual: Date = Object.assign(new Date(), res.data.body);
        this.dataAtual = dataAtual;

        this.setaDadosPorPadrao();
      }
    } catch (e: any) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  validarSalvar() {
    let formulario = this.formulario.value;

    if (this.atividadeSelecionada) {
      if (this._usuario.departamento.nome == "Comercial" && formulario.numeroDaProspeccao != "") {
        if (this.prospeccaoValidado) {
          if (this.numeroProspeccaoValido != formulario.numeroDaProspeccao) {
            this._alertService.message(AlertConst.TITLE_ATENCAO, `Número de prospecção pesquisado, diferente do número digitado!`);
            return;
          } else {
            this.numeroDaProspeccao = formulario.numeroDaProspeccao;
            this.validarAgendamento();
          }
        }
      } else {
        if (this.atividadeSelecionada.ticketObrigatorio == "S" && formulario.ticket.length == 0) {
          this._alertService.message(AlertConst.TITLE_ATENCAO, `Número do Ticket é obrigatório para este agendamento (` + this.atividadeSelecionada.nome + `)`);
          return;
        }
        this.validarAgendamento();
      }
    } else {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `Selecione um tipo de apontamento`);
      return;
    }
  }

  validarAgendamento() {
    let formulario = this.formulario.value;

    if (formulario.dataInicio != "" && formulario.dataFim != "") {

      if (ObjetoUtil.dateCompare(new Date(formulario.dataInicio), new Date(formulario.dataFim)) > 0) {
        this._alertService.message(AlertConst.TITLE_ATENCAO, `Data inicial maior que a data final`);
        return;
      }

      if (formulario.horaFim.toString() <= formulario.horaInicio.toString()) {
        this._alertService.message(AlertConst.TITLE_ATENCAO, `Digite um horário final posterior ao inicial.`);
        return;
      }

      if (formulario.intervaloInicio || formulario.intervaloFim) {
        if (formulario.intervaloFim <= formulario.intervaloInicio) {
          this._alertService.message(AlertConst.TITLE_ATENCAO, `Digite um Intervalo final posterior ao inicial.`);
          return;
        }

        if (formulario.horaInicio > formulario.intervaloInicio) {
          this._alertService.message(AlertConst.TITLE_ATENCAO, `Digite um Horario Inicial Menor que o Intervalo Inicial.`);
          return;
        }

        if (formulario.horaFim < formulario.intervaloInicio) {
          this._alertService.message(AlertConst.TITLE_ATENCAO, `Digite um Intervalo Inicial Menor que o Horario Final.`);
          return;
        }

        if (formulario.horaInicio > formulario.intervaloFim) {
          this._alertService.message(AlertConst.TITLE_ATENCAO, `Digite um Intervalo Final Maior que o Horario Inicial.`);
          return;
        }

        if (formulario.horaFim < formulario.tempoIntervaloFim) {
          this._alertService.message(AlertConst.TITLE_ATENCAO, `Digite um Intervalo final Menor que o Horario Final.`);
          return;
        }

        if (formulario.horaInicio == formulario.intervaloInicio) {
          this._alertService.message(AlertConst.TITLE_ATENCAO, `Digite um Intervalo Inicial Maior que o Horario Inicial.`);
          return;
        }

        if (formulario.horaFim == formulario.intervaloFim) {
          this._alertService.message(AlertConst.TITLE_ATENCAO, `Digite um Intervalo Final Menor que o Horario Final`);
          return;
        }
      } else {
        if (formulario.intervaloFim) {
          this._alertService.message(AlertConst.TITLE_ATENCAO, `Existem campos inválidos!`);
          return;
        }
      }
    } else {
      if (formulario.intervaloInicio || formulario.intervaloFim) {
        this._alertService.message(AlertConst.TITLE_ATENCAO, `Não é possivel Inserir um Agendamento Aberto com Pausa.`);
        return;
      }
    }

    if (formulario.ticket == "" && formulario.descricao.length < 6) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `A Descrição deve ter no mínimo 6 caracteres!`);
      return;
    }

    this.salvar();
  }

  async salvar() {
    let agendamentoTecnico = new AgendamentoGeral();
    let formulario = this.formulario.value;
    let equipeSelecionada = new UsuarioEquipe;

    this._usuario.equipes.forEach(equipe => {
      if (this._usuario.equipeSelecionada != null && equipe.equipe.id) {
        equipeSelecionada = equipe
      }
    });
    agendamentoTecnico = this.agendamentoGeral


    agendamentoTecnico.id = Number(formulario.id);
    agendamentoTecnico.fkIdTecnico = formulario.fkIdTecnico;
    agendamentoTecnico.fkIdWebUsuario = Number("");

    agendamentoTecnico.atividadeGeral = Object.assign(new AtividadeGeral(), this.atividadeSelecionada);
    agendamentoTecnico.fkIdWebAtividadeGeral = this.atividadeSelecionada.id;
    agendamentoTecnico.sprint = 0;
    agendamentoTecnico.fkIdWebProjeto = 0;

    agendamentoTecnico.fkIdWebEquipe = equipeSelecionada.equipe.id

    agendamentoTecnico.dataInicio = DateField.dateFormat("DD/MM/YYYY", formulario.dataInicio) + " " + formulario.horaInicio + ":01";

    agendamentoTecnico.horaInicio = formulario.horaInicio + ":01";


    if (formulario.intervaloInicio != "") {
      agendamentoTecnico.intervaloInicio = formulario.intervaloInicio;
      agendamentoTecnico.intervaloFim = formulario.intervaloFim;
    }

    if (formulario.horaFim == "") {
      agendamentoTecnico.dataFim = "";
    } else {
      agendamentoTecnico.dataFim = DateField.dateFormat("DD/MM/YYYY", formulario.dataFim) + " " + formulario.horaFim + ":00";
      agendamentoTecnico.horaFim = formulario.horaFim + ":00";
    }

    agendamentoTecnico.tempo = 0;

    if (formulario.ticket == null || formulario.ticket == "") {
      agendamentoTecnico.ticket = Number("");
    } else {
      agendamentoTecnico.ticket = Number(formulario.ticket);
    }

    if (formulario.descricao != "") {
      agendamentoTecnico.descricao = formulario.descricao;
    } else {
      agendamentoTecnico.descricao = "";
    }

    if (formulario.fkCodcliCadcli != "") {
      agendamentoTecnico.fkCodcliCadcli = Number(formulario.fkCodcliCadcli);
    } else {
      agendamentoTecnico.fkCodcliCadcli = 0;
    }

    if (formulario.fkIdControleVisita != "") {
      agendamentoTecnico.fkIdControleVisita = Number(formulario.fkIdControleVisita);
    } else {
      agendamentoTecnico.fkIdControleVisita = 0;
    }

    agendamentoTecnico.agendadoPor = this._usuario.tabven.nome;

    if (formulario.tipo == true) {
      agendamentoTecnico.tipo = "P";
    } else {
      agendamentoTecnico.tipo = "R";
    }

    if (formulario.diasSemana == true) {
      this.arrayDiasSemanasSelecionados = [];
      agendamentoTecnico.diasSemana = [];
    }

    if (this._usuario.departamento.nome == "Comercial") {
      agendamentoTecnico.fkIdProspeccao = Number("");
      agendamentoTecnico.nomeFantasiaProspeccao = formulario.nomeFantasiaProspeccao;
    }

    try {
      await this._agendamentoGeralSuporte.salvar(agendamentoTecnico, this.arrayDiasSemanasSelecionados);
    } catch (e: any) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    } finally {
      this._notificationService.success(NotificationConst.TITLE_SUCCESS, "Agendamento salvo com sucesso.");
      this.editando = false;
      await this.carregarAgendamentoDoDia(formulario.dataInicio);
      await this.limpar();
    }
  }

  onExcluir(agendamento: AgendamentoGeral) {
    this._alertService.question(`Atenção`, `Deseja excluir o agendamento ${agendamento.id} ?`, () => this.excluirAgendamento(agendamento));
  }

  async excluirAgendamento(agendamento: AgendamentoGeral) {
    try {
      await this._agendamentoGeralSuporte.excluir(agendamento.id);
      this.carregarAgendamentoDoDia(this.formulario.controls["dataInicio"].value);
    } catch (e: any) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    } finally {
      this._notificationService.success(NotificationConst.TITLE_SUCCESS, "Agendamento excluído com sucesso.");
    }
  }

  async editaAgendamento(agendamento: AgendamentoGeral) {

    let atividadeObjeto = this.atividades.find(element => {
      return agendamento.atividadeGeral?.id == element.id || 0;
    });

    this.editando = true

    this.formulario.controls["id"].setValue(agendamento.id);
    this.formulario.controls["fkIdTecnico"].setValue(agendamento.fkIdTecnico);
    this.formulario.controls["atividadeGeral"].setValue(atividadeObjeto.id);
    this.formulario.controls["dataInicio"].setValue(DateField.dateFormat("YYYY-MM-DD", agendamento.dataInicio));
    this.formulario.controls["dataFim"].setValue(agendamento.dataFim ? DateField.dateFormat("YYYY-MM-DD", agendamento.dataFim) : "");
    this.formulario.controls["horaInicio"].setValue(agendamento.horaInicio);
    this.formulario.controls["horaFim"].setValue(agendamento.horaFim ?? "");
    this.formulario.controls["intervaloInicio"].setValue(agendamento.intervaloInicio);
    this.formulario.controls["intervaloFim"].setValue(agendamento.intervaloFim);
    this.formulario.controls["ticket"].setValue(agendamento.ticket);
    this.formulario.controls["descricao"].setValue(agendamento.descricao);
    this.agendamentoGeral = agendamento
  }

  verificaDiaSemana() {
    if (this.formulario.controls["diasSemana"].value == true) {
      this.abrirModalDias();
      this.formulario.controls["diasSemana"].setValue(false);
      this.abriuTelaDiasSemana = true;
    } else {
      this.lblDias = "";
      if (this.abriuTelaDiasSemana == false) {
        this.abrirModalDias();
        this.formulario.controls["diasSemana"].setValue(true);
      }
      this.arrayDiasSemanasSelecionados = [];
    }
  }

  abrirModalDias() {
    this.modalDias.abrirModal((_arrayDiasSemanaSelecionado: []) => _arrayDiasSemanaSelecionado == null ? this.formulario.controls["diasSemana"].setValue(true) : this.carregaDiasSemana());
  }

  carregaDiasSemana() {
    this.arrayDiasSemanasSelecionados = this.modalDias.recuperaDiasSemana();

    this.carregaLabel();

    if (this.arrayDiasSemanasSelecionados.length == 7 || this.arrayDiasSemanasSelecionados.length == 0) {
      this.formulario.controls["diasSemana"].setValue(true);
    } else {
      this.formulario.controls["diasSemana"].setValue(false);
    }
  }

  carregaLabel() {
    this.lblDias = "";

    if (this.formulario.controls["dataFim"].value == "") {
      this.formulario.controls["diasSemana"].disable();
      this.formulario.controls["diasSemana"].setValue(true);
    } else {
      if (this.arrayDiasSemanasSelecionados != null) {

        let dias: string = "";
        for (let i: number = 0; i < this.arrayDiasSemanasSelecionados.length; i++) {
          if ((i + 1) == this.arrayDiasSemanasSelecionados.length) {
            dias = dias + this.arrayDiasSemanasSelecionados[i]["label"].toString();
          } else {
            dias = dias + this.arrayDiasSemanasSelecionados[i]["label"].toString() + ", ";
          }
        }
        this.lblDias = dias;
      }
    }
  }

  async tecnico_change() {
    this.titulo = "Agendamento Técnico"
    let dataAtualFormatada = DateField.dateToString(this.dataAtual, "yyyy-mm-dd")
    await this.carregarAgendamentoDoDia(dataAtualFormatada);
    await this.carregarAtividasGeral();
  }

  atividade_change(event: any) {
    if (event) {
      this.atividades.forEach(element => {
        if (event == element.id) {
          this.atividadeSelecionada = element;
        }
      });
    }
  }

  async setaDadosPorPadrao() {
    let dataAtualFormatada = await DateField.dateToString(this.dataAtual, "yyyy-mm-dd")
    this.horaAtual = (this.dataAtual.getHours() > 9 ? this.dataAtual.getHours() : '0' + this.dataAtual.getHours()) + ":" + (this.dataAtual.getMinutes() > 9 ? this.dataAtual.getMinutes() : '0' + this.dataAtual.getMinutes());

    this.formulario.controls["dataInicio"].setValue(dataAtualFormatada);
    this.formulario.controls["horaInicio"].setValue(this.horaAtual)
    this.formulario.controls["dataFim"].setValue(dataAtualFormatada);
    this.formulario.controls["fkIdTecnico"].setValue(this._usuario.fkIdVendedor);
    this.formulario.controls["diasSemana"].setValue(true);

    this.fkIdTecnico.focus()
  }

  async alterarRegistro(idTecnico: number){
    this._usuario = Object.assign(new Usuario(), this._usuarioStorage.get());
    this._usuario.fkIdVendedor = idTecnico
    this.carregaFormulario();
    this.carregarDataAtualServidor();
    this.carregarTecnicos();
    this.visible = true;
  }

  async limpar(buscarData: Boolean = true) {
    this.formulario = new FormGroup({
      id: new FormControl("0", Validators.required),
      fkIdTecnico: new FormControl("", Validators.required),
      atividadeGeral: new FormControl("", Validators.required),
      dataInicio: new FormControl("", Validators.required),
      dataFim: new FormControl("", Validators.required),
      horaInicio: new FormControl("", Validators.required),
      horaFim: new FormControl("", Validators.required),
      intervaloInicio: new FormControl("", Validators.required),
      intervaloFim: new FormControl("", Validators.required),
      tipo: new FormControl(false, Validators.required),
      diasSemana: new FormControl(false, Validators.required),
      ticket: new FormControl("", Validators.required),
      descricao: new FormControl("", Validators.required),
      fkCodcliCadcli: new FormControl("", Validators.required),
      fkIdControleVisita: new FormControl("", Validators.required),
      fkIdProspeccao: new FormControl("", Validators.required),
      nomeFantasiaProspeccao: new FormControl("", Validators.required),
    });

    if (buscarData) {
      await this.carregarDataAtualServidor();
    }
  }

  carregaFormulario() {
    this.formulario = new FormGroup({
      id: new FormControl("0", Validators.required),
      fkIdTecnico: new FormControl("", Validators.required),
      atividadeGeral: new FormControl("", Validators.required),
      dataInicio: new FormControl("", Validators.required),
      dataFim: new FormControl(new Date(""), Validators.required),
      horaInicio: new FormControl("", Validators.required),
      horaFim: new FormControl("", Validators.required),
      intervaloInicio: new FormControl("", Validators.required),
      intervaloFim: new FormControl("", Validators.required),
      tipo: new FormControl(false, Validators.required),
      diasSemana: new FormControl(false, Validators.required),
      ticket: new FormControl("", Validators.required),
      descricao: new FormControl("", Validators.required),
      fkCodcliCadcli: new FormControl("", Validators.required),
      fkIdControleVisita: new FormControl("", Validators.required),
      fkIdProspeccao: new FormControl("", Validators.required),
      nomeFantasiaProspeccao: new FormControl("", Validators.required),
    });
  }

  abrirOS(row: any) {
    if(row.id > 0)
      this._homeComponent.openOrdemServico(row.ticket, true, false)
  }

  finalizar() {
    this.formulario.controls['horaFim'].setValue(this.horaAtual)
    this.formulario.controls['dataFim'].setValue(DateField.dateToString(this.dataAtual, "yyyy-mm-dd"))
  }

  closed() {
    this.agendamentoDia = []
    this.limpar(false);
    this.editando = false
    this.visible = false
  }

  liberarEdicao(exibirFinalizar: boolean = true, row: any) {
    let idAgendamentoCafe = this._parametro.find((parametro) => parametro.nomeParametro == ParametroConst.PARAMETRO_AGENDAMENTO_CAFE) || new Parametro;

    if (row.fkIdWebAtividadeGeral == idAgendamentoCafe.valorParametro) {
      this.formulario.controls["dataInicio"].disable()
      this.formulario.controls["dataFim"].disable()
      this.formulario.controls["horaInicio"].disable()
      this.formulario.controls["horaFim"].disable()
      this.formulario.controls["intervaloInicio"].disable()
      this.formulario.controls["intervaloFim"].disable()
    }else{
      this.formulario.enable()
    }

    this.btnFinalizar = exibirFinalizar

    if (this.formulario.controls["dataFim"].value != "") {
      this.formulario.controls["diasSemana"].setValue(true)
    }
  }

  gdAgendamentosDia_clickHandler(row: any){
    if(row.agendadoPor){
      this.titulo = "Agendamento Técnico" + " - " + "Última Alteração: " + row.ultimaAlteracao + " - " + "Agendado Por: " + row.agendadoPor;
      return
    }
    this.titulo = "Agendamento Técnico" + " - " + "Última Alteração: " + row.ultimaAlteracao;
  }

  enterNext(id: string){
    switch (id) {
      case "fkIdTecnico":
        if(!this.fkIdTecnico.isOpen)
          this.atividadeGeral.focus()
      break;
      case "atividadeGeral":
        if(!this.atividadeGeral.isOpen)
          this.dataInicioHTML.nativeElement.focus()
      break;
      case "dataInicioHTML":
        this.dataFimHTML.nativeElement.focus()
        break;
      case "dataFimHTML":
        this.horaInicioHTML.nativeElement.focus()
      break;
      case "horaInicioHTML":
          this.intervaloInicioHTML.nativeElement.focus()
      break;
      case "intervaloInicioHTML":
        this.intervaloFimHTML.nativeElement.focus()
      break;
      case "intervaloFimHTML":
        this.horaFimHTML.nativeElement.focus()
      break;
      case "horaFimHTML":
        this.ticketHTML.nativeElement.focus()
      break;
      case "ticketHTML":
        this.descricaoHTML.nativeElement.focus()
      break;
      case "descricaoHTML":
        this.validarSalvar()
      break;
    }
  }

  customSearch(term: string, item: Option) {
    return StringUtil.filterNgSelect(term, item)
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

