import { AlertConst } from 'src/app/const/alert-const';
import { FunctionsUtil } from 'src/app/util/functions-util';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { TicketChange } from 'src/app/model/trac/ticket-change';
import { AlertService } from 'src/app/service/shared/alert.service';
import { TicketService } from 'src/app/service/web/ticket.service';
import { Ticket } from 'src/app/model/trac/ticket';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { NotificationService } from 'src/app/service/shared/notification.service';

import { Option } from 'src/app/model/shared/option';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Equipe } from 'src/app/model/web/equipe';
import { AmfUtil } from 'src/app/util/amf-util';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { Component, HostListener, ViewChild } from '@angular/core';
import { DateField } from 'src/app/util/date-field-util';
import { Milestone } from 'src/app/model/trac/milestone';
import { OrdemServicoComponent } from 'src/app/module/ordem-servico/ordem-servico/ordem-servico.component';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { TicketChangeService } from 'src/app/service/web/ticket-change.service';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-ata-alteracoes-ticket',
  templateUrl: './ata-alteracoes-ticket.component.html',
  styleUrls: ['./ata-alteracoes-ticket.component.scss']
})
export class AtaAlteracoesTicketComponent {
  @ViewChild('ordemServico', { static: true }) ordemServico!: OrdemServicoComponent;

  formulario!: FormGroup;

  _equipes = new Array<Equipe>();
  _equipesSelectOptions = new Array();
  _milestone = new Array();
  _milestoneSelectOptions = new Array();


  sprint: Option[] = [
    { value: "1", label: "1", },
    { value: "2", label: "2", },
    { value: "3", label: "3", },
    { value: "4", label: "4", }
  ];

  selected: any[] = [];
  participantes: any[] = [];
  ticktesRemovidos: any[] = [];
  ticktesSubstitutos: any[] = [];

  colunasParticipantesCheck = [
    { name: 'Marcar', prop: 'check', width: '100' },
  ]

  colunasParticipantes = [
    { name: 'Nome', prop: 'nome', width: '150' },
    { name: 'Currículo', prop: 'urlCurriculo', width: '800' },
    { name: 'Email', prop: 'email', width: '150' },
  ];

  dataAtualServidor: string = "";
  equipeSelecionada: string = "";
  tituloJanela: string = '';
  tituloBase: string = '';

  lblPontosRemove: string = "";
  lblPontosSubst: string = "";
  txtTicketRemove: string = "";
  txtTicketSubst: string = '';

  txtAtaPreview = "";
  txtTitulo = "";

  ativaTxtSP1: boolean = false;
  ativaTxtAta: boolean = false;
  btnExportar: boolean = false;
  canvasAta: boolean = true;
  canvasPreview: boolean = false;
  chkEnviarLink: boolean = true;
  marcarTodos: boolean = false;
  visible: boolean = false

  lblQtdeTicketRemovidos: number = 0;
  lblQtdeTicketSubstituidos: number = 0;
  TICKET_REMOVE: number = 2;
  TICKET_SUBS: number = 3;

  ticketLocalizado: Ticket = new Ticket();
  ataPreenchida = new TicketChange();
  cardName: string = "ata-alteracao-ticket"

  constructor(
    private _usuarioStorage: UsuarioStorageService,
    private _utilitarioService: UtilitarioService,
    private _notificationService: NotificationService,
    private _usuarioService: UsuarioService,
    private _projetoService: ProjetoService,
    private _ticketService: TicketService,
    private _ordemServicoService: OrdemServicoService,
    private _alertService: AlertService,
    private _ticketChange: TicketChangeService,
    private _cardManagerService: CardmanagerService) {
    this.loadFormulario();
  }

  open(){
    this.tituloBase = "Ata de alteração de ticket ";
    this.tituloJanela = this.tituloBase;
    this.loadDataAtualServidor();
    this.loadEquipes();
    this.visible = true;
  }

  loadEquipes() {
    if (this._usuarioStorage.get().equipes != null) {
      this._equipes = new Array();
      for (let index = 0; index < this._usuarioStorage.get().equipes.length; index++) {
        let equipe: Equipe = this._usuarioStorage.get().equipes[index].equipe;
        this._equipes.push(equipe);
      }
      this._equipesSelectOptions = this._equipes.map(equipe => new Option(`${equipe.descricao}`, equipe.id.toString()));
    }
  }

  marcarTodosCheck() {
    this.selected = [];
    if (this.marcarTodos) {
      this.marcarTodos = false;
      this.participantes.forEach(linha => {
        linha.check = false;
      });

    } else {
      this.marcarTodos = true;
      this.participantes.forEach(linha => {
        linha.check = true;
        this.selected.push(linha)
      });
    }
  }

  chkMarcar_change(row: any) {
    this.participantes.forEach(linha => {
      if (linha.id == row.id) {
        if (linha.check) {
          linha.check = false;
          this.selected.splice(this.selected.indexOf(row),1)
        } else {
          linha.check = true;
          this.selected.push(row)
        }
      }
    });
  }

  async loadDataAtualServidor() {
    try {
      let res = await this._utilitarioService.dataAtual("YYYY-MM-DD");
      if (AmfUtil.validarResponse(res)) {
        this.dataAtualServidor = res.data.body;
        this.formulario.controls['data'].setValue(res.data.body);
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  async loadParticipantes() {
    let equipe: Equipe = new Equipe();
    let filtros = new Array<Filtro>();
    let equipeSelecionada = this.formulario.controls["equipe"].value;
    this._equipes.forEach(element => {
      if (equipeSelecionada == element.id) {
        return equipe = element;
      }
    });
    if (equipeSelecionada) {
      filtros.push(new Filtro(FiltroConst.USUARIO_EQUIPE, equipeSelecionada));
      filtros.push(new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N"));
    }

    try {
      let res = await this._usuarioService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.participantes = res.data.body;
        this.loadMilestone(equipe.descricao);
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  async loadMilestone(nomeEquipe: string = '') {
    let filtros = new Array<Filtro>();
    filtros.push(new Filtro(FiltroConst.MILESTONE_COMPLETED, "0"));
    filtros.push(new Filtro(FiltroConst.MILESTONE_DUE, "0"));
    filtros.push(new Filtro(FiltroConst.MILESTONE_EQUIPE, nomeEquipe));

    try {
      let res = await this._projetoService.listlistarMilestonear(filtros);

      if (AmfUtil.validarResponse(res)) {
        let milestone = res.data.body;
        this._milestone = milestone;
        this._milestoneSelectOptions = milestone.map((milestone: any) => new Option(`${milestone.name}`, milestone.fkIdWebProjeto));
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  async localizarAtas() {
    let equipe = this.formulario.controls["equipe"].value;
    let milestone = this.formulario.controls["milestone"].value;
    let sprint = this.formulario.controls["sprint"].value;
    let milestoneSelecionado = this.pegarMilestone(this.formulario.controls["milestone"].value);

    if (equipe != "" && milestone != "" && sprint != "") {
      let filtros = new Array<Filtro>();

      filtros.push(new Filtro(FiltroConst.TICKET_MILESTONE, milestoneSelecionado.name));
      filtros.push(new Filtro(FiltroConst.TICKET_SPRINT, sprint));
      filtros.push(new Filtro(FiltroConst.TICKET_TIPO, Ticket.TIPO_ATA));

      try {
        let res = await this._ticketService.localizarAtaSp1(filtros);
        if (AmfUtil.validarResponse(res)) {
          this.onResultlocalizarAtaSp1(res);
          this.localizarTicketAtaReuniao();
        }
      } catch (e: any) {
        console.error(e);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message );
      }
    }
  }

  async localizarTicketAtaReuniao() {
    try {
      let sprint = this.formulario.controls["sprint"].value;
      let milestoneSelecionado = this.pegarMilestone(this.formulario.controls["milestone"].value);
      let filtros = new Array<Filtro>();

      filtros.push(new Filtro(FiltroConst.TICKET_MILESTONE, milestoneSelecionado.name));
      filtros.push(new Filtro(FiltroConst.TICKET_SPRINT, sprint));
      filtros.push(new Filtro(FiltroConst.TICKET_SUMMARY_LIKE, TicketChange.TIPO_ALTERACAO_TICKET));

      let res = await this._ticketService.localizarTicketAtaReuniao(filtros);

      if (AmfUtil.validarResponse(res)) {
        this.formulario.controls['ata'].setValue(res.data.body);
        this.localizarOS();
      } else {
        this.formulario.controls['ata'].setValue("");
        this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Ticket de Ata de Alteração de Ticket não encontrado.");

      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async localizarOS() {
    let id = this.formulario.controls["ata"].value;
    try {
      let res = await this._ordemServicoService.localizar(id);

      if (AmfUtil.validarResponse(res)) {
        let os: OrdemServico = res.data.body as OrdemServico;
        this.tituloJanela = this.tituloBase + "[Descrição O.S: " + os.descricaoOS + "]";
        return true;
      } else {
        this._alertService.message("Atenção", "A O.S. não existe!");
        return false;
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
      return false;
    }
  }

  onResultlocalizarAtaSp1(res: any) {
    let resultLocalizarAtaSp1 = res.data.body;

    if (resultLocalizarAtaSp1.indexOf("ata") >= 0) {
      this._alertService.message("** ATENÇÃO **", resultLocalizarAtaSp1);
      this.formulario.controls['sp1'].setValue("");
      return;
    }

    this.formulario.controls['sp1'].setValue(resultLocalizarAtaSp1);
    this.ativaTxtSP1 = true;
    this.loadTicketRetirado(resultLocalizarAtaSp1);
  }

  async localizarTicketAtaDeReuniao() {
    let filtros = new Array<Filtro>();
    filtros.push(new Filtro(FiltroConst.TICKET_SUMMARY_LIKE, TicketChange.TIPO_ALTERACAO_TICKET));
    try {

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  async loadTicketRetirado(ataSp1: string) {
    let dadosTicketRetirado = new Array<any>();
    dadosTicketRetirado[0] = this.pegarMilestone(this.formulario.controls["milestone"].value).name;
    dadosTicketRetirado[1] = this.formulario.controls["sprint"].value;
    dadosTicketRetirado[2] = ataSp1;

    try {
      let res = await this._ticketService.listarTicketRetirado(dadosTicketRetirado);
      if (AmfUtil.validarResponse(res)) {
        this.ticktesRemovidos = res.data.body;
        this.loadTicktesIncluido();
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  async loadTicktesIncluido() {
    let filtros = new Array<Filtro>();

    filtros.push(new Filtro(FiltroConst.TICKET_TIPO, Ticket.TIPO_NP));
    filtros.push(new Filtro(FiltroConst.TICKET_STATUS, Ticket.STATUS_CLOSED));
    filtros.push(new Filtro(FiltroConst.TICKET_MILESTONE, this.pegarMilestone(this.formulario.controls["milestone"].value).name));
    filtros.push(new Filtro(FiltroConst.TICKET_SPRINT, this.formulario.controls["sprint"].value));

    try {
      let res = await this._ticketService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.ticktesSubstitutos = res.data.body;
        this.calculaTotalTicket(this.TICKET_SUBS);
        this.calculaTotalTicket(this.TICKET_REMOVE);

      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  pegarMilestone(fkIdWebProjeto: any) {
    let milestone: Milestone = new Milestone();

    this._milestone.forEach(element => {
      if (fkIdWebProjeto == element.fkIdWebProjeto) {
        milestone = element;
      }
    });

    return milestone;
  }

  visualizarOS(os: string, apenasVisualizar: string) {
    this.ordemServico.txtReabrirOS = os;
    this.ordemServico.abrirModal = "N";
    this.ordemServico.buscarOrdemServico(os);
    this.ordemServico.apenasVisualizar = (apenasVisualizar == "S" ? true: false);
    this.ordemServico.alterarOS = true;
    this.ordemServico.abrirOrdemServico();
  }

  calculaTotalTicket(key: number) {
    switch (key) {
      case this.TICKET_REMOVE:
        let somaPontosTicketsRemovidos = 0;
        this.ticktesRemovidos.forEach(elementRemovidos => {
          somaPontosTicketsRemovidos = (somaPontosTicketsRemovidos + Number(elementRemovidos.pontos));
        });
        this.lblQtdeTicketRemovidos = somaPontosTicketsRemovidos;
        break;
      case this.TICKET_SUBS:
        let somaPontosTicketsSubstituidos = 0;
        this.ticktesSubstitutos.forEach(elementSubstitutos => {
          somaPontosTicketsSubstituidos = (somaPontosTicketsSubstituidos + Number(elementSubstitutos.pontos));
        });
        this.lblQtdeTicketSubstituidos = somaPontosTicketsSubstituidos;
        break;
      default:
        break;
    }

  }

  validarTicket(tipo: number) {
    let ticket: string = "";
    this.ticketLocalizado = new Ticket();
    this.lblPontosRemove = "";
    this.lblPontosSubst = "";

    switch (tipo) {
      case this.TICKET_REMOVE:
        if (this.txtTicketRemove != "") {
          ticket = this.txtTicketRemove;
        }
        break;
      case this.TICKET_SUBS:
        if (this.txtTicketSubst != "") {
          ticket = this.txtTicketSubst;
        }
        break;
    }

    if (ticket != "") {
      this.localizarTicket(ticket, tipo);
    }
  }

  async localizarTicket(ticket: string, tipo: number) {
    try {
      let res = await this._ticketService.localizar(ticket);

      this.onResultLocalizar(res.data.body, tipo);
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  onResultLocalizar(result: Ticket, tipo: number) {
    if (result != null) {
      switch (tipo) {
        case this.TICKET_REMOVE:
          this.ticketLocalizado = result as Ticket;
          this.lblPontosRemove = this.ticketLocalizado.pontos.toString();
          break;
        case this.TICKET_SUBS:
          this.ticketLocalizado = result as Ticket;
          this.lblPontosSubst = this.ticketLocalizado.pontos.toString();
          break;
      }
      this.txtTicket_keyDownHandler(tipo);
    } else {
      this.ticketLocalizado = new Ticket();
      switch (tipo) {
        case this.TICKET_REMOVE:
          this.txtTicketRemove = "";
          this.lblPontosRemove = "";
          break;
        case this.TICKET_SUBS:
          this.txtTicketSubst = "";
          this.lblPontosSubst = "";
          break;
      }
      this._alertService.message("ATENÇÃO", "O Ticket digitado não existe no Trac!");
    }
  }

  txtTicket_keyDownHandler(tipo: number) {
    if (this.ticketLocalizado) {
      switch (tipo) {
        case this.TICKET_REMOVE:
          this.inserirTicket_GridTkRemovidos(this.ticketLocalizado);
          break;
        case this.TICKET_SUBS:
          this.inserirTicket_GridTkSubstitutos(this.ticketLocalizado);
          break;
      }
    }
  }

  inserirTicket_GridTkRemovidos(ticket: Ticket) {
    if (ticket == null) {
      null
    }

    let valido: Boolean = FunctionsUtil.validaTicket(ticket, this.ticktesRemovidos);
    if (valido) {
      this.ticktesRemovidos.push(ticket);
      this.ticktesRemovidos = [... this.ticktesRemovidos];
      this.txtTicketRemove = "";
      this.lblPontosRemove = "";
      this.calculaTotalTicket(this.TICKET_REMOVE);
    }
    this.txtTicketRemove = "";
    this.lblPontosRemove = "";
    this.ticketLocalizado = new Ticket();
  }

  inserirTicket_GridTkSubstitutos(ticket: Ticket) {
    if (ticket == null) {
      null
    }

    let valido: Boolean = FunctionsUtil.validaTicket(ticket, this.ticktesSubstitutos);
    if (valido) {
      this.ticktesSubstitutos.push(ticket);
      this.ticktesSubstitutos = [... this.ticktesSubstitutos];
      this.txtTicketSubst = "";
      this.lblPontosSubst = "";
      this.calculaTotalTicket(this.TICKET_SUBS);
    }
    this.txtTicketSubst = "";
    this.lblPontosSubst = "";
    this.ticketLocalizado = new Ticket();
  }

  imgExcluirClick(row: any, tipo: number) {
    switch (tipo) {
      case this.TICKET_REMOVE:
        let indexRemovido = this.ticktesRemovidos.indexOf(row);
        this.ticktesRemovidos.splice(indexRemovido, 1);
        this.calculaTotalTicket(this.TICKET_REMOVE);
        break;
      case this.TICKET_SUBS:
        let indexSubstitutos = this.ticktesSubstitutos.indexOf(row);
        this.ticktesSubstitutos.splice(indexSubstitutos, 1);
        this.calculaTotalTicket(this.TICKET_SUBS);
    }
  }

  async preVisualizarAta() {
    this.ataPreenchida = new TicketChange();

    if(!await this.localizarOS())
      return;

    if (this.validarEmails() == false) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Algum(ns) participante(s) não possui(em) e-mail cadastrado!");
      this.btnExportar = false;
    }
    if ((this.ticktesSubstitutos.length > 0) || (this.ticktesSubstitutos.length == 0)) {
      this.btnExportar = true;
    } else {
      this.btnExportar = false;
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Preencha corretamente os tickets da alteração!");
    }

    let participantes: string = "";
    let texto: string;

    // Data
    texto = ""
    texto = " * Data: " + DateField.dateFormat("dd/mm/yy",this.formulario.controls["data"].value) + "  " + this.obterDiaDaSemana3Carac() + "\n\n";

    // Participantes
    texto = texto + " *  '''Participantes:''' ";
    this.ataPreenchida.emailsDosParticipantes = new Array();

    this.participantes.forEach(element => {
      if(element.check){
        participantes = participantes + " " + "[" + element.urlCurriculo + " " + element.nome + "],";
        this.ataPreenchida.emailsDosParticipantes.push(element.email);
      }
    });

    participantes = participantes.substring(0, participantes.length - 1); //retira a ultima virgula
    texto = texto + participantes + "\n";

    texto = texto + "\n * Das Ordens de Serviço comprometidas na SP1 (#" + (this.formulario.controls["sp1"].value) + "), " + "o Time, o Scrum Master e o Product " + "Owner concordaram em ";

    let ticket: Ticket = new Ticket();
    let par: String = ""; // mudar aqui

    texto = texto + "trocar os tickets:\n\n" + "        ||Tickets        ||Pontos  ||\n";

    this.ticktesRemovidos.forEach(element => {
      par = par + "        || #" + element.id + "     ||" + element.pontos + "||\n";
    });

    if (this.ticktesRemovidos.length <= 0) {
      par = par + "        |||| Nenhum ticket ||\n";
    }

    texto = texto + par + "\n";
    par = "";

    texto = texto + "\n * Pelos tickets:\n\n" + "        ||Tickets        ||Pontos  ||Motivo  ||\n";
    ticket = new Ticket();

    this.ticktesSubstitutos.forEach(element => {
      par = par + "        || #" + element.id + "     ||" + element.pontos + "||" + (element.motivo == null ? "  " : element.motivo) + "||\n";
    });

    if (this.ticktesSubstitutos.length <= 0) {
      par = par + "        |||| Nenhum ticket ||\n";
    }

    texto = texto + par + "\n";
    par = "";

    //}

    if (this.formulario.controls["impacto"].value != "") {
      texto = texto + "\n * '''Impacto'''";
      texto = texto + "\n  * '''" + this.formulario.controls["impacto"].value + " '''\n";
    }

    texto = texto + "\n * Sem mais para o momento, declara-se encerrada a reunião.";

    this.ataPreenchida.ticket = Number(this.formulario.controls["ata"].value);
    this.ataPreenchida.author = this._usuarioStorage.get().login;
    this.ataPreenchida.field = "comment";
    this.ataPreenchida.newValue = texto;
    this.ataPreenchida.data = DateField.dateFormat("dd/mm/yyyy", this.formulario.controls["data"].value);

    this.txtAtaPreview = texto;
    this.txtTitulo = "ALTERACAO DE TICKET PROJETO XXX201XXX. BASELINE XXXXXXXXXX. XX/XX/XXXX";
    this.canvasAta = false;
    this.canvasPreview = true;

  }

  async exportar() {
    this.ataPreenchida.tipo = TicketChange.TIPO_ALTERACAO_TICKET;
    this.ataPreenchida.enviaEmail = this.chkEnviarLink

    try {
      let res = await this._ticketChange.inserir(this.ataPreenchida);

      if (AmfUtil.validarResponse(res)) {
        this.onResultExportar(res.data.body);
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(
        NotificationConst.TITLE_DEFAULT,
        e.message
      );
    }
  }

  onResultExportar(event: TicketChange) {
    this.canvasPreview = false;
    this.canvasAta = true;
    this.txtAtaPreview = "";
    this.limparCampos();

    this.ataPreenchida = event as TicketChange;
    let mensagem: string = "Ata cadastrada com sucesso!";

    let link: string = "http://projetos.sgsistemas.com.br/sgsistemas/ticket/" + this.ataPreenchida.ticket.toString();

    mensagem += "<br><br>Ticket: #<u><a href='" + link + "' target='_blank'>" + this.ataPreenchida.ticket.toString() + "</a></u>";

    mensagem += "\n\n" + this.ataPreenchida.emailStatusEnvio;

    this._alertService.withLink("Confirmação", mensagem.toString(), "", "");
  }

  limparCampos() {
    this.txtTicketRemove = "";
    this.txtTicketSubst = "";
    this.lblPontosRemove = "";
    this.lblPontosSubst = "";

    this.formulario.controls['ata'].setValue("");
    this.formulario.controls['sp1'].setValue("");

    this.ticktesRemovidos = new Array();
    this.ticktesSubstitutos = new Array();

    this.lblQtdeTicketSubstituidos = 0;
    this.lblQtdeTicketRemovidos = 0;
    this.ataPreenchida = new TicketChange();

    this._milestone = new Array<Milestone>();
    this._milestoneSelectOptions = new Array();

    this.formulario.controls['impacto'].setValue("");

    this.participantes = [];
    this.ticktesRemovidos = [];
    this.ticktesSubstitutos = [];
    this.tituloJanela = this.tituloBase;
  }

  obterDiaDaSemana3Carac() {
    let dia = new Date(this.formulario.controls["data"].value);
    let diasDaSemana = new Array("Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab");
    return diasDaSemana[dia.getDay()];
  }

  validarEmails() {

    for (let index = 0; index < this.selected.length; index++) {
      if (this.selected[index].email == null) {
        return false;
      }
    }
    return true;
  }

  previewChange(event: any) {
    this.ataPreenchida.newValue = event;
  }

  loadFormulario() {
    this.formulario = new FormGroup({
      equipe: new FormControl('', Validators.required),
      milestone: new FormControl('', Validators.required),
      sprint: new FormControl('', Validators.required),
      data: new FormControl('', Validators.required),
      ata: new FormControl('', Validators.required),
      sp1: new FormControl('', Validators.required),
      impacto: new FormControl(''),
    });
  }
  
  onClose(){
    this.cancelar();
    this.visible = false;   
    this._cardManagerService.removeCard(this.cardName)
  }

  cancelar(){
    this.loadFormulario();
    this.limparCampos();
    this.canvasAta = true;
    this.canvasPreview = false;
  }

  voltarTelaAbas() {
    this.txtAtaPreview = "";
    this.canvasAta = true;
    this.canvasPreview = false;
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
