import { Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Option } from 'src/app/model/shared/option';
import { Milestone } from 'src/app/model/trac/milestone';
import { Ticket } from 'src/app/model/trac/ticket';
import { TicketChange } from 'src/app/model/trac/ticket-change';
import { Equipe } from 'src/app/model/web/equipe';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { Usuario } from 'src/app/model/web/usuario';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { TicketChangeService } from 'src/app/service/web/ticket-change.service';
import { TicketService } from 'src/app/service/web/ticket.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { DateField } from 'src/app/util/date-field-util';


@Component({
  selector: 'app-ata-review',
  templateUrl: './ata-review.component.html',
  styleUrls: ['./ata-review.component.scss']
})
export class AtaReviewComponent {
  formulario!: FormGroup;

  title = "Ata de Review";

  vbAbas: boolean = true;
  marcarTodosParticipantes: boolean = false;
  marcarTodosTicketsComprometidos: boolean = false;
  marcarTodosTicketsSelecionados: boolean = false;
  cktodosTicketsComprometidos: boolean = false;
  chkTodosTicketsSelecionados: boolean = false;
  btnExportarTicketsComprometidos: boolean =  false;
  vbAtas: boolean = true;
  vbPreview: boolean = false;
  chkEnviarLink: boolean = false;
  btnExportar: boolean = false;
  salvarSemExportar: boolean = false;
  visible: boolean = false;

  _equipesSelectOptions = new Array();
  _equipes = new Array<Equipe>();
  _milestoneSelectOptions = new Array();
  _milestone = new Array<any>();
  _participantes = new Array();
  _gdTicket = new Array();
  selected: any[] = [];
  _gdTicketSelecionado = new Array<any>();
  _gdErrosMelhorias = new Array<any>();

  tituloJanela: string = "";
  tituloBase: string = "";
  txtPesquisaTicketsComprometidos: string = "";
  txtCriterioSelecao: string = "";
  txtPesquisaTicketsSelecionados: string = "";
  cmbAnalise: string = "";
  cmbObservacao: string = "";
  cmbOscorrecao: string = "";
  txtTicketErroMelhoria: string = "";
  txtDescricao: string = "";
  txtAtaPreview: string = "";

  totalDePontos: number = 0;
  totalDeOrdensDeServico: number = 0;
  cardName: string = "ata-review"

  colunasParticipantes = [
    { name: 'Nome', prop: 'nome', width: '150' },
    { name: 'Currículo', prop: 'urlCurriculo', width: '800' },
    { name: 'Email', prop: 'email', width: '150' },
  ];

  colunasTicketsComprometidos = [
    { name: 'Id', prop: 'id', width: '100' },
    { name: 'Pontos', prop: 'pontos', width: '100' },
    { name: 'Nome Tecnico', prop: 'nomeTecnico', width: '300' },
    { name: 'Nome Situação', prop: 'nomeSituacao', width: '300' },
    { name: 'Descriçao', prop: 'summary', width: '300' },
  ];

  colunasTicketsSelecionados = [
    { name: 'Id', prop: 'id', width: '50' },
    { name: 'Pontos', prop: 'pontos', width: '50' },
    { name: 'Nome Tecnico', prop: 'nomeTecnico', width: '100' },
    { name: 'Nome Situação', prop: 'nomeSituacao', width: '100' },
    { name: 'Descrição', prop: 'summary', width: '300' }
  ];


  sprint: Option[] = [
    { value: "1", label: "1", },
    { value: "2", label: "2", },
    { value: "3", label: "3", },
    { value: "4", label: "4", }
  ];

  colunasMelhorias = [
    { name: '#', prop: 'id', width: '100' },
    { name: 'Descrição', prop: 'description', width: '800' },
  ];

  ataPreenchida: TicketChange = new TicketChange();
  usuario: Usuario;

  constructor(private _equipeService: EquipeService,
              private _notificationService: NotificationService,
              private _projetoService: ProjetoService,
              private _usuarioService: UsuarioService,
              private _ticketService: TicketService,
              private _ordemServicoService: OrdemServicoService,
              private _alertService: AlertService,
              _usuarioStorageService: UsuarioStorageService,
              private _ticketChangeService: TicketChangeService,
              private _cardManagerService: CardmanagerService)
  {
    this.usuario = _usuarioStorageService.get();
    this.loadFormulario();
  }

  open(){
    this.tituloBase = "Ata de Review";
    this.tituloJanela = this.tituloBase;
    this.loadEquipes();
    this.visible = true;
  }

  select(event: any) {
    this.selected = event.selected;
  }

  onClose(){
    this.visible = false;
    this._cardManagerService.removeCard(this.cardName);
  }

  validarEmails(): boolean {
    let retorno: boolean = true;
    this._participantes.forEach(participante => {
      if (participante.check && (participante.email == null)) {
        this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Algum(ns) participante(s) não possui(em) e-mail cadastrado!");
        this.salvarSemExportar = false;
        retorno = false;
      }
    });
    if (retorno) {
      return true;
    } else {
      return false;
    }
  }

  async chkEnviarLink_change() {
    if (this.chkEnviarLink && await this.validarEmails() == false) {
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Algum(ns) participante(s) não possui(em) e-mail cadastrado!");
      this.btnExportar = false;
    } else {
      this.btnExportar = true;
    }
  }

  obterDiaDaSemana3Carac(data: string) {
    let dia = new Date(data);
    let diasDaSemana = new Array("Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab");
    return diasDaSemana[dia.getDay() + 1];
  }

  voltarTelaAbas() {
    this.txtAtaPreview = "";
    this.vbAtas = true;
    this.vbPreview = false;
  }

  async exportar() {
    this.ataPreenchida.tipo = TicketChange.TIPO_REVIEW;
    this.ataPreenchida.enviaEmail = this.chkEnviarLink;
    this.ataPreenchida.sprint =  Number(this.formulario.controls['cmbSprint'].value == "" ? "0" : this.formulario.controls['cmbSprint'].value);
    let milestone: Milestone = this._milestone.find(m => m.fkIdWebProjeto == this.formulario.controls['cmbMilestone'].value);
    this.ataPreenchida.milestone = milestone.name;

    this.vbPreview = true;
    this.vbAbas = false;
    this.txtAtaPreview = "";

    await this._ticketChangeService.inserir(this.ataPreenchida);

    let mensagem: string = "Ata cadastrada com sucesso!";
    let link: string = "http://projetos.sgsistemas.com.br/sgsistemas/ticket/" + this.ataPreenchida.ticket.toString();
    mensagem += "<br><br>Ticket: #<u><a href='" + link + "' target='_blank'>" + this.ataPreenchida.ticket.toString() + "</a></u>";
    mensagem += "\n\n" + this.ataPreenchida.emailStatusEnvio;

    this._alertService.withLink("Confirmação", mensagem, "", '');
  }

  preVisualizarAta(){
    this.ataPreenchida = new TicketChange();
    this.chkEnviarLink = true;
    if(this.chkEnviarLink && this.validarEmails() == false){
      this._notificationService.error(NotificationConst.TITLE_ATENCAO,  "Algum(ns) participante(s) não possui(em) e-mail cadastrado!");
      this.btnExportar = false;
    }else{
      this.btnExportar = true;
    }

    let participantes: string = "";
    let texto: string;

    texto = " * Data da Ata: " + DateField.dateFormat("dd/mm/yyyy",this.formulario.controls['dtData'].value) + " " +  this.obterDiaDaSemana3Carac(this.formulario.controls['dtData'].value) + "\n";
                texto = texto + " * Local: " + this.formulario.controls['cmbLocal'].value + "\n\n";

    // Participantes
    texto = texto + " *  '''Participantes:''' ";

    this.ataPreenchida.emailsDosParticipantes = new Array()

    this._participantes.forEach(participante => {
      if(participante.check){
        participantes = participantes + " " + "[" + participante.urlCurriculo + " " + participante.nome + "],";
        this.ataPreenchida.emailsDosParticipantes.push(participante.email);
      }
    });

    participantes = participantes.substring(0, participantes.length -1);

    texto = texto + participantes + "\n";
    participantes = "";
    texto = texto + "\n * Relação de tickets apresentados ao P.O:\n\n" + "        ||Tickets        ||Pontos  ||\n";

    this._gdTicket.forEach(tickets => {
      if( tickets.check ) {
        participantes = participantes + "        || #" + tickets.id + "     ||" + tickets.pontos + "||\n";
      }
    });

    texto = texto + participantes + "\n\n\n";
    participantes = "";
    texto = texto + " * Critérios de seleção dos tickets pelo P.O.:\n";
    let equipe: Equipe = new Equipe(this.formulario.controls['cmbEquipe'].value);
    texto = texto + this.txtCriterioSelecao + "\n\n * Relação de tickets selecionados pelo P.O. e análise:\n\n        ||Tickets ||Pontos  || Análise || Observação || O.S. correção ||\n";

    this._gdTicketSelecionado.forEach(ticket => {
      if( ticket.check2 == true ) {
        /* Se campo de texto txtObservacao não é nulo, seta observacao, caso contrario seta '-' */
        if( ticket.observacao == null ) {
            participantes = participantes + "        || #" + ticket.id + "   ||" + ticket.pontos + "   || " + ticket.analise + " || " + "-" + " || ";
        } else {
            participantes = participantes + "        || #" + ticket.id + "   ||" + ticket.pontos + "   || " + ticket.analise + " || " + ticket.observacao + " || ";
        }

        /* Se campo de texto txtOsCorrecao não é nulo, seta osCorrecao, caso contrario seta '-' */
        if( ticket.osCorrecao == null ) {
            participantes = participantes + "- ||\n";
        } else {
            participantes = participantes + "#" + ticket.osCorrecao + " ||\n";
        }
      }
    });

    texto = texto + participantes;

    if(this._gdErrosMelhorias.length > 0){
      texto = texto + "\n\n * Relação de Erros e Melhorias encontrados:\n\n        ||Ticket        ||Descrição ||\n";
      this._gdErrosMelhorias.forEach(ticketErroMelhoria => {
        texto = texto + "   || #" + ticketErroMelhoria.id + "   ||" + ticketErroMelhoria.description + "   ||\n";
      });
    }

    texto = texto + "\n * Sem mais para o momento, declara-se encerrada a reunião.";
    participantes = "";

    this.ataPreenchida.ticket = Number(this.formulario.controls['txtAta'].value );
    this.ataPreenchida.author = this.usuario.login;
    this.ataPreenchida.field = "comment";
    this.ataPreenchida.newValue = texto;
    this.ataPreenchida.data = DateField.dateFormat("dd/mm/yyyy", this.formulario.controls['dtData'].value);

    this.txtAtaPreview = texto;
    this.vbAtas = false;
    this.vbPreview = true;

  }

  previewChange() {
    this.ataPreenchida.newValue = this.txtAtaPreview;
  }

  alterarErrosMellhorias(row: any){
    this.txtTicketErroMelhoria = row.id;
    this.txtDescricao = row.description;
  }

  excluirErrosMellhorias(row: any){
    this._gdErrosMelhorias.splice(row,1);
    this._gdErrosMelhorias = [... this._gdErrosMelhorias];
  }

  inserirErroMelhoria(){
    let ticketerroMelhoria = new Ticket();
    ticketerroMelhoria.id = Number(this.txtTicketErroMelhoria)
    ticketerroMelhoria.description = this.txtDescricao;

    let duplicado: boolean = false;
    let index = -1;

    for (let i = 0; i < this._gdErrosMelhorias.length; i++) {
      if(this.txtTicketErroMelhoria == this._gdErrosMelhorias[i].id){
        index = i;
        duplicado = true;
        break;
      }
    }

    if(duplicado){
      this._alertService.question(NotificationConst.TITLE_ATENCAO,"Ticket já adicionado! deseja alterar informações?", () => {
        this._gdErrosMelhorias.splice(index,1)
        this._gdErrosMelhorias.push(ticketerroMelhoria);
        this.txtTicketErroMelhoria = "";
        this.txtDescricao = "";
        this._gdErrosMelhorias = [... this._gdErrosMelhorias];
      });
    }else{
      this._gdErrosMelhorias.push(ticketerroMelhoria);
      this.txtTicketErroMelhoria = "";
      this.txtDescricao = "";
    }

    this._gdErrosMelhorias = [... this._gdErrosMelhorias];

  }

  atualizaTicketsComprometidos() {
    this.totalDePontos = 0;
    this.totalDeOrdensDeServico = 0;

    this._gdTicket.forEach(ticket => {
      if( ticket.check ) {
        ticket.check2 = false;
        if(ticket.pontos == null)
          ticket.pontos = 0;

        this.totalDePontos += Number(ticket.pontos);
        this.totalDeOrdensDeServico += 1;
      }
    });
   }

  pesquisarTicketsComprometidos(){
    if(this.txtPesquisaTicketsComprometidos.trim() != ""){
      this._gdTicket.forEach(ticket => {
        if(ticket.id.toString() == this.txtPesquisaTicketsComprometidos){
          ticket.check = !ticket.check;
          this.atualizaTicketsComprometidos();

          if(!ticket.check){
            this.cktodosTicketsComprometidos = false;
          }

          this.txtPesquisaTicketsComprometidos = "";
        }
      });
    }else{
      this.listarTickets();
    }
  }


  pesquisarTicketsSelecionados(){
    if(this.txtPesquisaTicketsSelecionados.trim() != ""){
      this._gdTicketSelecionado.forEach(ticket => {
        if(ticket.id.toString() == this.txtPesquisaTicketsSelecionados){
          ticket.check = !ticket.check;
          if(!ticket.check){
            this.chkTodosTicketsSelecionados = false;
          }

          this.txtPesquisaTicketsSelecionados = "";
        }
      });
    }
  }

  async buscaUltimoTecnico(idTecnico: number){
    try {
      let res = await this._ordemServicoService.localizarUltimaSituacaoTecnico(idTecnico);
      if(AmfUtil.validarResponse(res)){
        this._gdTicket.forEach(auxTicket => {
          if(auxTicket.id == res.data.body['id']){
            auxTicket.nomeTecnico = res.data.body['tecnico'];
            auxTicket.nomeSituacao = res.data.body['situacao'];
          }
        });

        this.marcarTodosTicketsComprometidos = false;
        this.marcarTodosCheckTicketsComprometidos();
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }

  }

  async listarTickets(){
    this._gdTicketSelecionado = new Array();
    if(this.formulario.controls['cmbMilestone'].value == "")
      return;

      let milestone: Milestone = this._milestone.find(m => m.fkIdWebProjeto == this.formulario.controls['cmbMilestone'].value);
      let filtros = new Array();

      filtros.push(new Filtro(FiltroConst.TICKET_MILESTONE, milestone.name.toString()));
      filtros.push(new Filtro(FiltroConst.TICKET_SPRINT, this.formulario.controls['cmbSprint'].value == ""? null : this.formulario.controls['cmbSprint'].value));

      filtros.push(new Filtro(FiltroConst.TICKET_STATUS, Ticket.STATUS_CLOSED));
      filtros.push(new Filtro(FiltroConst.TICKET_TIPOIN, "^" + Ticket.TIPO_TAREFA + "$|^" + Ticket.TIPO_ERRO + "$|^" + Ticket.TIPO_ERRO_RETORNO + "$|^" + Ticket.TIPO_ERRO_PARADA + "$|^" + Ticket.TIPO_NP + "$" ));

      try {
        let res = await this._ticketService.listar(filtros);
        if(AmfUtil.validarResponse(res)){
          this._gdTicket = Object.assign(new Array(), res.data.body);
          if(this._gdTicket.length > 0){
            this.cktodosTicketsComprometidos = true;
            this.chkTodosTicketsSelecionados = true;
            this.btnExportarTicketsComprometidos = true;

            this._gdTicket.forEach(auxticket => {
              this.buscaUltimoTecnico(auxticket.id);
            });

          }else{
            this.cktodosTicketsComprometidos = false;
            this.chkTodosTicketsSelecionados = false;
            this.btnExportarTicketsComprometidos = false;
          }
        }else{
          this._gdTicket = new Array();
        }
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }

  }

  async localizarOS() {
    let formulario = this.formulario.value;
    if (formulario.txtAta == "") {
      return;
    }
    let id = Number(formulario.txtAta);
    try {
      let res = await this._ordemServicoService.localizar(id);
      if (AmfUtil.validarResponse(res)) {
        let os: OrdemServico = Object.assign(OrdemServico, res.data.body);
        this.tituloJanela = this.tituloBase + "[Descrição O.S: " + os.descricaoOS + "]"
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async localizarAta(){
    if(this.formulario.controls['cmbEquipe'].value != "" && this.formulario.controls['cmbMilestone'].value != "" && this.formulario.controls['cmbSprint'].value != ""){
      let filtros = new Array();
      let milestone: Milestone = this._milestone.find(m => m.fkIdWebProjeto == this.formulario.controls['cmbMilestone'].value);

      filtros.push(new Filtro(FiltroConst.TICKET_MILESTONE, milestone.name.toString()));
      filtros.push(new Filtro(FiltroConst.TICKET_SPRINT, this.formulario.controls['cmbSprint'].value));
      filtros.push(new Filtro(FiltroConst.TICKET_SUMMARY_LIKE, TicketChange.TIPO_REVIEW));
      try {
        let res = await this._ticketService.localizarTicketAtaReuniao(filtros);
        if(AmfUtil.validarResponse(res)){
          this.formulario.controls['txtAta'].setValue(res.data.body);
          await this.localizarOS();
        }else{
          this.formulario.controls['txtAta'].setValue("");
          this.tituloJanela = this.tituloBase;
        }
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    }
  }

  private loadFormulario(){
    let dataAtual = new Date();
    let dateFormat = dataAtual.getFullYear() + "-" +
    ((dataAtual.getMonth() + 1) > 9 ? dataAtual.getMonth() + 1 : "0" + (dataAtual.getMonth() + 1)) + "-" +
    (dataAtual.getDate() > 9 ? dataAtual.getDate() : "0" + dataAtual.getDate());

    this.vbAbas = true;
    this.vbPreview = false;

    this.formulario = new FormGroup({
      cmbEquipe: new FormControl('', Validators.required),
      cmbMilestone: new FormControl('', Validators.required),
      cmbSprint: new FormControl('', Validators.required),
      cmbLocal: new FormControl('Sala de desenvolvimento'),
      dtData: new FormControl(dateFormat, Validators.required),
      txtAta: new FormControl('', Validators.required)
    });

    this._participantes = new Array();
    this._gdErrosMelhorias = new Array();
    this._gdTicket = new Array();
    this._gdTicketSelecionado = new Array();
  }

  private async loadEquipes() {
    try {
      let res = await this._equipeService.listar(new Array());
      if (AmfUtil.validarResponse(res)) {
        this._equipes = Object.assign(new Array(), res.data.body);
        this._equipesSelectOptions = this._equipes.map(equipe => new Option(`${equipe.descricao}`, equipe.id.toString()));
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async loadMilestone(idEquipe: string) {
    let filtros = new Array<Filtro>();
    filtros.push(new Filtro(FiltroConst.MILESTONE_COMPLETED, "0"));
    filtros.push(new Filtro(FiltroConst.MILESTONE_DUE, "0"));
    filtros.push(new Filtro(FiltroConst.PROJETO_ID_EQUIPE, idEquipe));

    try {
      let res = await this._projetoService.listlistarMilestonear(filtros);

      if (AmfUtil.validarResponse(res)) {
        let milestone = res.data.body;

        this._milestone = milestone;
        this._milestoneSelectOptions = milestone.map((milestone: any) => new Option(`${milestone.name}`, milestone.fkIdWebProjeto));
      }
    } catch (e: any) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async listarParticipantes(listarMilestone: Boolean = false) {
    let formulario = this.formulario.value;
    if (formulario.cmbEquipe == "") {
      return;
    }
    let equipe: Equipe = this._equipes.find(equipe => equipe.id == formulario.cmbEquipe) || new Equipe();
    let idEquipe: string = "";

    let filtros = new Array<Filtro>();

    this.txtCriterioSelecao = equipe.criterioSelecao;
    this.formulario.controls['cmbSprint'].setValue('');
    idEquipe = formulario.cmbEquipe.toString();

    filtros.push(new Filtro(FiltroConst.USUARIO_EQUIPE, idEquipe));
    filtros.push(new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N"));

    try {
      let res = await this._usuarioService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._participantes = Object.assign(new Array(), res.data.body);
      }
      if (listarMilestone) {
        this.loadMilestone(equipe.id.toString());
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  changeTabButton(tab: string) {
    switch (tab){
      case "tabAcao":

      break;
      case "tabAnalise":

      break;
      case "tabIndicadores":

      break;
      default:

      break;
    }
  }

  marcarTodosCheckParticipantes() {
    if (this.marcarTodosParticipantes) {
      this.marcarTodosParticipantes = false;
      this._participantes.forEach(linha => {
        linha.check = false;
      });

    } else {
      this.marcarTodosParticipantes = true;
      this._participantes.forEach(linha => {
        linha.check = true;
      });
    }
  }

  marcarTodosCheckTicketsComprometidos() {
    this._gdTicketSelecionado = new Array();
    if (this.marcarTodosTicketsComprometidos) {
      this.marcarTodosTicketsComprometidos = false;
      this._gdTicket.forEach(linha => {
        linha.check = false;
        this.selecionarTicket(linha, false)
      });

    } else {
      this.marcarTodosTicketsComprometidos = true;
      this._gdTicket.forEach(linha => {
        linha.check = true;
        this.selecionarTicket(linha, true)
      });
    }
    this.atualizaTicketsComprometidos();
    this.atualizarMarcarTodosTicketsSelecionados();
  }

  marcarTodosCheckTicketsSelecionados(){
    if (this.marcarTodosTicketsSelecionados) {
      this.marcarTodosTicketsSelecionados = false;
      this._gdTicketSelecionado.forEach(linha => {
        linha.check = false;
      });

    } else {
      this.marcarTodosTicketsSelecionados = true;
      this._gdTicketSelecionado.forEach(linha => {
        linha.check = true;
      });
    }
  }

  chkMarcar_changeparticipantes(row: any) {
    this._participantes.forEach(linha => {
      if (linha.id == row.id) {
        if (linha.check) {
          linha.check = false;
        } else {
          linha.check = true;
        }
      }
    });

  }

  selecionarTicket(row: any, inserir: boolean){
    let ticket = Object.assign(new Ticket(),row);

    if(!inserir){
        this._gdTicketSelecionado.splice(this._gdTicketSelecionado.findIndex(item => item.id === row.id), 1);
        return;
    }
    let ticketTmp = Object.assign(new Ticket(), ticket)
      if(ticket.check){
        if(ticketTmp.osCorrecao != null){
          ticketTmp.check2 = true;
          ticketTmp.analise = "Não aceita";
        }else if(ticketTmp.nomeSituacao == "FINALIZADA" || ticketTmp.nomeSituacao == "ATUALIZACAO"){
          ticketTmp.check2 = true;
          ticketTmp.analise = "Aceita";
        }else{
          ticketTmp.analise = "Aceita";
        }
      }
    this._gdTicketSelecionado.push(ticketTmp);
    this.atualizarMarcarTodosTicketsSelecionados();
  }

  chkMarcar_changeTicketsComprometidos(row: any) {
    this._gdTicket.forEach(linha => {
      if (linha.id == row.id) {
        if (linha.check) {
          this.selecionarTicket(linha, false)
          linha.check = false;
        } else {
          this.selecionarTicket(linha, true)
          linha.check = true;
        }
      }
    });
    this.atualizaMarcarTodosTicketsComprometidos();
    this.atualizaTicketsComprometidos();
  }

  atualizaMarcarTodosTicketsComprometidos(){
    this.marcarTodosTicketsComprometidos = this._gdTicket.filter(linha => !linha.check).length <= 0;
  }

  atualizarMarcarTodosTicketsSelecionados(){
    this.marcarTodosTicketsSelecionados = this._gdTicketSelecionado.filter(linha => !linha.check).length <= 0;
  }

  atualizarMarcarTodosParticipantes(){
    this.marcarTodosParticipantes = this._participantes.filter(linha => !linha.check).length <= 0;
  }

  chkMarcar_changeTicketsSelecionados(row: any) {
    this._gdTicketSelecionado.forEach(linha => {
      if (linha.id == row.id) {
        if (linha.check) {
          linha.check = false;
        } else {
          linha.check = true;
        }
      }
    });
    this.atualizarMarcarTodosTicketsSelecionados();
  }

  confirmarCancelar() {
    this._alertService.questionYesNo(NotificationConst.TITLE_ATENCAO, "Deseja confirmar a limpeza dos dados ?", () => {
      this.loadFormulario();
    }, () => {});
  }

  inserirObservacao(row: any, valor: string){
    this._gdTicketSelecionado.forEach(ticket => {
      if(ticket.id == row.id){
        ticket.observacao = valor;
      }
    })
  }

  inserirCorrecao(row: any, valor: string){
    this._gdTicketSelecionado.forEach(ticket => {
      if(ticket.id == row.id){
        ticket.osCorrecao = valor;
      }
    })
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
