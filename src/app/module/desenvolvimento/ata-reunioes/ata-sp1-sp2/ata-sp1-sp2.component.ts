import { StringUtil } from 'src/app/util/string-util';
import { TicketChangeService } from 'src/app/service/web/ticket-change.service';
import { ObjetoDesfazerRefazerUtil } from 'src/app/util/objeto-desfazer-refazer-util';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { AlertService } from 'src/app/service/shared/alert.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { DateField } from 'src/app/util/date-field-util';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Option } from 'src/app/model/shared/option';

import { Usuario } from 'src/app/model/web/usuario';
import { Ticket } from 'src/app/model/trac/ticket';
import { Component, HostListener } from '@angular/core';
import { AmfUtil } from 'src/app/util/amf-util';
import { Projeto } from 'src/app/model/web/projeto';
import { TicketChange } from 'src/app/model/trac/ticket-change';
import { TracService } from 'src/app/service/web/trac.service';
import { TicketService } from 'src/app/service/web/ticket.service';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { AlertConst } from 'src/app/const/alert-const';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-ata-sp1-sp2',
  templateUrl: './ata-sp1-sp2.component.html',
  styleUrls: ['./ata-sp1-sp2.component.scss']
})
export class AtaSp1Sp2Component {
  formulario!: FormGroup;

  //------informações------
  _cmbLocal: string = "";
  tituloBase: string = "";
  tituloJanela: string = "";
  _cmbEquipe = new Array();
  _cmbMilestone = new Array();
  _cmbEquipeSelectOption = new Array();
  _cmbMilestoneSelectOption = new Array();
  _cmbVersaoAtiva = new Array();
  _cmbSprint: Option[] = [
    { value: "1", label: "1", },
    { value: "2", label: "2", },
    { value: "3", label: "3", },
    { value: "4", label: "4", }
  ];
  statusOption = [
    { value: "Pendente" },
    { value: "Finalizada" },
    { value: "Cancelada" }
  ];
  alterou: boolean = false;
  ataValida: boolean = false;
  ativaTxtAta: boolean = false;
  telaPreview: boolean = false;
  chkEnviarLink: boolean = true;
  habilitarSalvar: boolean = false;
  salvarSemExportar: boolean = false;
  txtRevisaoDoEscopo: boolean = false;
  ticketsComprometidosSp1 = new Array();
  ticketsComprometidosSp2 = new Array();
  totalDeOrdensDeServico: number = 0;
  totalDePontos: number = 0;

  exibeComponenteEquipeQualidade: boolean = false;
  status: string = "";
  dataAtual: string = "";
  nomeEquipe: string = "";
  txtDescricao: string = "";
  txtAtaPreview: string = "";
  txtCriterioAceite: string = "";
  idEquipesString: string = "";
  idEquipes = new Array();
  equipesSelecionadas = new Array();
  selecionado: any[] = [];
  usuario = new Usuario;
  ataPreenchida = new TicketChange();
  objetoTicketAtual = new ObjetoDesfazerRefazerUtil;
  _gdTicket = new Array();
  //------abas------------------
  vbAbas = false;
  tabSelecionada: string = "";
  //------abaParticipantes------
  marcarTodosSP1: boolean = false;
  marcarTodosSP2: boolean = false;
  _gdParticipante = new Array();
  //------abaAmbienteTrabalho------
  _gdAmbienteTrabalhoRecursos = new Array();
  //------abaTreinamentos------
  _gdTreinamentos = new Array();
  //------abaInovacoes------
  _gdInovacoes = new Array();
  //------abaMelhoriasTecnicas------
  _gdMelhoriasTecnicas = new Array();
  //------botões--------------------
  btnExportar: boolean = false;
  bntNovaInovacao: boolean = false;
  btnNovoAmbiente: boolean = false;
  bntNovaMelhoria: boolean = false;
  bntNovoTreinamento: boolean = false;
  visible: boolean = false;
  cardName: string = "ata-sp1-sp2"

  constructor(
    private _tracService: TracService,
    private _alertService: AlertService,
    private _ticketService: TicketService,
    private _equipeService: EquipeService,
    private _usuarioService: UsuarioService,
    private _projetoService: ProjetoService,
    private _usuarioStorage: UsuarioStorageService,
    private _ordemServicoService: OrdemServicoService,
    private _notificationService: NotificationService,
    private _ticketChangeService: TicketChangeService,
    private _cardManagerService: CardmanagerService
  ) {
    this.loadFormulario();
  }

  open(){
    this.usuario = this._usuarioStorage.get();
    this.tituloBase = "Ata de SP1/2";
    this.tituloJanela = this.tituloBase;
    this.listarEquipes();
    this.listarVersoes();
    this.vbAbas = true;
    this._cmbLocal = "Sala de desenvolvimento";
    this.loadFormulario();
    this.visible = true;
  }

  loadFormulario() {

    let dataAtual = new Date();
    let dateFormat = dataAtual.getFullYear() + "-" +
      ((dataAtual.getMonth() + 1) > 9 ? dataAtual.getMonth() + 1 : "0" + (dataAtual.getMonth() + 1)) + "-" +
      (dataAtual.getDate() > 9 ? dataAtual.getDate() : "0" + dataAtual.getDate());

    this.formulario = new FormGroup({
      cmbEquipe: new FormControl(new Array(), Validators.required),
      cmbMilestone: new FormControl(this._cmbMilestoneSelectOption, Validators.required),
      cmbSprint: new FormControl('', Validators.required),
      txtLocal: new FormControl(this._cmbLocal,),
      dtData: new FormControl(dateFormat),
      txtAta: new FormControl(''),
      txtInicioSp1: new FormControl(''),
      txtInicioSp2: new FormControl(''),
      txtPausaSp1: new FormControl(''),
      txtPausaSp2: new FormControl(''),
      txtRetomadaSp1: new FormControl(''),
      txtRetomadaSp2: new FormControl(''),
      txtTerminoSp1: new FormControl(''),
      txtTerminoSp2: new FormControl(''),
      txtCriterioAceite: new FormControl(''),
      txtRevisaoDoEscopo: new FormControl('')
    });

    this.telaPreview = false;
    this.vbAbas = true;

    this.limparCampos();
  }

  async listarEquipes() {
    try {
      let res = await this._equipeService.listar(new Array());
      if (AmfUtil.validarResponse(res)) {
        this._cmbEquipe = Object.assign(new Array(), res.data.body);
        this._cmbEquipeSelectOption = this._cmbEquipe.map(equipe => new Option(`${equipe.descricao}`, equipe.id.toString()));
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
    this.listarParticipantes();
    this.listarCriteriosDeAceite();
  }

  async atualizarListagens() {
    let formulario = this.formulario.value;
    this.listarParticipantes();
    if (formulario.cmbEquipe != "" && formulario.cmbEquipe != null) {
      this.listarMilestones(formulario.cmbEquipe);
    }
    this.listarVersoes();
    this.listarCriteriosDeAceite();
  }

  async listarAta() {
    let formulario = this.formulario.value;
    let equipe = new Array();
    if (formulario.cmbEquipe != "" && formulario.cmbEquipe != null && formulario.cmbMilestone != "" && formulario.cmbMilestone != null && formulario.cmbSprint != "" && formulario.cmbSprint != null) {
      equipe = this._cmbEquipe.filter(equipe => equipe.id == this.formulario.value.cmbEquipe);
      let filtros = new Array<Filtro>();

      filtros.push(new Filtro(FiltroConst.TICKET_MILESTONE, formulario.cmbMilestone));
      filtros.push(new Filtro(FiltroConst.TICKET_SPRINT, formulario.cmbSprint));
      filtros.push(new Filtro(FiltroConst.TICKET_SUMMARY_LIKE, TicketChange.TIPO_SP1_2));

      try {
        let res = await this._ticketService.localizarTicketAtaReuniao(filtros);
        if (AmfUtil.validarResponse(res)) {
          this.formulario.controls['txtAta'].setValue(res.data.body);
          this.localizarOs(parseInt(res.data.body));
        } else {
          formulario.txtAta = "";
          this.tituloJanela = this.tituloBase;
          this._alertService.message('Atenção', 'Ticket de Ata de SP1/SP2 não encontrado.');
        }
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
      this.ativaTxtAta = true;
    }
    formulario.txtAta = "";
  }

  async listarParticipantes() {
    let formulario = this.formulario.value;

    if (formulario.cmbEquipe == "") {
      this._gdParticipante = new Array();
      return;
    }

    let filtros = new Array<Filtro>();

    filtros.push(new Filtro(FiltroConst.USUARIO_EQUIPE, formulario.cmbEquipe));
    filtros.push(new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N"));
    try {
      let res = await this._usuarioService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._gdParticipante = Object.assign(new Array(), res.data.body);
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
    // sort dos participantes por nome
    this._gdParticipante.sort((a, b) => a.nome.localeCompare(b.nome));

    this._gdParticipante.forEach(participante => {
      if (participante.email != "" && participante.email != null) {
        participante.checkSp1 = true;
        participante.checkSp2 = true;
        this.marcarTodosSP1 = true;
        this.marcarTodosSP2 = true;
      } else {
        this.marcarTodosSP1 = false;
        this.marcarTodosSP2 = false;
      }
    });
  }

  async listarMilestones(idEquipe: number) {
    let filtros = new Array<Filtro>();
    filtros.push(new Filtro(FiltroConst.MILESTONE_COMPLETED, "0"));
    filtros.push(new Filtro(FiltroConst.MILESTONE_DUE, "0"));
    filtros.push(new Filtro(FiltroConst.PROJETO_ID_EQUIPE, idEquipe.toString()))
    try {
      let res = await this._projetoService.listlistarMilestonear(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._cmbMilestone = Object.assign(new Array(), res.data.body);
        this._cmbMilestoneSelectOption = this._cmbMilestone.map(milestone => new Option(`${milestone.name}`, milestone.name));
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async listarVersoes() {
    try {
      let res = await this._tracService.listarVersionTrac();
      if (AmfUtil.validarResponse(res)) {
        this._cmbVersaoAtiva = Object.assign(new Array(), res.data.body);
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async listarCriteriosDeAceite() {
    let formulario = this.formulario.value;
    if (formulario.cmbEquipe == "" || formulario.cmbEquipe == null) {
      return;
    }
    let equipeFiltrada = this._cmbEquipe.filter(equipe => equipe.id == formulario.cmbEquipe)
    this.txtCriterioAceite = equipeFiltrada[0].criterioAceite;
    await new Promise(r => setTimeout(r, 1000));
  }

  atualizaTickets() {
    let formulario = this.formulario.value;
    if (formulario.cmbSprint == "" || formulario.cmbSprint == null) {
      return;
    }
    switch (formulario.cmbSprint.toString()) {
      case "2":
      case "3":
      case "4":
        this.txtRevisaoDoEscopo = false;
        break;
      default:
        this.txtRevisaoDoEscopo = true;
        break;
    }
    this.listarTickets();
  }

  async listarTickets() {
    let formulario = this.formulario.value;
    if (formulario.cmbMilestone < 0) {
      return;
    }
    let milestone: string = formulario.cmbMilestone.toString();
    let filtroMilestone: Filtro = new Filtro(FiltroConst.TICKET_MILESTONE, milestone);
    let filtroTipo: Filtro = new Filtro(FiltroConst.TICKET_TIPO, Ticket.TIPO_TAREFA);
    let filtros = new Array<Filtro>();
    filtros.push(filtroMilestone);
    filtros.push(filtroTipo);
    let sprint: string = formulario.cmbSprint.toString();
    let filtroSprint: Filtro = new Filtro(FiltroConst.TICKET_SPRINT, sprint);
    filtros.push(filtroSprint);
    this._gdTicket.forEach(ticket => {
      ticket.check = true;
    });
    try {
      let res = await this._ticketService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._gdTicket = Object.assign(new Array(), res.data.body);
        this._gdTicket.forEach(ticket => {
          ticket.checkSp1 = true;
          if (ticket.tarefa == null || StringUtil.trim(ticket.tarefa) == "") {
            ticket.checkSp2 = false;
          } else {
            ticket.checkSp2 = true;
          }
        });
      } else {
        this._gdTicket = new Array();
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
    this.atualizaTicketsComprometidosSp1();
    this.atualizaTicketsComprometidosSp2();
  }

  atualizaTicketsComprometidosSp1() {
    this.ticketsComprometidosSp1 = new Array();
    this.totalDePontos = 0;
    this.totalDeOrdensDeServico = 0;
    this._gdTicket.forEach(ticket => {
      if (ticket.checkSp1) {
        if (ticket.pontos == null)
          ticket.pontos = 0;

        this.ticketsComprometidosSp1.push(ticket);
        this.totalDePontos += Number(ticket.pontos)
        this.totalDeOrdensDeServico += 1;
      }
    });
  }

  atualizaTicketsComprometidosSp2() {
    this.ticketsComprometidosSp2 = new Array();
    this._gdTicket.forEach(ticket => {
      if (ticket.checkSp2) {
        this.ticketsComprometidosSp2.push(ticket);
      }
    });
  }

  validarEmails(): boolean {
    this._gdParticipante.forEach(participante => {
      if (participante.check && participante.email != null || participante.email != "") {
        if ((participante.checkSp1 || participante.checkSp2) && participante.email.indexOf("@") < 0) {
          return false;
        }
      }
    });
    return true;
  }

  async chkEnviarLink_change() {
    if (this.chkEnviarLink && await this.validarEmails() == false) {
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Algum(ns) participante(s) não possui(em) e-mail cadastrado!");
      this.btnExportar = false;
    } else {
      this.btnExportar = true;
    }
  }

  async preVisualizarAta() {
    let formulario = this.formulario.value;

    if (this.chkEnviarLink && await this.validarEmails() == false) {
      this._alertService.message('Atenção', 'Algum(ns) participante(s) não possui(em) e-mail cadastrado!');
      this.btnExportar = false;
    } else {
      this.btnExportar = true;
    }
    this.ataPreenchida = new TicketChange;
    let texto: string = "";
    let participantesSp1: string = "";
    let participantesSp2: string = "";
    let ticket: Ticket;
    let pausaHorarios: string = "";
    this.ataPreenchida.emailsDosParticipantes = new Array();

    //Ata SP1
    if (formulario.txtPausaSp1 != "" && formulario.txtRetomadaSp1 != "" && formulario.txtInicioSp1 != "" && formulario.txtTerminoSp1 != "") {
      pausaHorarios = "(com pausa entre " + formulario.txtPausaSp1 + " e " + formulario.txtRetomadaSp1 + ")";
    }
    texto = " * ''' Sprint Planning 1 '''\n\n" + "* Data: " + DateField.dateToString(new Date(formulario.dtData), "DD/MM/YYYY") + " " + this.obterDiaDaSemana3Carac(formulario.dtData) + " Início: " + formulario.txtInicioSp1 + "h Término: " + formulario.txtTerminoSp1 + "h " + pausaHorarios + "\n";
    texto = texto + " * Local: " + formulario.txtLocal + "\n\n";

    //Participantes
    texto = texto + " * '''Participantes:''' ";
    this.ataPreenchida.emailsDosParticipantes = new Array();

    this._gdParticipante.forEach(participante => {
      if (participante.checkSp1) {
        participantesSp1 = participantesSp1 + " " + "[" + participante.urlCurriculo + " " + participante.nome + "],";
        this.ataPreenchida.emailsDosParticipantes.push(participante.email);
      }
    });

    participantesSp1 = participantesSp1.substring(0, participantesSp1.length - 1); //retira a ultima virgula
    texto = texto.toString() + participantesSp1.toString();

    texto = texto + "\n\n";
    texto = texto + "*  Total de Ordens de Serviço: " +
      this.totalDeOrdensDeServico.toString() + "\n" + " *  Total de Pontos: " + this.totalDePontos.toString() + "\n\n" + " *  Relação de tickets comprometidos:\n" + "    ||Tickets        ||Pontos  ||\n";
    this.ticketsComprometidosSp1.forEach(ticket => {
      if (ticket.checkSp1) {
        texto = texto + "    || #" + ticket.id + "    ||" + ticket.pontos + "||\n";
      }
    });
    texto = texto + "\n\n";
    texto = texto + " * Critérios de Aceite:\n" + this.txtCriterioAceite + "\n\n";
    let urlItens: String = this._cmbMilestone.find(milestone => milestone.name == formulario.cmbMilestone).projeto.urlItensConfiguracao;
    let equipe = this._cmbEquipe.find(equipe => equipe.id == formulario.cmbEquipe);

    if(!equipe){
      this._notificationService.error(AlertConst.TITLE_DEFAULT, "Equipe não selecionada");
      return;
    }

    if (formulario.cmbMilestone != null && formulario.cmbMilestone != "" && formulario.cmbEquipe != null && formulario.cmbEquipe != "") {
      let QUANT_CHARS_REVISAO_GIT: number = 40;
      let queryString: string = "@";
      if (formulario.txtRevisaoDoEscopo != null && formulario.txtRevisaoDoEscopo.length == QUANT_CHARS_REVISAO_GIT) {
        queryString = "?rev=";
      }
      if (formulario.cmbEquipe == 1 || formulario.cmbEquipe == 10 || formulario.cmbEquipe == 15 || formulario.cmbEquipe == 16) {
        switch (formulario.cmbSprint.toString()) {
          case "1":
            texto = texto + " * Revisão do Escopo do Projeto: [" + urlItens + "/blob/" + formulario.txtRevisaoDoEscopo + "/Escopo" + equipe.descricao + ".html" + " Escopo de Projeto Revisado]\n\n";
            break;
        }
      } else {
        switch (formulario.cmbSprint.toString()) {
          case "1":
            texto = texto + " * Revisão do Escopo do Projeto: [" + urlItens + "/Escopo" + equipe.descricao + ".html" + queryString + formulario.txtRevisaoDoEscopo + " Escopo de Projeto Revisado]\n\n"
            break;
        }
      }
    }
    if (formulario.cmbSprint == "1") {
      let valorMilestone: string = formulario.cmbMilestone.toString();
      valorMilestone = valorMilestone.replace(' ', '-');
      valorMilestone = valorMilestone.toLowerCase();

      let projetoTextoMilestone: string = valorMilestone.substring(0, valorMilestone.length - 6);
      valorMilestone = projetoTextoMilestone + "-" + valorMilestone.substring(valorMilestone.length - 6, valorMilestone.length );
      texto = texto + " * Apresentado Plano do Projeto a equipe: [http://projetos.sgsistemas.com.br/sgsistemas/wiki/planos/" + valorMilestone + " Plano do Projeto]\n\n";
    }

    texto = texto + " * '''Sem mais para o momento, declara-se encerrada a reunião.'''";
    texto = texto + "\n\n";
    texto = texto + "{{{\n #!html\n <hr/>\n }}}\n"; // cóodigo HTML para criar uma linha horizontal

    // Ata de Sp2
    pausaHorarios = '';

    if (formulario.txtPausaSp2 != "" && formulario.txtRetomadaSp2 != "" && formulario.txtInicioSp2 != "" && formulario.txtTerminoSp2 != "") {
      pausaHorarios = "(com pausa entre " + formulario.txtPausaSp2 + " e " + formulario.txtRetomadaSp2 + ")";
    }
    texto = texto + " * ''' Sprint Planning 2 '''\n\n" + "* Data: " + DateField.dateToString(new Date(formulario.dtData), "DD/MM/YYYY") + " " + this.obterDiaDaSemana3Carac(formulario.dtData) + " Início: " + formulario.txtInicioSp2 + "h Término: " + formulario.txtTerminoSp2 + "h " + pausaHorarios + "\n";
    texto = texto + " * Local: " + formulario.txtLocal + "\n\n";

    //Participantes
    texto = texto + " * '''Participantes:''' ";
    this.ataPreenchida.emailsDosParticipantes = new Array();

    this._gdParticipante.forEach(participante => {
      if (participante.checkSp2) {
        participantesSp2 = participantesSp2 + " " + "[" + participante.urlCurriculo + " " + participante.nome + "],";
        this.ataPreenchida.emailsDosParticipantes.push(participante.email);
      }
    });

    participantesSp2 = participantesSp2.substring(0, participantesSp2.length - 1); //retira a ultima virgula

    texto = texto.toString() + participantesSp2.toString();
    texto = texto + "\n\n";
    texto = texto + " *  Relação de tickets feitos na SP2:\n" + "    ||Tickets        ||Pontos  ||\n";
    this.ticketsComprometidosSp2.forEach(ticket => {
      if (ticket.checkSp2) {
        texto = texto + "    || #" + ticket.id + "    ||" + ticket.pontos + "||\n";
      }
    });
    texto = texto + " * Os pontos estimados foram revisados e todos concordam com seus valores, ficando assim comprometido com os itens acima\n\n" + " * '''Sem mais para o momento, declara-se encerrada a reunião.'''";

    this.ataPreenchida.ticket = parseInt(formulario.txtAta);
    // this.ataPreenchida.author = SGPSWeb.usuario.login;
    this.ataPreenchida.field = "comment";
    this.ataPreenchida.newValue = texto;
    this.ataPreenchida.data = formulario.dtData.toString();

    this.txtAtaPreview = texto;
    this.vbAbas = false;
    this.telaPreview = true;

    this.ataPreenchida.emailsDosParticipantes = new Array();

    this._gdParticipante.forEach(participante => {
      if (participante.checkSp2 || participante.checkSp1) {
        this.ataPreenchida.emailsDosParticipantes.push(participante.email);
      }
    });

  }

  async exportar() {
    let formulario = this.formulario.value;
    this.ataPreenchida.tipo = TicketChange.TIPO_SP1_2;
    this.ataPreenchida.enviaEmail = this.chkEnviarLink;
    this.ataPreenchida.sprint = parseInt(formulario.cmbSprint == "" ? "0" : formulario.cmbSprint);
    this.ataPreenchida.milestone = formulario.cmbMilestone;
    try {
      let res = await this._ticketChangeService.inserir(this.ataPreenchida);
      let projeto: Projeto = this._cmbMilestone.find(m => m.name == formulario.cmbMilestone).projeto;

      if (AmfUtil.validarResponse(res)) {
        if (projeto && projeto.id != 0) {
          if (this.ataPreenchida.sprint == 1) {
            projeto.pontosSprint1 = this.totalDePontos;
          } else if (this.ataPreenchida.sprint == 2) {
            projeto.pontosSprint2 = this.totalDePontos;
          } else if (this.ataPreenchida.sprint == 3) {
            projeto.pontosSprint3 = this.totalDePontos;
          } else if (this.ataPreenchida.sprint == 4) {
            projeto.pontosSprint4 = this.totalDePontos
          }
          if (projeto.versoesAtivas == null) {
            projeto.versoesAtivas = new Array();
          }
          try {
            let res = await this._projetoService.salvar(projeto);
            if (!AmfUtil.validarResponse(res)) {
              this._alertService.message("Atenção", "Erro ao salvar pontuação do Projeto");
            }
          } catch (error: any) {
            console.error(error);
            this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
          }
        }
        this.tituloJanela = "Ata de SP1/SP2 - Ata exportada com sucesso!";
        this.limparCampos();
        this.txtAtaPreview = ""
        this.ataPreenchida = Object.assign(res.data.body);
        let mensagem: string = "Ata de SP1/SP2 - Ata exportada com sucesso!";
        let link: string = "http://projetos.sgsistemas.com.br/sgsistemas/ticket/" + this.ataPreenchida.ticket.toString();
        mensagem += "<br><br>Ticket: #<u><a href='" + link + "' target='_blank'>" + this.ataPreenchida.ticket.toString() + "</a></u>";
        mensagem += "\n\n" + this.ataPreenchida.emailStatusEnvio;

        this._alertService.withLink("Confirmação", mensagem, "", '');
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  previewChange() {
    this.ataPreenchida.newValue = this.txtAtaPreview;
  }

  confirmarCancelar() {
    this._alertService.questionYesNo(NotificationConst.TITLE_ATENCAO, "Deseja confirmar a limpeza dos dados ?", () => {
      this.loadFormulario();
    }, () => { });
  }

  limparCampos() {
    this.formulario.controls['txtAta'].setValue("");
    this.formulario.controls['txtPausaSp1'].setValue("");
    this.formulario.controls['txtInicioSp1'].setValue("");
    this.formulario.controls['txtTerminoSp1'].setValue("");
    this.formulario.controls['txtRetomadaSp1'].setValue("");
    this.formulario.controls['txtPausaSp2'].setValue("");
    this.formulario.controls['txtInicioSp2'].setValue("");
    this.formulario.controls['txtTerminoSp2'].setValue("");
    this.formulario.controls['txtRetomadaSp2'].setValue("");
    this.formulario.controls['txtLocal'].setValue(this.formulario.value.txtLocal);

    this.txtDescricao = "";
    this.idEquipesString = "";
    this.idEquipes = new Array();
    this._cmbMilestone = new Array();
    this._gdParticipante = new Array();
    this.ataPreenchida = new TicketChange();
    this.ataValida = false;
    this.habilitarSalvar = false;
  }

  async localizarTicket(txtAta: number) {
    try {
      let res = await this._ticketService.localizar(txtAta.toString());
      if (AmfUtil.validarResponse(res)) {
        if (this.exibeComponenteEquipeQualidade) {
          let ticket = new Ticket;
          ticket = Object.assign(new Ticket(), res.data.body);
          this.localizarOs(ticket.id);
        }
        this.ataValida = true;
      } else {
        this._alertService.message('Atenção', 'O Ticket digitado não existe!');
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async localizarOs(txtAta: number) {
    if (txtAta.toString() == "" || txtAta == null) {
      return;
    }
    try {
      let res = await this._ordemServicoService.localizar(txtAta);
      if (AmfUtil.validarResponse(res)) {
        let os = new OrdemServico;
        os = Object.assign(new OrdemServico(), res.data.body);
        this.tituloJanela = this.tituloBase + " [Descrição O.S: " + os.descricaoOS + "]"
      } else {
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, 'A O.S. não existe!');
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  voltar() {
    this.txtAtaPreview = "";
    this.vbAbas = true;
    this.telaPreview = false;
  }

  ckbMarcarDesmarcar_clickHandlerSp1(row: any) {
    this._gdParticipante.forEach(participante => {
      if (participante.id == row.id) {
        if (participante.checkSp1) {
          participante.checkSp1 = false;
          this.marcarTodosSP1 = false;
        } else {
          participante.checkSp1 = true;
        }
      }
    });
  }

  ckbMarcarDesmarcar_clickHandlerSp2(row: any) {
    this._gdParticipante.forEach(participante => {
      if (participante.id == row.id) {
        if (participante.checkSp2) {
          participante.checkSp2 = false;
          this.marcarTodosSP2 = false;
        } else {
          participante.checkSp2 = true;
        }
      }
    });
  }

  marcarDesmarcarTicketSp1(row: any) {
    this._gdTicket.forEach(ticket => {
      if (ticket.id == row.id) {
        if (ticket.checkSp1) {
          ticket.checkSp1 = false;
        } else {
          ticket.checkSp1 = true;
        }
      }
    });
    this.atualizaTicketsComprometidosSp1();
  }

  marcarDesmarcarTicketSp2(row: any) {
    this._gdTicket.forEach(ticket => {
      if (ticket.id == row.id) {
        if (ticket.checkSp2) {
          ticket.checkSp2 = false;
        } else {
          ticket.checkSp2 = true;
        }
      }
    });
    this.atualizaTicketsComprometidosSp2();
  }

  marcarTodosSP1Check() {
    if (this.marcarTodosSP1) {
      this.marcarTodosSP1 = false;
      this._gdParticipante.forEach(coluna => {
        coluna.checkSp1 = false;
      });

    } else {
      this.marcarTodosSP1 = true;
      this._gdParticipante.forEach(coluna => {
        coluna.checkSp1 = true;
      });
    }
  }

  marcarTodosSP2Check() {
    if (this.marcarTodosSP2) {
      this.marcarTodosSP2 = false;
      this._gdParticipante.forEach(coluna => {
        coluna.checkSp2 = false;
      });

    } else {
      this.marcarTodosSP2 = true;
      this._gdParticipante.forEach(coluna => {
        coluna.checkSp2 = true;
      });
    }
  }

  obterDiaDaSemana3Carac(data: string) {
    let dia = new Date(data);
    let diasDaSemana = new Array("Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab");
    return diasDaSemana[dia.getDay() + 1];
  }

  selecionarParticipantes(event: any) {
    this.selecionado = event.selected;
  }

  getIdEquipesString() {
    let formulario = this.formulario.value;
    let equipe = new Array();
    let equipeArray = new Array();
    for (let i = 0; i < formulario.cmbEquipe.length; i++) {
      equipe = this._cmbEquipe.filter(equipe => equipe.id == formulario.cmbEquipe[i]);
      equipeArray.push(equipe[0].id.toString());
    }
    this.idEquipesString = "";
    this.idEquipes = new Array();
    this.idEquipes = equipeArray;
    //realiza sort com collation numérico do array de strings
    this.idEquipes.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    this.idEquipesString = this.idEquipes.join(",");
  }

  onClose() {
    this.visible = false;
    this._cardManagerService.removeCard(this.cardName);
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
