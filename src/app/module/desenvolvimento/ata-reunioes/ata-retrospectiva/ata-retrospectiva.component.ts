import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { TicketChangeService } from 'src/app/service/web/ticket-change.service';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { AtaAcaoCorretiva } from 'src/app/model/web/ata-acao-corretiva';
import { AtaAnaliseRisco } from 'src/app/model/web/ata-analise-risco';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { AlertService } from 'src/app/service/shared/alert.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TicketService } from 'src/app/service/web/ticket.service';
import { TicketChange } from 'src/app/model/trac/ticket-change';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { Component, HostListener } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { DateField } from 'src/app/util/date-field-util';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Option } from 'src/app/model/shared/option';
import { Usuario } from 'src/app/model/web/usuario';

import { Equipe } from 'src/app/model/web/equipe';
import { AmfUtil } from 'src/app/util/amf-util';
import { AtaAcaoCorretivaService } from 'src/app/service/web/ata-acao-corretiva.service';
import { AtaAnaliseRiscoService } from 'src/app/service/web/ata-analise-riscoservice';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-ata-retrospectiva',
  templateUrl: './ata-retrospectiva.component.html',
  styleUrls: ['./ata-retrospectiva.component.scss']
})
export class AtaRetrospectivaComponent {
  formulario!: FormGroup;

  _milestoneSelectOptions = new Array();
  _equipesSelectOptions = new Array();
  _indicadoresProjeto = new Array();
  _equipes = new Array<Equipe>();
  _milestone = new Array();
  _participantes = new Array();
  _acaoCorretiva = new Array();
  _analiseRisco = new Array();

  selected: any[] = [];

  salvarSemExportar: boolean = false;
  habilitarSalvar: boolean = false;
  chkEnviarLink: boolean = false;
  ativaTxtAta: boolean = false;
  btnExportar: boolean = false;
  telaPreview: boolean = false;
  alterou: boolean = false;
  vbAnexo: boolean = false;
  vbAbas: boolean = false;

  bntNovoAnalise: boolean = false;
  marcarTodos: boolean = false;
  bntNovaAcao: boolean = false;
  visible: boolean = false;

  ataPreenchida: TicketChange = new TicketChange();
  usuario: Usuario = new Usuario();

  txtNumeroRevisao: string = "";
  tabSelecionada: string = "";
  txtOQueFoiBom: string = "";
  txtAtaPreview: string = "";
  nomeEquipe: string = "";

  dataAcaoCorretiva: string = "";
  tituloJanela: string = "";
  tituloBase: string = "";
  status: string = "";
cardName: string = "ata-retrospectiva"

  colunasParticipantesCheck = [
    { name: 'Marcar', prop: 'check', width: '100' },
  ]

  colunasParticipantes = [
    { name: 'Nome', prop: 'nome', width: '150' },
    { name: 'Currículo', prop: 'urlCurriculo', width: '800' },
    { name: 'Email', prop: 'email', width: '150' },
  ];

  colunasIndicadores = [
    { name: 'Indicador', prop: 'indicador', width: '200' },
    { name: 'Critério de Decisão', prop: 'criterioDecisao', width: '800' },
    { name: 'Meta', prop: 'meta', width: '100' },
    { name: 'Realizado', prop: 'realizado', width: '100' },
    { name: 'Análise', prop: 'analise', width: '150' },
  ];

  sprint: Option[] = [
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

  situacaoOption = [
    { value: "Pendente" },
    { value: "Finalizada" }
  ];

  constructor(private _ataAcaoCorretivaService: AtaAcaoCorretivaService,
    private _ataAnaliseRiscoService: AtaAnaliseRiscoService,
    private _notificationService: NotificationService,
    private _ordemServicoService: OrdemServicoService,
    private _ticketChangeService: TicketChangeService,
    private _usuarioStorage: UsuarioStorageService,
    private _utilitarioService: UtilitarioService,
    private _projetoService: ProjetoService,
    private _usuarioService: UsuarioService,
    private _equipeService: EquipeService,
    private _ticketService: TicketService,
    private _alertService: AlertService,
    private _cardManagerService: CardmanagerService
  ) {
    this.loadFormulario();
  }

  open(){
    this.tituloBase = "Ata de Retrospectiva";
    this.tituloJanela = this.tituloBase;
    this.usuario = this._usuarioStorage.get();
    this.vbAbas = true;
    this.telaPreview = false;
    this.chkEnviarLink = true;
    this.loadEquipes();
    this.visible = true;
  }

  loadFormulario() {
    let dataAtual = new Date();
    let dateFormat = dataAtual.getFullYear() + "-" +
      ((dataAtual.getMonth() + 1) > 9 ? dataAtual.getMonth() + 1 : "0" + (dataAtual.getMonth() + 1)) + "-" +
      (dataAtual.getDate() > 9 ? dataAtual.getDate() : "0" + dataAtual.getDate());

    this.formulario = new FormGroup({
      cmbEquipe: new FormControl('', Validators.required),
      cmbMilestone: new FormControl('', Validators.required),
      cmbSprint: new FormControl('', Validators.required),
      cmbLocal: new FormControl('Sala de desenvolvimento'),
      dtData: new FormControl(dateFormat, Validators.required),
      txtAta: new FormControl('', Validators.required),
      txtInicio: new FormControl(''),
      txtPausa: new FormControl(''),
      txtRetomada: new FormControl(''),
      txtTermino: new FormControl(''),
    });

    this.ataPreenchida = new TicketChange;
    this._acaoCorretiva = [];
    this._analiseRisco = [];
    this._participantes = [];
    this._indicadoresProjeto = [];

    this.txtOQueFoiBom = "";
    this.txtNumeroRevisao = "";

    this.habilitarSalvar = false;
    this.telaPreview = false;
    this.vbAbas = true;
  }

  async loadEquipes() {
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

  async loadMilestone(idEquipe: string) {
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
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message
      );
    }
  }

  async localizaEquipe(idEquipe: number) {
    try {
      let res = await this._equipeService.listar(new Array());
      if (AmfUtil.validarResponse(res)) {
        this._equipes = Object.assign(new Array(), res.data.body);
        let equipe = this._equipes.find(equipe => equipe.id == idEquipe) || new Equipe();
        return equipe.descricao;
      }
      return "";
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      return "";
    }
  }

  async listarParticipantes(listarMilestone: boolean = false) {
    let formulario = this.formulario.value;
    if (formulario.cmbEquipe == "") {
      return;
    }
    let equipe: Equipe = this._equipes.find(equipe => equipe.id == formulario.cmbEquipe) || new Equipe();
    let idEquipe: string = "";
    this.formulario.controls['cmbSprint'].setValue('');
    idEquipe = formulario.cmbEquipe;
    let filtros = new Array<Filtro>();
    filtros.push(new Filtro(FiltroConst.USUARIO_EQUIPE, idEquipe));
    filtros.push(new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N"));

    try {
      let res = await this._usuarioService.listar(filtros);

      if (AmfUtil.validarResponse(res)) {
        this._participantes = Object.assign(new Array(), res.data.body);

        this.marcarTodos = true;
        this._participantes.forEach(participante => {
          if (participante.email == null) {
            this.marcarTodos = false;
            participante.check = false;
          } else {
            participante.check = true;
          }
        });

        this.listarOQueFoiBom();

      }

      if (!this.marcarTodos) {
        this._notificationService.error(NotificationConst.TITLE_ATENCAO, "Existem participantes que não possui e-mail cadastrado!");
      }

      if (listarMilestone) {
        this.loadMilestone(equipe.id.toString());
      }

    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async listarOQueFoiBom() {
    let formulario = this.formulario.value

    if (formulario.cmbEquipe == "") {
      return;
    }
    try {
      let res = await this._equipeService.localizar(formulario.cmbEquipe);

      if (AmfUtil.validarResponse(res)) {
        let oqueFoiBom = res.data.body;
        this.txtOQueFoiBom = oqueFoiBom.oQueFoiBom;
      }

    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  verificaAlterou() {
    this.alterou = true;
  }

  async localizarAta() {
    let formulario = this.formulario.value;

    if (formulario.cmbEquipe && formulario.cmbMilestone && formulario.cmbSprint) {
      let milestone = this._milestone.find(milestone => milestone.fkIdWebProjeto == formulario.cmbMilestone).name;
      let filtros = new Array<Filtro>();
      filtros.push(new Filtro(FiltroConst.TICKET_MILESTONE, milestone));
      filtros.push(new Filtro(FiltroConst.TICKET_SPRINT, formulario.cmbSprint));
      filtros.push(new Filtro(FiltroConst.TICKET_SUMMARY_LIKE, TicketChange.TIPO_RETROSPECTIVA));

      try {
        let res = await this._ticketService.localizarTicketAtaReuniao(filtros);
        if (AmfUtil.validarResponse(res)) {
          this.formulario.controls['txtAta'].setValue(res.data.body as String);
          this.localizarOS();
        } else {
          this.formulario.controls['txtAta'].setValue("");
          this.tituloJanela = this.tituloBase;
          this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Ticket de Ata de Retrospectiva de Ticket não encontrado.");
        }

        this.ativaTxtAta = true;

      } catch (error: any) {
        this._alertService.message(NotificationConst.TITLE_DEFAULT, error.message);
        console.error(error);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    }
  }

  async localizarOS() {
    let formulario = this.formulario.value;

    if (!formulario.txtAta) {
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

  selectParticipantes(event: any) {
    this.selected = event.selected;
  }

  marcarTodosCheck() {
    if (this.marcarTodos) {
      this.marcarTodos = false;
      this._participantes.forEach(linha => {
        linha.check = false;
      });

    } else {
      this.marcarTodos = true;
      this._participantes.forEach(linha => {
        linha.check = true;
      });
    }
  }

  chkMarcar_change(row: any) {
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

  async listarMetas() {
    let formulario = this.formulario.value;
    switch (formulario.cmbSprint) {
      case "1":
      case "2":
      case "3":
        this.vbAnexo = true;
        break;
      default:
        this.vbAnexo = false;
        break;
    }

    if (!formulario.cmbSprint || !formulario.cmbMilestone || !formulario.cmbEquipe) {
      this.habilitarSalvar = false;
      return;
    }
    this.habilitarSalvar = true;
    let sprint: string = formulario.cmbSprint;

    try {
      let milestone = this._milestone.find(milestone => milestone.fkIdWebProjeto == formulario.cmbMilestone).name;
      let res = await this._projetoService.listarIndicadoresRestrospectiva(milestone, sprint);
      if (AmfUtil.validarResponse(res)) {
        this._indicadoresProjeto = Object.assign(new Array(), res.data.body);
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async listarGridAcaoCorretiva() {
    let formulario = this.formulario.value;

    if (!formulario.cmbEquipe || !formulario.cmbMilestone) {
      return;
    }

    let filtros = new Array<Filtro>();
    filtros.push(new Filtro(FiltroConst.ATA_ACAO_CORRETIVA_IDEQUIPE, formulario.cmbEquipe));
    filtros.push(new Filtro(FiltroConst.ATA_ACAO_CORRETIVA_IDPROJETO, formulario.cmbMilestone));

    try {
      let res = await this._ataAcaoCorretivaService.listar(filtros);

      if (AmfUtil.validarResponse(res)) {
        let _acaoCorretiva = Object.assign(new Array(), res.data.body);
        let idx = 0;
        _acaoCorretiva.forEach((acao: any) => {
          acao.idx = idx++;
          if (acao.status == "Pendente") {
            acao.disable = true;
          }
        });
        this._acaoCorretiva = [..._acaoCorretiva];
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async listarGridAnaliseRisco() {
    let formulario = this.formulario.value;

    if (!formulario.cmbEquipe || !formulario.cmbMilestone) {
      return;
    }

    let filtros = new Array<Filtro>();
    filtros.push(new Filtro(FiltroConst.ATA_ANALISE_RISCO_IDEQUIPE, formulario.cmbEquipe));
    filtros.push(new Filtro(FiltroConst.ATA_ANALISE_RISCO_IDPROJETO, formulario.cmbMilestone));

    try {
      let res = await this._ataAnaliseRiscoService.listar(filtros);

      if (AmfUtil.validarResponse(res)) {
        let _analiseRisco = Object.assign(new Array<AtaAcaoCorretiva>(), res.data.body);
        let idx = 0;
        _analiseRisco.forEach((analise: any) => {
          analise.idx = idx++;
          if (analise.situacao == "Pendente") {
            analise.disable = true;
          }
        });
        this._analiseRisco = [..._analiseRisco];
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  changeTabButton(tab: string) {
    switch (tab){
      case "tabAcao":
        this.bntNovaAcao = true;
        this.bntNovoAnalise = false;
      break;
      case "tabAnalise":
        this.bntNovaAcao = false;
        this.bntNovoAnalise = true;
      break;
      case "tabIndicadores":
        this.bntNovaAcao = false;
        this.bntNovoAnalise = false;
        this.listarMetas();
      break;
      default:
        this.bntNovaAcao = false;
        this.bntNovoAnalise = false;
      break;
    }
  }

  verificaPendencia() {
    let retorno = true;
    if (this._acaoCorretiva.length > 0) {
      this._acaoCorretiva.forEach(acao => {
        if (acao.dataAcaoCorretiva == null || acao.dataAcaoCorretiva == "" ||
          acao.fonte == null || acao.fonte == "" ||
          acao.acao == null || acao.acao == "" ||
          acao.status == null || acao.status == "" ||
          acao.responsavel == null || acao.responsavel == "" ||
          acao.dataPrazo == null || acao.dataPrazo == "") {
          this._notificationService.warning(NotificationConst.TITLE_WARNING, "Existem campos em branco na Grid de ação corretiva!");
          this.salvarSemExportar = false;
          retorno = false;
        }
      });
    }
    if (this._analiseRisco.length > 0) {
      this._analiseRisco.forEach(analise => {
        if (analise.dataIdentificacao == null || analise.dataIdentificacao == "" ||
          analise.ocorrencia == null || analise.ocorrencia == "" ||
          analise.analise == null || analise.analise == "") {
          this._notificationService.warning(NotificationConst.TITLE_WARNING, "Existem campos em branco na Grid de Análise Risco!");
          this.salvarSemExportar = false;
          retorno = false;
        }
      });
    }
    return retorno;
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

  obterDiaDaSemana3Carac(data: string) {
    let dia = new Date(data);
    let diasDaSemana = new Array("Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab");
    return diasDaSemana[dia.getDay() + 1];
  }

  async preVisualizarAta() {
    if (await this.verificaPendencia() == false) {
      return;
    }
    this.validarEmails();
    if (this.chkEnviarLink && await this.validarEmails() == false) {
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Algum(ns) participante(s) não possui(em) e-mail cadastrado!");
      this.btnExportar = false;
      this.salvarSemExportar = false;
    } else {
      this.btnExportar = true;
    }

    this.ataPreenchida = new TicketChange;
    let participantes: string = "";
    let texto: string = "";
    let pausaHorario: string = "";
    let formulario = this.formulario.value;

    // Data, horário e local
    if (formulario.txtPausa != "" && formulario.txtRetomada != "" && formulario.inicio != "" && formulario.txtTermino != "") {
      pausaHorario = "(com pausa entre " + formulario.txtPausa + " e " + formulario.txtRetomada + ")";
    }

    texto = " * Data: " + DateField.dateFormat("dd/mm/yyyy", formulario.dtData) + "  " + this.obterDiaDaSemana3Carac(formulario.dtData) + "  Início: " + formulario.txtInicio + "h  Término: " + formulario.txtTermino + "h " + pausaHorario + "\n";
    texto = texto + " * Local: " + formulario.cmbLocal + "\n\n";

    // Participantes
    texto = texto + " *  '''Participantes:''' ";
    this.ataPreenchida.emailsDosParticipantes = new Array();

    this._participantes.forEach(participante => {
      if (participante.check) {
        participantes = participantes + " " + "[" + participante.urlCurriculo + " " + participante.nome + "],";
        this.ataPreenchida.emailsDosParticipantes.push(participante.email);
      }
    });

    participantes = participantes.substring(0, participantes.length - 1); //retira a ultima virgula
    texto = texto.toString() + participantes.toString();

    //  Análise dos indicadores do projeto:
    texto = texto + "\n\n *  Análise dos indicadores do projeto:\n\n";
    texto = texto + "|| '''INDICADOR''' || '''CRITÉRIO DE DECISÃO''' || '''META''' || '''REALIZADO''' || '''ANÁLISE''' ||\n";

    if (this._indicadoresProjeto.length != 0) {
      let indicadoresProjeto: Array<any> = this._indicadoresProjeto;

      indicadoresProjeto.forEach(search => {
        texto = texto + "|| " + search.indicador + " || " + search.criterioDecisao + " || " + search.meta + " || " + search.realizado + " || " + (search.analise != null ? search.analise : " ") + " ||\n";
      });
    } else {
      texto = texto + "|||||||| Nenhum risco identificado ||||\n";
    }

    // Análise de Risco
    texto = texto + "\n * Análise de riscos:\n\n";
    texto = texto + "|| Data de Identificação || Risco || Ocorrência || Análise ||\n";

    if (this._analiseRisco.length != 0) {
      let analiseRisco: Array<any> = this._analiseRisco;

      analiseRisco.forEach(procurar => {
        let data: Date = new Date(procurar.dataIdentificacao);
        let dataAnaliseRisco: Date = data;
        let dataAnaliseRisco2: string = DateField.dateToString(dataAnaliseRisco, "DD/MM/YYYY");
        texto = texto + "|| " + dataAnaliseRisco2 + " || " + procurar.risco + " || " + procurar.ocorrencia + " || " + procurar.analise + " ||\n";

      });
    } else {
      texto = texto + "|||||||| Nenhum risco identificado ||\n";
    }

    // Ações corretivas

    texto = texto + "\n * Ações corretivas:\n\n";
    texto = texto + "|| Data || Fonte || Ação || Ocorrência || Status || Responsável || Prazo ||\n";

    if (this._acaoCorretiva.length != 0) {
      let acaoCorretiva: Array<any> = this._acaoCorretiva;

      acaoCorretiva.forEach(verificar => {
        let dataAcao: Date = new Date(verificar.dataAcaoCorretiva);
        let dataAcao2: string = DateField.dateToString(dataAcao, "DD/MM/YYYY");
        let dataAcao3: Date = new Date(verificar.dataPrazo);
        let dataAcao4: string = DateField.dateToString(dataAcao3, "DD/MM/YYYY");
        texto = texto + "|| " + dataAcao2 + " || " + verificar.fonte + " || " + verificar.acao + " || " + verificar.ocorrencia + " || " + verificar.status + " || " + verificar.responsavel + " || " + dataAcao4 + " ||\n";

      });
    } else {
      texto = texto + "|||||| Sem ações corretivas ||||||||||\n\n";
    }

    // O que foi bom
    texto = texto + "\n* '''O que foi bom e o que pode melhorar''':\n";
    texto = texto + this.txtOQueFoiBom.toString() + "\n";

    // Anexos
    if(formulario.cmbSprint.toString() == "4"){
          texto = texto + "\n * '''Apresentação dos Indicadores''':\n";

          if (formulario.cmbEquipe == "" || formulario.cmbMilestone == "") {
            this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Existem campos em branco que devem ser preenchidos !");
            return;
          }
          let urlItens: string = this._milestone.find(milestone => milestone.fkIdWebProjeto == formulario.cmbMilestone).projeto.urlItensConfiguracao;
          const QUANT_CHARS_REVISAO_GIT: number = 40;
          let queryString: string = "@";
          if (this.txtNumeroRevisao != "" && this.txtNumeroRevisao.length == QUANT_CHARS_REVISAO_GIT) {
            queryString = "?rev=";
          }
          let equipe = this._equipes.find(equipe => equipe.id == formulario.cmbEquipe) || new Equipe();
          let equipeDescricao = equipe.descricao;

          if (formulario.cmbEquipe == 1 || formulario.cmbEquipe == 10 || formulario.cmbEquipe == 15 || formulario.cmbEquipe == 16) {
            var indicadores: string = "[" + urlItens + "/blob/" + this.txtNumeroRevisao + "/Indicadores" + equipeDescricao + ".pdf" + " Indicadores]";
          } else {
            var indicadores: string = "[" + urlItens + "/Indicadores" + equipeDescricao + ".pdf" + queryString + this.txtNumeroRevisao + " Indicadores]";
          }

          texto = texto + "  * " + indicadores + "\n";
    }

    texto = texto + "\n\n * Sem mais para o momento, declara-se encerrada a reunião.";

    this.ataPreenchida.ticket = Number(formulario.txtAta);
    this.ataPreenchida.author = this.usuario.login;
    this.ataPreenchida.field = "comment";
    this.ataPreenchida.newValue = texto;
    this.ataPreenchida.data = formulario.dtData;

    this.txtAtaPreview = texto;
    this.vbAbas = false;
    this.telaPreview = true;
  }

  voltarTelaAbas() {
    this.txtAtaPreview = "";
    this.vbAbas = true;
    this.telaPreview = false;
  }

  async chkEnviarLink_change() {
    if (this.chkEnviarLink && await this.validarEmails() == false) {
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Algum(ns) participante(s) não possui(em) e-mail cadastrado!");
      this.btnExportar = false;
    } else {
      this.btnExportar = true;
    }
  }

  async salvarGridAcaoCorretiva(parametro: boolean) {
    this.salvarSemExportar = parametro;
    if (parametro) {
      await this.verificaPendencia();
      if (!this.salvarSemExportar) {
        return;
      }
    }

    try {
      let milestone = this._milestone.find(milestone => milestone.fkIdWebProjeto == this.formulario.controls['cmbMilestone'].value).projeto.id;
      let res = await this._ataAcaoCorretivaService.salvarLista(this._acaoCorretiva, milestone);

      if (res != null) {
        this._acaoCorretiva = Object.assign(new Array<AtaAcaoCorretiva>(), res.data.body);
        await this.salvarGridAnaliseRisco();
      }

    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async salvarGridAnaliseRisco() {
    try {
      let milestone = this._milestone.find(milestone => milestone.fkIdWebProjeto == this.formulario.controls['cmbMilestone'].value).projeto.id;
      let res = await this._ataAnaliseRiscoService.salvarLista(this._analiseRisco, milestone);

      if (res != null) {
        this._analiseRisco = Object.assign(new Array<AtaAnaliseRisco>(), res.data.body);
        this.salvarOQueFoiBom();
      }

    } catch (error: any) {
      console.error();
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async salvarOQueFoiBom() {
    if (this.txtOQueFoiBom != "") {
      try {
        let res = await this._equipeService.salvarOQueFoiBom(this.txtOQueFoiBom, this.formulario.controls['cmbEquipe'].value);
        if (res != null) {
          if (!this.salvarSemExportar) {
            this.exportar();
          } else {
            this.listarGridAcaoCorretiva();
            this.listarGridAnaliseRisco();
          }
        }
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    }
  }

  async exportar() {
    this.ataPreenchida.tipo = TicketChange.TIPO_RETROSPECTIVA;
    this.ataPreenchida.enviaEmail = this.chkEnviarLink;

    try {
      let res = await this._ticketChangeService.inserir(this.ataPreenchida);

      if (AmfUtil.validarResponse(res)) {
        this.telaPreview = true;
        this.vbAbas = false;

        this.txtAtaPreview = "";
        this.loadFormulario()

        this.ataPreenchida = Object.assign(TicketChange, res.data.body);

        let mensagem: string = "Ata cadastrada com sucesso!";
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

  validador() {
    this.txtNumeroRevisao = this.txtNumeroRevisao.replace(/[^a-zA-Z 0-9]+/g, "");
  }

  redirecionarLink(tipoRedirecionamento: string) {
    if (!this.formulario.controls['cmbEquipe'].value || !this.formulario.controls['cmbMilestone'].value || this.txtNumeroRevisao == "") {
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "")
    }

    let equipe: Equipe = this._equipes.find(equipe => equipe.id == this.formulario.controls['cmbEquipe'].value) || new Equipe();

    let urlItens: string = this._milestone.find(milestone => milestone.fkIdWebProjeto == this.formulario.controls['cmbMilestone'].value).projeto.urlItensConfiguracao;
    urlItens = urlItens.replace("source:", "http://projetos.sgsistemas.com.br/sgsistemas/browser/");
    let link = "";

    if (equipe.id == 1 || equipe.id == 10 || equipe.id == 15 || equipe.id == 16) {
      if (tipoRedirecionamento == "Indicadores") {
        link = urlItens + "/blob/" + this.txtNumeroRevisao + "/" + "Indicadores" + equipe.descricao + ".pdf";
      } else if (tipoRedirecionamento == "Retrabalho") {
        link = urlItens + "/blob/" + this.txtNumeroRevisao + "/" + "Retrabalho" + equipe.descricao + ".pdf";
      } else {
        link = urlItens + "/blob/" + this.txtNumeroRevisao + "/" + "CleanCode" + equipe.descricao + ".pdf";
      }
    }else{
      if (tipoRedirecionamento == "Indicadores") {
        link = urlItens + "/Indicadores" + equipe + ".pdf?rev=" + this.txtNumeroRevisao;
      } else if (tipoRedirecionamento == "Retrabalho") {
        link = urlItens + "/Retrabalho" + equipe + ".pdf?rev=" + this.txtNumeroRevisao;
      } else {
        link = urlItens + "/CleanCode" + equipe + ".pdf?rev=" + this.txtNumeroRevisao;
      }
    }

    window.open(link, "_blank");
  }

  previewChange() {
    this.ataPreenchida.newValue = this.txtAtaPreview;
  }

  adicionarAcaoCorretiva() {
    this.buscarDataServidor();
  }

  async buscarDataServidor() {
    try {
      let res = await this._utilitarioService.dataAtual("YYYY-MM-DD");

      if (AmfUtil.validarResponse(res)) {
        let dataAtual: Date = new Date(res.data.body);
        let itensDefault = new AtaAcaoCorretiva;

        itensDefault.fkIdWebEquipe = (this.formulario.controls['cmbEquipe'].value);
        itensDefault.status = "Pendente";
        this.status = itensDefault.status;
        itensDefault.dataAcaoCorretiva = dataAtual.getFullYear() + "-" +
          ((dataAtual.getMonth() + 1) > 9 ? dataAtual.getMonth() + 1 : "0" + (dataAtual.getMonth() + 1)) + "-" +
          (dataAtual.getDate() > 9 ? dataAtual.getDate() : "0" + dataAtual.getDate());
        this.dataAcaoCorretiva = itensDefault.dataAcaoCorretiva;
        itensDefault.fkIdProjetoAtivo = (this.formulario.controls['cmbMilestone'].value);
        itensDefault.fkIdUsuario = this.usuario.id;
        let idx = this._acaoCorretiva.length + 1;
        itensDefault.idx = idx;
        itensDefault.disable = true;

        this._acaoCorretiva.push(itensDefault);
        this._acaoCorretiva = [... this._acaoCorretiva];
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  adicionarAnaliseRisco(): void {
    this.buscarDataServidorRisco();
  }

  async buscarDataServidorRisco() {
    try {
      let res = await this._utilitarioService.dataAtual("YYYY-MM-DD");

      if (AmfUtil.validarResponse(res)) {
        let dataAtual: Date = new Date(res.data.body);
        let itensDefault = new AtaAnaliseRisco;

        itensDefault.situacao = "Pendente";
        itensDefault.dataIdentificacao = dataAtual.getFullYear() + "-" +
          ((dataAtual.getMonth() + 1) > 9 ? dataAtual.getMonth() + 1 : "0" + (dataAtual.getMonth() + 1)) + "-" +
          (dataAtual.getDate() > 9 ? dataAtual.getDate() : "0" + dataAtual.getDate());
        itensDefault.fkIdProjetoAtivo = (this.formulario.controls['cmbEquipe'].value);
        itensDefault.fkIdUsuario = this.usuario.id;
        itensDefault.idx = this._analiseRisco.length + 1;;
        itensDefault.disable = true;

        this._analiseRisco.push(itensDefault);
        this._analiseRisco = [... this._analiseRisco];
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  finalizarAcaoCorretiva(row: any) {
    this._alertService.questionYesNo(NotificationConst.TITLE_ATENCAO, "Deseja alterar o status da Ação Corretiva para finalizada ?", () => this.finalizarAcaoCorretivaPut(row), () => {});
  }

  async finalizarAcaoCorretivaPut(row: any) {
    try {
      let res = await this._ataAcaoCorretivaService.alterarStatus(row.id ? row.id : 0, 'Finalizada');
      if (AmfUtil.validarResponse(res)) {
        this._notificationService.success("***Confirmação**", res.data.body);
        this.listarGridAcaoCorretiva();
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  finalizarAnaliseRisco(row: any) {
    this._alertService.questionYesNo(NotificationConst.TITLE_ATENCAO, "Deseja finalizar a Análise de risco ?", () => this.finalizarAnaliseRiscoPut(row), () => {});
  }

  async finalizarAnaliseRiscoPut(row: any) {
    try {
      let res = await this._ataAnaliseRiscoService.alterarStatus(row.id ? row.id : 0, 'Finalizada');

      if (AmfUtil.validarResponse(res)) {
        this._notificationService.success("***Confirmação**", res.data.body);
        this.listarGridAnaliseRisco();
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  salvaNoArray(row: any, coluna: string, value: string) {
    console.log(value);
    this._acaoCorretiva.forEach(acao => {
      if (row.idx == acao.idx) {
        switch (coluna) {
          case "dataAcaoCorretiva":
            acao.dataAcaoCorretiva = value;
            break;
          case "fonte":
            acao.fonte = value;
            break;
          case "acao":
            acao.acao = value;
            break;
          case "ocorrencia":
            acao.ocorrencia = value;
            break;
          case "status":
            let valor = value.substring(3)
            acao.status = valor;
            break;
          case "responsavel":
            acao.responsavel = value;
            break;
          case "dataPrazo":
            acao.dataPrazo = value;
            break;
          default:
            break;
        }
      }
    });
  }

  salvaNoArray2(row: any, coluna: string, value: any) {
    this._acaoCorretiva.forEach(acao => {
      if (row.idx == acao.idx) {
        switch (coluna) {
          case "dataAcaoCorretiva":
            acao.dataAcaoCorretiva = value;
            break;
          case "fonte":
            acao.fonte = value;
            break;
          case "acao":
            acao.acao = value;
            break;
          case "ocorrencia":
            acao.ocorrencia = value;
            break;
          case "status":
            let valor = value.substring(3)
            acao.status = valor;
            break;
          case "responsavel":
            acao.responsavel = value;
            break;
          case "dataPrazo":
            acao.dataPrazo = value;
            break;
          default:
            break;
        }
      }
    });
  }

  salvaNoArrayRisco(row: any, coluna: string, value: string) {
    this._analiseRisco.forEach(analise => {
      if (row.idx == analise.idx) {
        switch (coluna) {
          case "dataIdentificacao":
            analise.dataIdentificacao = value;
            break;
          case "risco":
            analise.risco = value;
            break;
          case "ocorrencia":
            analise.ocorrencia = value;
            break;
          case "analise":
            analise.analise = value;
            break;
          case "situacao":
            let valor = value.substring(3)
            analise.situacao = valor;
            break;
          default:
            break;
        }
      }
    });
  }

  confirmarCancelar() {
    this._alertService.questionYesNo(NotificationConst.TITLE_ATENCAO, "Deseja confirmar a limpeza dos dados ?", () => {
      this.loadFormulario();
    }, () => {});
  }

  onClose(){
    this._milestoneSelectOptions = new Array();
    this._equipesSelectOptions = new Array();
    this._indicadoresProjeto = new Array();
    this._equipes = new Array<Equipe>();
    this._milestone = new Array();
    this._participantes = new Array();
    this._acaoCorretiva = new Array();
    this._analiseRisco = new Array();
    this.loadFormulario();
    this.visible = false;
    this._cardManagerService.removeCard(this.cardName)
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
