import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';
import { HomeComponent } from 'src/app/component/home/home.component';
import { AngularEditorConfig } from '@kolkov/angular-editor';
import { Usuario } from 'src/app/model/web/usuario';
import { Option } from 'src/app/model/shared/option';
import { Anexo } from 'src/app/model/web/anexo';
import { Filtro } from 'src/app/model/filtro/filtro';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { ObjetoDesfazerRefazerUtil } from 'src/app/util/objeto-desfazer-refazer-util';
import { VinculoTecnicoProduto } from 'src/app/model/web/vinculo-tecnico-produto';
import { Parametro } from 'src/app/model/web/parametro';
import { Projeto } from 'src/app/model/web/projeto';
import { Equipe } from 'src/app/model/web/equipe';
import { Ticket } from 'src/app/model/trac/ticket';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ServiceConst } from 'src/app/const/service-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { ArquivoConst } from 'src/app/const/arquivo-const';
import { OrdemServicoAnexo } from 'src/app/model/web/ordem-servico-anexo';
import { TicketService } from 'src/app/service/web/ticket.service';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { TracService } from 'src/app/service/web/trac.service';
import { PesoTesteOsService } from 'src/app/service/web/peso-teste-os.service';
import { EnumService } from 'src/app/service/web/enum.service';
import { RevisionService } from 'src/app/service/web/revision.service';
import { VinculoTecnicoProdutoService } from 'src/app/service/web/vinculo-tecnico-produto.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { OrdemServicoAnexoService } from 'src/app/service/web/ordem-servico-anexo.service';
import { Router } from '@angular/router';
import { OrdPrevService } from 'src/app/service/web/ordprev.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { TabVenService } from 'src/app/service/sgps/tabven.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { NotificationConst } from 'src/app/const/notification-const';
import { RedirectRelatorio } from 'src/app/service/util/redirect-relatorio';
import { environment } from 'src/environments/environment';
import { StringUtil } from 'src/app/util/string-util';
import { Milestone } from 'src/app/model/trac/milestone';
import { Revision } from 'src/app/model/trac/revision';
import { FunctionsUtil } from 'src/app/util/functions-util';
import { TicketConst } from 'src/app/const/ticket-const';
import { TicketPontoAlterado } from 'src/app/model/web/ticket-ponto-alterado';
import { PermissionUtil } from 'src/app/util/permission-util';
import { TicketChange } from 'src/app/model/trac/ticket-change';
import { TicketChangeService } from 'src/app/service/web/ticket-change.service';
import { TicketUsuarioHistoricoService } from 'src/app/service/web/ticket-usuario-historico.service';
import { ModalListagemApontamentoComponent } from './modal-listagem-apontamento/modal-listagem-apontamento.component';
import { ModalMotivoPontoAlteradoComponent } from './modal-motivo-ponto-alterado/modal-motivo-ponto-alterado.component';
import { TicketCustom } from 'src/app/model/trac/ticket-custom';
import { AlertConst } from 'src/app/const/alert-const';
import { TicketCustomService } from 'src/app/service/web/ticket-custom.service';
import { UsuarioHistoricoTicket } from 'src/app/model/web/usuario-historico-ticket';
import { TelaCadastroQuestionarioDeAlteracaoDeOutraEquipeComponent } from './tela-cadastro-questionario-de-alteracao-de-outra-equipe/tela-cadastro-questionario-de-alteracao-de-outra-equipe.component';
import { ListagemTicketsPesquisaComponent } from './listagem-tickets-pesquisa/listagem-tickets-pesquisa.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-alterar-ticket',
  templateUrl: './alterar-ticket.component.html',
  styleUrls: ['./alterar-ticket.component.scss']
})
export class AlterarTicketComponent{

  @ViewChild('modalListagemApontamento') modalListagemApontamento!: ModalListagemApontamentoComponent;
  @ViewChild('modalMotivoPontoAlterado') modalMotivoPontoAlterado!: ModalMotivoPontoAlteradoComponent;
  @ViewChild("txtTicketHTML") txtTicketHTML!: ElementRef<HTMLInputElement>;
  @ViewChild("modalQuestionarioAlteracaoOutraEquipe") modalQuestionarioAlteracaoOutraEquipe!: TelaCadastroQuestionarioDeAlteracaoDeOutraEquipeComponent;
  @ViewChild("modalListagemTicketsPesquisa") modalListagemTicketsPesquisa!: ListagemTicketsPesquisaComponent;

  isErro: boolean = false;
  isNp: boolean = false;
  isTarefa: boolean = false;
  isNc: boolean = false;
  isAta: boolean = false;
  isClosed: boolean = false;
  foiAlterado: boolean = false;
  limpaTela: boolean = false;
  isRev: boolean = false;
  isTipoRetrabalhoNull: boolean = false;
  ticketNovo: boolean = false;
  ticketFechado: boolean = false;
  ticketAberto: boolean = false;
  ticketReaberto: boolean = false;
  isOrigemErro: Boolean = false;
  bloqueandoCampo: Boolean = false;
  visualizarTrac: Boolean = false;
  chkVisto: boolean = false;
  chkTeste: boolean = false;
  hbTransferirTeste: boolean = false;
  atribuirPara: boolean = false;
  reabrirPara: boolean = false;
  resolverComoTeste: boolean = false;
  resolverComoNaoTeste: boolean = false;
  btnSalvar: boolean = true;
  cmbVersaoValid: boolean = false;
  telaListagemTicketSelecionado: boolean = false;
  salvarSituacao: boolean = false;
  validaRetrabalho: boolean = false;
  fecharAposSalvar: boolean = false;
  jaPerguntouAtaNaoGerada: boolean = false;
  testeOS: boolean = false;
  exibirVersaoGit: boolean = false;
  alterarTicketFechado: boolean = false;
  apenasVisualizar: boolean = false;
  loading: boolean = false;
  abaSituacao: boolean = false;
  salvando: boolean = false;
  visible: boolean = false;

  editorConfig: AngularEditorConfig = {
    editable: true,
    height: '28em',
    width: 'auto',
    showToolbar: true,
    fonts: [
      { class: 'arial', name: 'Arial' },
      { class: 'times-new-roman', name: 'Times New Roman' },
      { class: 'calibri', name: 'Calibri' },
      { class: 'comic-sans-ms', name: 'Comic Sans MS' }
    ],
  };

  cars = [
    { id: 1, name: 'Volvo' },
    { id: 2, name: 'Saab' },
    { id: 3, name: 'Opel' },
    { id: 4, name: 'Audi' },
];

  codOrd: number = 0;
  ticketType: number = 0;
  prazosCliente: number = 0;
  transferirTecnico: number = 0;
  totalDePontos: number = 0;

  _atribuirPara: Array<Usuario> = new Array();
  _reabrirPara: Array<Usuario> = new Array();

  _milestones = new Array();
  _milestoneFull = new Array();
  _versoes = new Array();
  _sprints = new Array();
  _versoesGit = new Array();
  _tipoticket = new Array();
  _ticketPriority = new Array();
  _pontosRetrabalho = new Array();
  _tiposRetrabalho = new Array();
  _pontos: Option[] = [];
  _pesoPlanejado = new Array()
  _enum = new Array();
  _ticketsAlterados = new Array();
  _revManual = new Array();
  ticketsAlterados: Array<any> = new Array();
  versoes =  new Array();
  gdPrevisao: Array<any> = new Array();
  _milestone: Array<any> = new Array();
  objetoAnexos = new Array();
  objetoAnexosReleaseNote = new Array<Anexo>();
  idsAnexos = new Array<Filtro>();
  tecnicos: Option[] = [];
  _arrayGridTicket = new Array();

  ticketOrigemRetorno: string = '';
  revisaoOrigem: string = '';
  _revisaoOrigemRetorno: string = '';
  ticketRevisaoOrigemRetorno: string = '';
  titulo: string = "Alterar ticket";
  produtividade: string = '';
  versaoTicketInicial: string = '';
  milestoneUltimoTicket: string = '';
  versaoUltimoTicket: string = '';
  sprintUltimoTicket: string = '';
  revisoes: string = '';
  numeroRevisaoTicket: String = '';
  tabSelecionada: string = 'requisitos';
  prazoOS: string = "";
  txtRequisitos: string = "";
  txtTarefa: string = "";
  novoTecnico: string = '';
  hbTotalPontos: string = "";
  lnkTotalPontos: string = "Total de Pontos: 0"

  dataAtual: Date = new Date();
  horaAtual: Date = new Date();

  respostaValidacaoCommitEmViradaVersao: any;

  pontosValidos = [0, 0.5, 1, 2, 3, 5, 8, 13, 20, 40, 100];

  ordemServico: OrdemServico = new OrdemServico();
  objetoTicketAtual: ObjetoDesfazerRefazerUtil = new ObjetoDesfazerRefazerUtil();
  vinculoTecnicoProduto: VinculoTecnicoProduto = new VinculoTecnicoProduto();
  usuario: Usuario = new Usuario();
  parametros: Parametro[] = new Array<Parametro>();
  projeto: Projeto = new Projeto();
  equipe: Equipe = new Equipe();
  ticket: Ticket = new Ticket();
  _ticket: Ticket = new Ticket();

  formularioDados!: FormGroup;
  formularioAbaRequisito!: FormGroup;
  formularioAbaTarefa!: FormGroup;
  formularioAbaSituacao!: FormGroup;
  formularioAbaDetalheTicket!: FormGroup;
  active = 1;

  _serviceAnexo = ServiceConst.TICKET_ANEXO;
  _tipoFiltro: string = FiltroConst.ORDEM_SERVICO_ANEXO_ID_ORDEM_SERVICO;
  diretorioAnexo = ArquivoConst.DIRETORIO_ORDEM_SERVICO_ANEXO.toString();
  diretorioAnexoReleaseNote = ArquivoConst.DIRETORIO_RELEASE_NOTES_OS_ANEXO.toString();
  _ordemServicoAnexo: OrdemServicoAnexo = new OrdemServicoAnexo();
  isModalOpen: boolean = false;
  cardName: string = "alterar-ticket"

  constructor(private _ticketService: TicketService,
    private _ultilitarioService: UtilitarioService,
    private _alertService: AlertService,
    private _projetoService: ProjetoService,
    private _tracService: TracService,
    private _pesoTesteOSService: PesoTesteOsService,
    private _enumService: EnumService,
    private _revisionService: RevisionService,
    private _vinculoTecnicoProdutoService: VinculoTecnicoProdutoService,
    private _usuarioStorageService: UsuarioStorageService,
    private _usuarioService: UsuarioService,
    private _paremetroStorageService: ParametroStorageService,
    private _ordemServicoAnexoService: OrdemServicoAnexoService,
    private _router: Router,
    private _ordPrevServe: OrdPrevService,
    private _ordedemServicoService: OrdemServicoService,
    private _ticketChangeServe: TicketChangeService,
    private _notificationService: NotificationService,
    private _tabVenService: TabVenService,
    private _ticketUsuarioHistoricoService: TicketUsuarioHistoricoService,
    private homeComponent: HomeComponent,
    private _ticketCustomService: TicketCustomService,
    private _cardManagerService: CardmanagerService
  ) {
    this.iniciarFormulario();
    this._sprints = this._ticketService.getSprint().map(
      sprint => new Option(`${sprint}`, sprint)
    );
    this._pontosRetrabalho = this._ticketService.getPontosRetrabalho().map(
      ponto => new Option(`${ponto}`, ponto)
    );
    this._revManual = this._ticketService.getRevManual().map(
      revManual => new Option(`${revManual.texto}`, revManual.label.toString())
    );
  }

  abrirTicket(id: number) {
    this.abrirTelaTicket();
    if(id == 0)
      return;
    this.buscarTicket(id.toString());
  }

  async abrirTelaTicket() {
    this.objetoAnexos = new Array<Anexo>();
    this.visible = true;
    await this.dadosUsuario();
    this.dadosParametro();
    this.listarTipoRetrabalho();
    this.carregarVersoes();
    this.listarMilestone();
    this.listarTipo();
    this.listarPrioridade();
    this.listarUsuarios();
    this.listarHistoricoTicketsUsuario();
    this.listarPesos();
    this.loadTecnicos();

    if (this.usuario) {
      if (this.usuario.equipeSelecionada != null && this.usuario.equipes[0].equipe.id) {
        if (this.usuario.equipes[0].equipe.descricao == "Web" || this.usuario.equipes[0].equipe.descricao == "Analise") {
          this.exibirVersaoGit = true;
        } else {
          this.exibirVersaoGit = false;
        }
      }
    }
    this.apenasVisualizar = true;
    this.objetoTicketAtual = new ObjetoDesfazerRefazerUtil();

    this.dataAtualServidor();
    // this.modal.show();
  }

  public async listarAnexos() {
    this.idsAnexos = new Array<Filtro>();
    this.codOrd = this.ordemServico.id;
    this.idsAnexos.push(new Filtro(this._tipoFiltro, this.ordemServico.id.toString()));

    try {
      let res = await this._ordemServicoAnexoService.listar(this.idsAnexos);
      if (AmfUtil.validarResponse(res)) {
        this.verificaAnexo(Object.assign(res.data.body));
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  private verificaAnexo(anexos: any[]) {
    this.objetoAnexos = new Array<Anexo>()
    anexos.forEach(anexo => {
      if (anexo.tipoAnexo == "R") {
        this.objetoAnexosReleaseNote.push(anexo);
      } if (anexo.tipoAnexo == "O") {
        this.objetoAnexos.push(anexo)
      }
    });
  }

  public tools: object = {
    type: 'Expand',
    items: ['Bold', 'Italic', 'Underline', 'StrikeThrough',
      'FontName', 'FontSize', 'FontColor', 'BackgroundColor', '|', 'Alignments', '|', 'Undo', 'Redo']
  };

  private apenasVisualizarFunction(visualizar: boolean) {
    this.apenasVisualizar = visualizar;
    if (RedirectRelatorio.getEmpresa() != "sg") {
      this.apenasVisualizar = true;
      this.editorConfig.editable = false;
      this.editorConfig.enableToolbar = false;
      this.formularioDados.controls['cmbVerao'].disable();
      this.formularioAbaSituacao.controls['txtComentario'].disable();
      this.formularioAbaSituacao.controls['rbgAcao'].value('transferirTeste').disable();
      this.btnSalvar = false;
      this.chkTeste = false;
    } else {
      !visualizar ? this.editorConfig.editable = false : this.editorConfig.editable = true
    }
  }

  private close() {
    if (this.foiAlterado) {
      // this._alertService.question("CONFIRMAÇÃO", "O Ticket possui alterações!\nDeseja continuar e cancelar todas as alterações?", this.modal.hide())
    } else {
      // this.modal.hide();
    }
  }

  async loadTecnicos() {
    let filtros = [];
    filtros.push(new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, ''));
    try {
      let res = await this._tabVenService.listarAtivo(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.tecnicos = res.data.body.map(
          (tecnico: any) => new Option(`${tecnico.codigo} - ${tecnico.nome}`, tecnico.codigo)
        );
      }

    } catch (e: any) {
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
      console.error(e)
    }
  }

  carregarTitulo(titulo: string) {
    this.titulo = titulo;
  }

  onClose() {
    this._cardManagerService.removeCard(this.cardName);
    this.visible = false;
    this.iniciarFormulario();
  }

  //router
  home() {
    this._router.navigate(['/home']);
  }

  //modal
  abrirListagemApontamento() {
    this.modalListagemApontamento.open(this.codOrd);
    this.isModalOpen = true;
  }

  abrirListaMotivoPontoAlterado() {
    this.modalMotivoPontoAlterado.preencherGridComDadosPontoAlterado(this.ticket.id);
    this.isModalOpen = true;
  }

  abrirOs() {
    // this.modalOs.editar(this.codOrd);
  }

  // Storage
  async dadosUsuario() {
    try {
      let res = await this._usuarioStorageService.get();
      this.usuario = Object.assign(new Usuario(), res);

    } catch (e) {
      console.error(e);
    }
  }
  async dadosParametro() {
    try {
      let res = await this._paremetroStorageService.get();
      this.parametros = Object.assign(Array(), res);
    } catch (e) {
      console.error(e);
    }

  }

  // localizar
  async buscarTicket(os: string) {
    if(!os)
      return;

    this.loading = true;
    await this.iniciarFormulario();
    await this.localizarOS(Number(os));
    await this.irParaTrac();
    await this.limparAnexos();
    this.abaSituacao = true;
  }

  private limparAnexos() {
    this.objetoAnexos = new Array<Anexo>();
    this.objetoAnexosReleaseNote = new Array<Anexo>();
  }

  private irParaTrac(): void {
    this.visualizarTrac = false;

    if (this.codOrd != null && environment.title != 'RJK Web') {
      this.visualizarTrac = true;
    }
  }

  async localizar(os: number) {
    this.codOrd = os;
    let codTicket: number = 0;
    await this.listarAnexos();

    if (StringUtil.trim(os.toString()).length > 0) {
      if (environment.title == "RJK Web") {
        if (this.ordemServico.fkIdOrdemServicoSG > 0) {
          codTicket = this.ordemServico.fkIdOrdemServicoSG;
        } else {
          await this._alertService.message("Atenção", "Esta O.S não está vinculada a O.S da SG.");
          return;
        }
      } else {
        codTicket = this.ordemServico.suptec.codord;
      }

      let res = await this._ticketService.localizar(this.codOrd.toString());
      this.ticket = Object.assign(new Ticket(), res.data.body);
      let milestoneExiste: Boolean = false;

      if (this.ticket.id != 0) {
        this.editarInformacoes(this.ticket);
        for (let i = 0; i < this._milestone.length; i++) {
          if (this._milestone[i].name == this.ticket.milestone) {
            milestoneExiste = true;
            break;
          }
        }
        if (this.ticket.milestone && !milestoneExiste && this.ticket.milestone.length > 0 && this.ticket.status == "closed") {
          this.formularioDados.controls['cmbMilestone'].setValue(this.ticket.milestone);
        }
        if (this.ordemServico.suptec.usufinal != null) {
          if (this.ordemServico.suptec.usufinal.toString() != "") {
            let dataFimToDate = new Date(this.ordemServico.protec.datafim);
            let dataFim: Date = new Date(((dataFimToDate.getFullYear())) + "/" + ((dataFimToDate.getMonth() + 1)) + "/" + dataFimToDate.getDate());
            this.carregarTitulo("");
            this.titulo = this.ticket.type + " # " + this.ticket.id + " - " + this.ticket.owner + " - O.S. Finalizado por: " + this.ordemServico.suptec.usufinal + " em " + ((dataFim.getDate())) + "/" + ((dataFim.getMonth() + 1)) + "/" + dataFim.getFullYear(); + " " + this.ordemServico.protec.horafim;
          } else {

            if (this.ticket.owner && this.ticket.id) {
              this.titulo = this.ticket.type + " # " + this.ticket.id + " - " + this.ticket.owner + " -  Alteração";
            } else if (this.ticket.id) {
              this.titulo = this.ticket.type + " # " + this.ticket.id + " -  Alteração";
            }

          }
        }

        this.produtividade = "Ticket (Produtividade: " + (this.ticket.produtividade ?? 0) + " )";

        this.codOrd = os;
        await this.dadosUsuario();
        this.preencherFormulario();

      } else {
        await this._alertService.questionYesNo(" CONFIRMAÇÃO ", "O Ticket digitado não existe no Trac!\nDeseja verificar o ticket na tela Ordem de Serviço?", () => this.abreOrdemServico(), () => this.iniciarFormulario());
        this.loading = false;
      }

    }
    this.verificarPrazo(codTicket.toString());
  }

  public localizarPelaListagem(id: number) {
    if(id == 0)
      return;

    this.formularioDados.controls['txtTicket'].setValue(id);
    this.localizarOS(id);
    this.irParaTrac();
  }

  async verificarPrazo(codOrd: string) {
    let filtros = new Array<Filtro>();
    let ordPrevcodord: Filtro;
    let tipoPrazo: Filtro;

    try {
      ordPrevcodord = new Filtro(FiltroConst.ORDPREV_CODORD, codOrd);
      filtros.push(ordPrevcodord);
      tipoPrazo = new Filtro(FiltroConst.TIPO_PRAZO_ENTREGA_CLIENTE, "");
      filtros.push(tipoPrazo);

      let res = await this._ordPrevServe.listar(filtros);

      this.prazosCliente = 0;
      this.gdPrevisao = Object.assign(new Array(), res.data.body)

      this.gdPrevisao.forEach(ordprev => {
        if (ordprev.tipoPrazoPrevisao.nome == "C") {
          let ordprevData = new Date(ordprev.dataversao)
          this.prazoOS = ((ordprevData.getDate())) + "/" + ((ordprevData.getMonth() + 1)) + "/" + ordprevData.getFullYear();
          this.prazoOS = "Prazo de Entrega: " + this.prazoOS + " - " + ordprev.justificat;
          this.prazosCliente++;
        }
      });

      if (this.prazosCliente == 0) {
        this.prazoOS = "";
      }

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
      this.prazoOS = "";
    }
  }

  async localizarOS(os: number) {
    let res = await this._ordedemServicoService.localizar(os);
    this.ordemServico = Object.assign(new OrdemServico(), res.data.body);
    if (this.ordemServico.id == 0) {
      await this._alertService.message("Atenção", "Ordem Seviço não existe");
      this.loading = false;
      return;
    }

    this.localizar(this.ordemServico.id);

  }

  async localizarMilestone() {
    let filtros = new Array<Filtro>();
    try {
      filtros.push( new Filtro(FiltroConst.MILESTONE_NAME, this.ticket.milestone));
      let res = await this._projetoService.localizarMilestone(filtros);
      if (res.data.body != null) {
        let milestone: Milestone = res.data.body;

        this._milestones.push({id: milestone.name, name: milestone.name});
        this._milestones = [... this._milestones];
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async localizarAutorDaRevisao() {
    try {
      let formularioAbaDetalheTicket = this.formularioAbaDetalheTicket.value;

      this.isRev =  false;
      this.formularioAbaDetalheTicket.controls['revisao'].setValue("nao");

      let res = await this._revisionService.localizar(formularioAbaDetalheTicket.txtRevisaoOrigemRetorno);
      let revisaoOrigemRetorno = res.data.body;

      if(revisaoOrigemRetorno && revisaoOrigemRetorno.ticket == this.ordemServico.id){
        this.formularioAbaDetalheTicket.controls['txtRevisaoOrigemRetorno'].setValue("");
        this._notificationService.error(AlertConst.TITLE_DEFAULT, "Esta revisão se refere ao ticket aberto. Por favor, informar revisão do ticket que gerou o erro.");
        return;
      }

      if(revisaoOrigemRetorno){
        this.isRev = true;
        this.ticketRevisaoOrigemRetorno = revisaoOrigemRetorno.ticket ?? "";
        this._revisaoOrigemRetorno = revisaoOrigemRetorno.author + (revisaoOrigemRetorno.ticket ? "( " + revisaoOrigemRetorno.ticket + " )": "");
        this.formularioAbaDetalheTicket.controls['revisao'].setValue("sim");
      }

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async buscarAtributosDeRequisito(event: any) {
    let res = await this._ticketService.localizar(event);
    let ticket = Object.assign(new Ticket(), res.data.body);    
    this.txtRequisitos = FunctionsUtil.converterXhtmlParaRtf(this.ticket.requisito ?? "") + "\n" + FunctionsUtil.converterXhtmlParaRtf(ticket.requisito)
  }

  async buscarAtributosDeTarefa(event: any) {
    let res = await this._ticketService.localizar(event);
    let ticket = Object.assign(new Ticket(), res.data.body);

    this.txtTarefa = FunctionsUtil.converterXhtmlParaRtf(this.ticket.tarefa) + "\n" + FunctionsUtil.converterXhtmlParaRtf(ticket.tarefa);

  }

  async localizarRevisao(rev: any){
    if(rev.value != ""){
      let ticketCustom = new TicketCustom();
      ticketCustom.name = TicketCustom.NAME_REVISAO_ORIGEM_RETORNO;
      ticketCustom.value = rev.value;

      try {
        let res = await this._ticketCustomService.localizarPorValor(ticketCustom)
        let revisaoOrigemRetorno = new Revision();

        if(AmfUtil.validarResponse(res)){
          revisaoOrigemRetorno = res.data.body;

          if(revisaoOrigemRetorno.ticket != this.ordemServico.id.toString() && this.numeroRevisaoTicket != rev.value){
            await this._alertService.questionYesNo(AlertConst.TITLE_ATENCAO ,"Revisão de retorno " + rev.value + " utilizada no ticket #" + revisaoOrigemRetorno.ticket, () => this , () => {
              this.isRev = false;
              this.formularioAbaDetalheTicket.controls['txtRevisaoOrigemRetorno'].setValue("");
            })
          }
        }

        this.localizarAutorDaRevisao();

      } catch (error: any) {
        console.error(error);
        this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message);
      }
    }
  }

  change_cmbTipo() {
    let ticketDetalhesForm = this.formularioAbaDetalheTicket.value;
    let ticketDadosForm = this.formularioDados.value;
    if (ticketDetalhesForm.cmbTipo != null) {
      this.isNp = ticketDetalhesForm.cmbTipo == TicketConst.TIPO_NP;
      this.isErro = ticketDetalhesForm.cmbTipo == TicketConst.TIPO_ERRO || ticketDetalhesForm.cmbTipo == TicketConst.TIPO_ERRO_PARADA || ticketDetalhesForm.cmbTipo == TicketConst.TIPO_ERRO_RETORNO;
      this.isTarefa = ticketDetalhesForm.cmbTipo == TicketConst.TIPO_TAREFA;

    } else {
      this.isNp = false;
      this.isErro = false;
      this.isTarefa = false;
    }

    this._pontos = [{ value: "0", label: "0" }, { value: "0.5", label: "0.5" }, { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "5", label: "5" }, { value: "8", label: "8" }, { value: "13", label: "13" }, { value: "20", label: "20" }];

    if (ticketDetalhesForm.cmbTipo != this.ticket.type) {
      this.isOrigemErro = this.ticket.type == TicketConst.TIPO_ERRO || this.ticket.type == TicketConst.TIPO_ERRO_PARADA || this.ticket.type == TicketConst.TIPO_ERRO_RETORNO;
      if ((this.isOrigemErro != this.isErro)) {
        if (this.isErro) {
          this._pontos = [{ value: "0", label: "0" }, { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }];
          this.formularioDados.controls['cmbPontos'].setValue("0");
          this.formularioAbaDetalheTicket.controls['txtMotivoPontoAlterado'].enable();
        }
        this.ticket.type = ticketDetalhesForm.cmbTipo;
        this.ticket.pontos = ticketDadosForm.cmbPontos;
        this.bloqueandoCampo = true;
      }
    }
  }

  async rgbAcao_itemClick(event: string) {
    this.atribuirPara = event == "atribuirPara";
    this.reabrirPara = event == "reabrirPara";
    this.resolverComoTeste = event == "resolverComoTeste";
    this.resolverComoNaoTeste = event == "resolverComoNaoTeste";

    this.ticket.owner = this.ticket.ownerOld;
    this.ticket.sitant = 0;
    this.ticket.tecnico = 0;

    let ticketSituacaoForm = this.formularioAbaSituacao.value;
    await this.listarVinculoTecnicoProduto();

    if (event == "manterNovo") {
      this.ticket.status = TicketConst.STATUS_NEW;
    } else if (event == "resolverComoNaoTeste" || this.resolverComoTeste) {
      this.ticket.status = TicketConst.STATUS_CLOSED;

      if (this.resolverComoTeste) {
        this.ticket.sitant = 60;
        this.ticket.teste = "S";
        this.ticket.resolution = ticketSituacaoForm.resolverComoTeste;
        this.ticket.tecnico = this.vinculoTecnicoProduto.codTecnicoPreteste;
        this.formularioAbaSituacao.controls['resolverComoTeste'].setValue('fixed');
      } else {
        this.ticket.resolution = ticketSituacaoForm.resolverComoNaoTeste;
        this.formularioAbaSituacao.controls['resolverComoNaoTeste'].setValue('fixed');
      }

      if (this.isNc) {
        let comentario = ticketSituacaoForm.txtComentario + (ticketSituacaoForm.txtComentario == "" ? "" : "\n") + TicketConst.SOLUCAO;
        ticketSituacaoForm.txtComentario = comentario;
      }

    } else if (this.atribuirPara) {
      this.ticket.status = TicketConst.STATUS_NEW;

      ticketSituacaoForm.atribuirPara = this.usuario.login;

    } else if (event == "aceitar") {
      this.ticket.status = TicketConst.STATUS_ASSIGNED;
      this.ticket.owner = this.usuario.login;
      this.ticket.tecnico = this.usuario.fkIdVendedor;
    } else if (event == "manterReaberta") {
      this.ticket.status = TicketConst.STATUS_REOPENED;
    } else if (event == "manterAceita") {
      this.ticket.status = TicketConst.STATUS_ASSIGNED;
    } else if (this.reabrirPara) {
      ticketSituacaoForm.reabrirPara = this.usuario.login
      this.ticket.status = TicketConst.STATUS_NEW;
      this.ticket.resolution = "";
    } else if (event == "manterFechada") {
      this.ticket.status = TicketConst.STATUS_CLOSED;
    } else if (event == "transferirTeste") {
      this.ticket.teste = "S";
      this.ticket.sitant = 60;
      this.ticket.tecnico = this.vinculoTecnicoProduto.codTecnicoPreteste;
    } else if (event == "devolverParaPO") {
      this.ticket.status = TicketConst.STATUS_NEW;
      this.ticket.sitant = 16;
    }
    else if (event == "reabrir") {
      this.ticket.status = TicketConst.STATUS_REOPENED;
      this.ticket.resolution = "";
    }
  }

  //form
  async preencherFormulario() {

    let versaoGit: any = "";
    if (this.ticket.versiongit) {
      versaoGit = this.ticket.versiongit.toString().split(".");
    }

    await this.verificaTipoRetrabalho(this.ticket.type);

    this.formularioDados = new FormGroup({
      txtTicket: new FormControl(this.ticket.id, Validators.required),
      txtProduto: new FormControl(this.ordemServico.produto, Validators.required),
      txtModulo: new FormControl(this.ticket.descricaoModulo, Validators.required),
      cmbPontos: new FormControl(this.ticket.pontos, Validators.required),
      txtDescricao: new FormControl(this.ticket.summary, Validators.required),
      txtComentarios: new FormControl(this.ticket.comentarios, Validators.required),
      cmbMilestone: new FormControl(this.ticket.milestone, Validators.required),
      cmbVersao: new FormControl(this.ticket.version, Validators.required),
      cmbSprint: new FormControl(this.ticket.sprint, Validators.required),
      txtVersaoGita: new FormControl(versaoGit[0], Validators.required),
      txtVersaoGitb: new FormControl(versaoGit[1], Validators.required),
      txtVersaoGitc: new FormControl(versaoGit[2], Validators.required)
    });


    this.formularioAbaRequisito = new FormGroup({
      cmbRevisarManual: new FormControl(this.ticket.revisarManual, Validators.required),
      ticketRequisitoImportar: new FormControl(''),
    });

    this.txtRequisitos = FunctionsUtil.converterXhtmlParaRtf(this.ticket.requisito) == null ? "" : FunctionsUtil.converterXhtmlParaRtf(this.ticket.requisito).toString();

    this.formularioAbaTarefa = new FormGroup({
      ticketTarefaImportar: new FormControl(''),
    });

    this.txtTarefa = FunctionsUtil.converterXhtmlParaRtf(this.ticket.tarefa) == null ? "" : FunctionsUtil.converterXhtmlParaRtf(this.ticket.tarefa).toString();


    this.ticket.tipoRetrabalho == null ? this.isTipoRetrabalhoNull = true : this.isTipoRetrabalhoNull = false;
    this.ticket.revisaoOrigemRetorno != null ? this.isRev = true : this.isRev = false;

    this.formularioAbaDetalheTicket = new FormGroup({
      cmbTipo: new FormControl(this.ticket.type, Validators.required),
      cmbPrioridade: new FormControl(this.ticket.priority, Validators.required),
      txtPalavrasChave: new FormControl(this.ticket.keywords, Validators.required),
      ticketPontoAlterado: new FormControl(this.ticket.ticketPontoAlterado, Validators.required),
      txtRevisaoOrigemRetorno: new FormControl(this.ticket.revisaoOrigemRetorno, Validators.required),
      txtMotivo: new FormControl(this.ticket.motivo, Validators.required),
      tipoRetrabalho: new FormControl(this.ticket.tipoRetrabalho, Validators.required),
      pontosRetrabalho: new FormControl(this.ticket.pontosRetrabalho == 0 ? null : this.ticket.pontosRetrabalho, Validators.required),
      observacaoRetrabalho: new FormControl(this.ticket.observacaoRetrabalho, Validators.required),
      pesoPlanejadoTeste: new FormControl(this.ticket.pesoPlanejadoTeste, Validators.required),
      releaseNotes: new FormControl(this.ticket.releaseNotes, Validators.required),
      revisao: new FormControl('', Validators.required),
      localErro: new FormControl(this.ticket.localErro, Validators.required),
      chkTeste: new FormControl(false),
      txtMotivoPontoAlterado: new FormControl('')

    })
    this.formularioAbaDetalheTicket.controls['txtMotivoPontoAlterado'].disable();
    this.btnSalvar = false
    this.loading = false;
    this.listaTickets();

  }

  iniciarFormulario() {
    this.formularioDados = new FormGroup({
      txtTicket: new FormControl('', Validators.required),
      txtProduto: new FormControl('', Validators.required),
      txtModulo: new FormControl('', Validators.required),
      cmbPontos: new FormControl('', Validators.required),
      txtDescricao: new FormControl('', Validators.required),
      txtComentarios: new FormControl('', Validators.required),
      cmbMilestone: new FormControl('', Validators.required),
      cmbVersao: new FormControl('', Validators.required),
      cmbSprint: new FormControl('', Validators.required),
      txtVersaoGita: new FormControl('', Validators.required),
      txtVersaoGitb: new FormControl('', Validators.required),
      txtVersaoGitc: new FormControl('', Validators.required)

    });

    this.formularioAbaRequisito = new FormGroup({
      ticketRequisitoImportar: new FormControl(''),
      cmbRevisarManual: new FormControl('', Validators.required)
    });

    this.formularioAbaTarefa = new FormGroup({
      ticketTarefaImportar: new FormControl(''),
    });

    this.txtTarefa = '';
    this.txtRequisitos = '';

    this.formularioAbaSituacao = new FormGroup({
      atribuirPara: new FormControl('', Validators.required),
      reabrirPara: new FormControl('', Validators.required),
      rbgAcao: new FormControl('', Validators.required),
      resolverComoTeste: new FormControl('', Validators.required),
      resolverComoNaoTeste: new FormControl('', Validators.required),
      txtComentario: new FormControl('', Validators.required)
    });

    this.formularioAbaDetalheTicket = new FormGroup({
      cmbTipo: new FormControl('', Validators.required),
      cmbPrioridade: new FormControl('', Validators.required),
      txtPalavrasChave: new FormControl('', Validators.required),
      ticketPontoAlterado: new FormControl('', Validators.required),
      txtRevisaoOrigemRetorno: new FormControl('', Validators.required),
      txtMotivoPontoAlterado: new FormControl('', Validators.required),
      txtMotivo: new FormControl('', Validators.required),
      tipoRetrabalho: new FormControl('', Validators.required),
      pontosRetrabalho: new FormControl('', Validators.required),
      observacaoRetrabalho: new FormControl('', Validators.required),
      pesoPlanejadoTeste: new FormControl('', Validators.required),
      releaseNotes: new FormControl('', Validators.required),
      revisao: new FormControl('', Validators.required),
      localErro: new FormControl('', Validators.required),
      chkTeste: new FormControl(false),
      chkVisto: new FormControl(false)
    });

    this.formularioAbaDetalheTicket.controls['txtMotivoPontoAlterado'].disable();

    this.isAta = false;
    this.isNp = false;
    this.isNc = false;
    this.isErro = false;
    this.isTarefa = false;
    this.chkTeste = true;
    this.chkVisto = false;
    this.btnSalvar = true;
    this.produtividade = "";
    this.codOrd = 0;
    this.abaSituacao = false;
    this.isRev = false;
    this._revisaoOrigemRetorno = "";

    this.tabSelecionada = "requisitos";
    this.titulo = "Alterar Ticket"
  }

  // listar
  async listarTipo() {
    try {
      let res = await this._tracService.listarTicketType();
      this._tipoticket = res.data.body.map(
        (tipoTicket: any) => new Option(`${tipoTicket.name}`, tipoTicket.name)
      )
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async listarPrioridade() {
    try {
      let res = await this._tracService.listarPriority();
      this._ticketPriority = res.data.body.map(
        (priority: any) => new Option(`${priority.name}`, priority.name)
      )
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async listarTipoRetrabalho() {
    try {
      let res = await this._tracService.listarReworkType();
      this._tiposRetrabalho = res.data.body.map(
        (tipo: any) => new Option(`${tipo.descricao}`, tipo.id)
      )
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async listarMilestone() {
    let filtros = new Array<Filtro>();
    let filtroMilestoneCompleted: Filtro;

    try {
      filtroMilestoneCompleted = new Filtro(FiltroConst.MILESTONE_COMPLETED, '0');
      filtros.push(filtroMilestoneCompleted);

      let res = await this._projetoService.listlistarMilestonear(filtros);

      this._milestones = res.data.body.map(
        (milestone: any) => new Option(`${milestone.name}`, milestone.name)
      );
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async carregarVersoes() {
    try {
      let res = await this._tracService.listarVersionTrac();
      this._versoes = res.data.body.map(
        (versao: any) => new Option(`${versao.name}`, versao.name));
      } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async listarPesos() {
    try {
      let res = await this._pesoTesteOSService.listar();
      let pesos: any[];
      pesos = Object.assign(new Array(), res.data.body);

      pesos[0].tipo = 'ST';
      pesos[1].tipo = pesos[1].peso.toString();
      pesos[2].tipo = pesos[2].peso.toString();
      pesos[3].tipo = pesos[3].peso.toString();
      pesos[4].tipo = pesos[4].peso.toString();
      pesos[5].tipo = pesos[5].peso.toString();
      this._pesoPlanejado = pesos.map(
        ponto => new Option(`${ponto.tipo}`, ponto.tipo)
      );
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async listarEnum() {
    let filtros = new Array<Filtro>();
    let filtroenum: Filtro;

    try {
      filtroenum = new Filtro(FiltroConst.ENUM_TYPE, "resolution");
      filtros.push(filtroenum);
      let res = await this._enumService.listar(filtros);
      this._enum = res.data.body.map(
        (en: any) => new Option(`${en.name}`, en.name)
      )

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }

  }

  async listarUsuarios() {
    let filtros = new Array<Filtro>();
    let filtroUsuario: Filtro;

    try {
      filtroUsuario = new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N");
      filtros.push(filtroUsuario);

      let res = await this._usuarioService.listar(filtros);

      this._atribuirPara = res.data.body.map(
        (atribuirPara: any) => new Option(`${atribuirPara.login}`, atribuirPara.login)
      )

      this._reabrirPara = res.data.body.map(
        (reabrirPara: any) => new Option(`${reabrirPara.login}`, reabrirPara.login)
      )

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async listarRevisoes() {
    this.revisoes = "";
    let filtros = new Array<Filtro>();

    try {
      filtros.push(new Filtro(FiltroConst.REVISION_MESSAGE, this.codOrd.toString()));
      let res = await this._revisionService.listar(filtros);
      this.revisoes = res.data.body

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);

    }
  }

  async listarVinculoTecnicoProduto() {
    try {
      let res = await this._vinculoTecnicoProdutoService.localizar(this.formularioDados.controls['txtProduto'].value, this.formularioDados.controls['cmbMilestone'].value);

      if (AmfUtil.validarResponse(res)) {
        this.vinculoTecnicoProduto = Object.assign(new VinculoTecnicoProduto(), res.data.body);
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  // verificações e validações
  async verificaTipoRetrabalho(tipo?: any) {
    tipo = tipo || this.formularioAbaDetalheTicket.controls['cmbTipo'].value;
    if (tipo == TicketConst.TIPO_ERRO_PARADA || tipo == TicketConst.TIPO_ERRO || tipo == TicketConst.TIPO_ERRO_RETORNO) {
      this.isErro = true;
    } else {
      this.isErro = false;

      this.listarTipoRetrabalho();
    }

    if (tipo == TicketConst.TIPO_TAREFA) {
      this.isTarefa = true;
    } else {
      this.isTarefa = false;
    }

    if (tipo == TicketConst.TIPO_NP) {
      this.isNp = true;
    } else {
      this.isNp = false;
    }
  }

  habilitaBotoeSalvar(habilitar: boolean){
    this.salvando = habilitar;
    this.btnSalvar = habilitar;
  }

  async verificarTicketNaAta() {
    this.habilitaBotoeSalvar(true);

    if (this.jaPerguntouAtaNaoGerada) {
      await this.verificarPendenciasTicket();
    } else {
      let ticketValidacao: Ticket = Object.assign(new Ticket(), this.ticket);
      ticketValidacao.pontos = Number(this.formularioDados.controls['cmbPontos'].value);
      let res = await this._ticketService.validarTicketComPontoAlteradoNaAta(ticketValidacao)
      let validador = Object.assign(new Array(), res.data.body);

      if (validador.mensagem == true) {
        await this.verificarPendenciasTicket();
      } else if (validador.mensagem && validador.pergunta) {
        await this._alertService.questionYesNo("Atenção", validador.mensagem.toString(), this.habilitaBotoeSalvar(false), this.verificaSalvarBotoesInvertidos());
        this.loading = false;
      }
    }
    this.habilitaBotoeSalvar(false)
  }

  async verificaSalvarBotoesInvertidos() {
    this.jaPerguntouAtaNaoGerada = true;
    await this.verificarPendenciasTicket();
  }

  async verificarPendenciasTicket() {
    this.salvarSituacao = false;
    let ticketForm = this.formularioDados.value;
    let ticketSituacaoForm = this.formularioAbaSituacao.value;
    let ticketDetalhesForm = this.formularioAbaDetalheTicket.value;
    let validarTarefa: boolean = false;
    let validarAlteracaoPonto: boolean = false;
    let validarQuestionario: boolean = false;

    this.isNp = ticketDetalhesForm.cmbTipo == TicketConst.TIPO_NP;
    this.isNc = ticketDetalhesForm.cmbTipo == TicketConst.TIPO_NC;
    this.isAta = ticketDetalhesForm.cmbTipo == TicketConst.TIPO_ATA;
    this.isTarefa = ticketDetalhesForm.cmbTipo == TicketConst.TIPO_TAREFA;

    let TIPO_EQUIPE_QUALIDADE: string = "Q";

    if (this.ticket.pontos > 0 && this.ticket.pontos != Number(ticketForm.cmbPontos)) {
      this.usuario.equipes.forEach(usuarioEquipe => {
        if (!usuarioEquipe.equipe.semProjeto && usuarioEquipe.equipe.codTecnicoSizing <= 0 && usuarioEquipe.equipe.tipoEquipe != TIPO_EQUIPE_QUALIDADE) {
          this._alertService.message(" ATENÇÃO ", "Configure o Técnico de Sizing da equipe " + usuarioEquipe.equipe.descricao);
          return;
        }
      });
    }
    if (ticketDetalhesForm.txtMotivoPontoAlterado != null && ticketDetalhesForm.txtMotivoPontoAlterado.length >= 6) {
      this.ticket.ticketPontoAlterado = new TicketPontoAlterado();
      this.ticket.ticketPontoAlterado.fkIdCodord = this.ticket.id;
      this.ticket.ticketPontoAlterado.fkIdUsuario = this.usuario.id;
      this.ticket.ticketPontoAlterado.pontoAnterior = this.ticket.pontos;
      this.ticket.ticketPontoAlterado.pontoAtual = Number(ticketForm.cmbPontos);
      this.ticket.ticketPontoAlterado.data = this.dataAtual + " " + this.horaAtual;
      this.ticket.ticketPontoAlterado.id = 0;
      this.ticket.ticketPontoAlterado.motivo = ticketDetalhesForm.txtMotivoPontoAlterado;
    } else {
      validarAlteracaoPonto = true;
    }

    if (ticketSituacaoForm.rbgAcao == "aceitar" && ticketForm.cmbMilestone == "") {
      await this._notificationService.warning("Atenção", "Milestone é obrigatório ao aceitar o Ticket");
      return;
    }

    if (ticketSituacaoForm.rbgAcao == "resolverComoNaoTeste" || ticketSituacaoForm.rbgAcao == "resolverComoTeste") {
      if (this.respostaValidacaoCommitEmViradaVersao != null && this.respostaValidacaoCommitEmViradaVersao.commitValido == "false") {
        await this._alertService.question("Atenção", this.respostaValidacaoCommitEmViradaVersao.mensagem + " Deseja continuar?", this.permitirSalvarComCommitAposViradaVersao);
        return;
      }

      if (this.isErro) {
        if (ticketDetalhesForm.tipoRetrabalho == null || ticketDetalhesForm.tipoRetrabalho == "") {
          this.tabSelecionada = 'detalhes';
          await this._notificationService.warning("Atenção", "Campo tipo de retrabalho obrigatório quando o tipo do ticket for de erro");
          return;
        }
        
        if (!ticketDetalhesForm.pontosRetrabalho) {
          this.tabSelecionada = 'detalhes';
          await this._notificationService.warning("Atenção", "Ponto de retrabalho obrigatório quando o tipo do ticket for de erro");
          return;
        }

        if (ticketDetalhesForm.observacaoRetrabalho == null || ticketDetalhesForm.observacaoRetrabalho.length < 6) {
          this.tabSelecionada = 'detalhes';
          await this._notificationService.warning("Atenção", "Campo observação de retrabalho obrigatório quando o tipo do ticket for de erro");
          return;
        }

        if (ticketDetalhesForm.txtRevisaoOrigemRetorno == "" || Number(ticketDetalhesForm.txtRevisaoOrigemRetorno) <= 0) {
          this.tabSelecionada = 'detalhes';
          await this._notificationService.warning("Atenção", "Revisão de Origem do Retorno obrigatório quando o tipo do ticket for de erro");
          return;
        }

        if (ticketDetalhesForm.localErro == null) {
          this.tabSelecionada = 'detalhes';
          ticketDetalhesForm.localErro = "I";
          await this._notificationService.warning("Atenção", "O local do erro é obrigatorio quando o Ticket é um erro!");
          return;
        }
      }

      if (ticketDetalhesForm.tipoRetrabalho != null && ticketDetalhesForm.pontosRetrabalho < 0) {
        this.tabSelecionada = 'detalhes';
        await this._notificationService.warning("Atenção", "Ponto de retrabalho obrigatório quando houver tipo de retrabalho");
        return;
      }

      if (ticketDetalhesForm.tipoRetrabalho == null && ticketDetalhesForm.pontosRetrabalho > 0) {
        this.tabSelecionada = 'detalhes';
        await this._notificationService.warning("Atenção", "Tipo de retrabalho obrigatório quando houver ponto de retrabalho");
        return;
      }

      if (ticketDetalhesForm.tipoRetrabalho != null) {
        if (ticketDetalhesForm.tipoRetrabalho != TicketConst.TIPO_ERRO && StringUtil.trim(ticketDetalhesForm.observacaoRetrabalho) == "") {
          this.tabSelecionada = 'detalhes';
          await this._notificationService.warning("Atenção", "Campo observação retrabalho obrigatório quando o tipo de retrabalho for diferente de erro");
          return;
        }
      }

      //duplicado
      if (ticketDetalhesForm.pontosRetrabalho > 0 && ticketDetalhesForm.tipoRetrabalho == "") {
        this.tabSelecionada = 'detalhes';
        await this._notificationService.warning("Atenção", "Campo Tipo Retrabalho Obrigatório Quando o Ticket Tiver Pontos de Retrabalho");
        return;
      }

      if ((this.isNp || this.isErro || this.isTarefa) && (!ticketForm.cmbMilestone || !ticketForm.cmbVersao)) {
        await this._notificationService.warning("Atenção", "Dados do projeto obrigatório");
        return;
      }

      if ((this.isTarefa || this.isNp) && (Number(ticketForm.cmbPontos) <= 0)) {
        await this._notificationService.warning("Atenção!", "Ponto do Ticket obrigatório");
        return;
      }

      if (this.revisoes == "" && ticketDetalhesForm.revisao == 'sim') {
        await this._notificationService.warning("Atenção!", "Não existe revisão para este Ticket. Por favor, informe uma revisão.");
        return;
      }
      let MENSAGEM_ALTERACOES: string = "'''Alteracoes''' (" + this.usuario.login.toString() + ")";

      if (ticketDetalhesForm.revisao == 'nao' && ticketSituacaoForm.txtComentario.length < 10 && this.ticket.comentarios.indexOf(this.usuario.login.toString()) == -1) {
        this.tabSelecionada = 'situacao';
        await this._notificationService.warning("Atenção!", "Por favor, informe a solução do Ticket com pelo menos 10 caracteres.");
        return;
      }
    }

    if (ticketDetalhesForm.cmbPrioridade == "") {
      this.tabSelecionada = 'detalhes';
      await this._alertService.message("Atenção", "Prioridade é campo Obrigatório!");
      return;
    }

    if (ticketDetalhesForm.pesoPlanejadoTeste == "" && this.ticket.status != TicketConst.STATUS_CLOSED) {
      this.tabSelecionada = 'detalhes';
      await this._alertService.message("Atenção", "Peso planejado é campo Obrigatório!");
      return;
    }

    //CARREGA ATRIBUTOS DO TICKET

    if (ticketSituacaoForm.rbgAcao == "resolverComoNaoTeste" || ticketSituacaoForm.rbgAcao == "resolverComoTeste") {
      validarTarefa = this.isTarefa && this.ticket.milestone != null && this.ticket.sprint > 0;
      validarQuestionario = this.ticket.status == TicketConst.STATUS_CLOSED && this.usuario.equipes[0].equipe.informarAlteracaoDeOutraEquipe && this.ticket.resolution != "wontfix";
    }
    await this.carregaObjetoTicket();
    try {
      let resp = await this._ticketService.verificarPendencias(this.ticket, validarTarefa, false, validarAlteracaoPonto, validarQuestionario);
      if(AmfUtil.validarResponse(resp)){
        let verifica = resp.data.body;
        if (verifica.questionario != null) {
          this.abrirTelaCadastroQuestionarioDeAlteracaoDeOutraEquipe()
        } else if (verifica.mensagem == true) {
          this.verificaRetrabalho();
        } else {
          if (verifica.ticket != null) {
            this.tabSelecionada = 'detalhes';
            this.ticket = verifica.ticket;
          }
          await this._alertService.message("Atenção", verifica.mensagem.toString());
          this.habilitarMotivo();
        }
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    } finally{
      this.habilitaBotoeSalvar(false)
    }
  }

  private abrirTelaCadastroQuestionarioDeAlteracaoDeOutraEquipe(){
    this.modalQuestionarioAlteracaoOutraEquipe.carrega(Number(this.ticket.id));
    this.modalQuestionarioAlteracaoOutraEquipe.usuario = this.usuario;
    this.modalQuestionarioAlteracaoOutraEquipe.telaAnterior = this;
    this.modalQuestionarioAlteracaoOutraEquipe.open();
    this.isModalOpen = true;
  }

  async verificaRetrabalho() {
    let ticketDetalhesForm = this.formularioAbaDetalheTicket.value;

    if (ticketDetalhesForm.tipoRetrabalho && !ticketDetalhesForm.revisaoOrigemRetorno) {
      await this._alertService.questionYesNo("Atenção", "Foi apontado Retrabalho sem uma Rev.Retrabalho! Deseja continuar mesmo assim?",() => {
        this.validaRetrabalho = true;
        this.salvar();
      }, () => this);
    } else {
      this.validaRetrabalho = true;
      this.salvar();
    }
  }



  async validarCommitEmViradaVersao() {
    try {
      let ticket = this.formularioDados.value;
      let res = await this._revisionService.validarCommitEmViradaVersao(this.formularioDados.controls['cmbMilestone'].value, this.formularioDados.controls['txtTicket'].value, this.formularioDados.controls['cmbVersao'].value);
      let respostaValidacaoCommitEmViradaVersao = Object.assign(new Array(), res.data.body);

      this.respostaValidacaoCommitEmViradaVersao = null;
      if (ticket.cmbMilestone != null && ticket.cmbVersao != null) {
        this.respostaValidacaoCommitEmViradaVersao = respostaValidacaoCommitEmViradaVersao;
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  //Date
  async dataAtualServidor() {
    try {
      let res = await this._ultilitarioService.dataAtual("YYYY-MM-DD");
      this.dataAtual = new Date;
      this.dataAtual = Object.assign(new Date, res.data.body);
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async horaAtualServidor() {
    try {
      let res = await this._ultilitarioService.horarioAtual("HH:MM");
      this.horaAtual = new Date;
      this.horaAtual = Object.assign(new Date, res.data.body)
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message)
    }
  }

  //outros
  async editarInformacoes(ticket: Ticket) {
    this.bloqueandoCampo = false;
    this.formularioAbaDetalheTicket.controls['txtMotivoPontoAlterado'].enable();

    this.jaPerguntouAtaNaoGerada = false;

    this.isNp = ticket.type == TicketConst.TIPO_NP;
    this.isNc = ticket.type == TicketConst.TIPO_NC;
    this.isAta = ticket.type == TicketConst.TIPO_ATA;
    this.isErro = ticket.type == TicketConst.TIPO_ERRO || ticket.type == TicketConst.TIPO_ERRO_PARADA || ticket.type == TicketConst.TIPO_ERRO_RETORNO;
    this.isTarefa = ticket.type == TicketConst.TIPO_TAREFA;
    this.ticket = ticket;

    if (ticket.owner != null) {
      this.carregarTitulo(ticket.type + " # " + this.ordemServico.id + " - " + ticket.owner + " -  Alteração");
    } else {
      this.carregarTitulo(ticket.type + " # " + this.ordemServico.id + " -  Alteração");
    }
    let txtVersaoGita = 0, txtVersaoGitb = 0, txtVersaoGitc = 0;

    if (this.versoes) {
      this.versoes = ticket.versiongit.split(".");

      if (this.versoes.length > 1) {
        txtVersaoGita = Number(this.versoes[0]);
        txtVersaoGitb = Number(this.versoes[1]);
        txtVersaoGitc = Number(this.versoes[2]);
      }
    }

    this.formularioDados.controls['txtTicket'].setValue(this.ordemServico.id);
    this.formularioDados.controls['txtDescricao'].setValue(ticket.summary);
    this.formularioDados.controls['txtComentarios'].setValue(ticket.comentarios);
    this.formularioDados.controls['txtProduto'].setValue(this.ordemServico.produto);
    this.formularioDados.controls['txtModulo'].setValue(ticket.descricaoModulo);
    this.formularioDados.controls['txtVersaoGita'].setValue(txtVersaoGita);
    this.formularioDados.controls['txtVersaoGitb'].setValue(txtVersaoGitb);
    this.formularioDados.controls['txtVersaoGitc'].setValue(txtVersaoGitc);

    this.formularioAbaDetalheTicket.controls['pontosRetrabalho'].setValue(ticket.pontosRetrabalho == 0 ? null : ticket.pontosRetrabalho);
    this.formularioAbaDetalheTicket.controls['txtPalavrasChave'].setValue(ticket.keywords);
    this.formularioAbaDetalheTicket.controls['txtRevisaoOrigemRetorno'].setValue(ticket.revisaoOrigemRetorno);
    this.formularioAbaDetalheTicket.controls['releaseNotes'].setValue(ticket.releaseNotes);
    this.formularioAbaDetalheTicket.controls['txtMotivo'].setValue(ticket.motivo);
    this.formularioAbaDetalheTicket.controls['observacaoRetrabalho'].setValue(ticket.observacaoRetrabalho);

    let manualRevisado: Boolean = ticket.revisarManual == TicketConst.REVISAR_MANUAL_REVISADO;

    this.numeroRevisaoTicket = ticket.revisaoOrigemRetorno;

    if (manualRevisado) {
      this.formularioAbaRequisito = new FormGroup({
        cmbRevisarManual: new FormControl(TicketConst.REVISAR_MANUAL_REVISADO.toString())
      });

    } else {
      if (ticket.revisarManual == null) {
        this.formularioAbaRequisito = new FormGroup({
          cmbRevisarManual: new FormControl(TicketConst.REVISAR_MANUAL_NAO.toString())
        });
      } else {
        if (ticket.revisarManual == "") {
          this.formularioAbaRequisito = new FormGroup({
            cmbRevisarManual: new FormControl(TicketConst.REVISAR_MANUAL_NAO.toString())
          });
        } else {
          this.formularioAbaRequisito = new FormGroup({
            cmbRevisarManual: new FormControl(ticket.revisarManual)
          });
        }
      }
    }

    if (this.isAta) {
      this.chkTeste = false;
    }

    this.formularioAbaDetalheTicket.controls['cmbTipo'].setValue(ticket.type)
    this.formularioAbaDetalheTicket.controls['cmbPrioridade'].setValue(ticket.priority)
    this.formularioAbaDetalheTicket.controls['pesoPlanejadoTeste'].setValue(ticket.pesoPlanejadoTeste)
    this.formularioAbaDetalheTicket.controls['pontosRetrabalho'].setValue(ticket.pontosRetrabalho == 0 ? null : ticket.pontosRetrabalho)

    this.formularioDados.controls['cmbMilestone'].setValue(ticket.milestone)

    this.formularioDados.controls['cmbVersao'].setValue(ticket.version)
    this.formularioDados.controls['cmbSprint'].setValue(ticket.sprint)

    this.versaoTicketInicial = ticket.version;

    if (ticket.tipoRetrabalho) {
      this.formularioAbaDetalheTicket.controls['tipoRetrabalho'].setValue(ticket.tipoRetrabalho);
    }

    //Não existe parâmetros para tipo do ticket de Erro, então será fixo no código por enquanto
    if (this.isErro) {
      this.formularioAbaDetalheTicket.controls['localErro'].setValue(ticket.localErro);
      if (ticket.tipoRetrabalho != null || ticket.tipoRetrabalho != "") {
        this.formularioAbaDetalheTicket.controls['tipoRetrabalho'].setValue(ticket.tipoRetrabalho);
      }
      this._pontos = [{ value: "0", label: "0" }, { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }];
    } else {
      this._pontos = [{ value: "0", label: "0" }, { value: "0.5", label: "0.5" }, { value: "1", label: "1" }, { value: "2", label: "2" }, { value: "3", label: "3" }, { value: "5", label: "5" }, { value: "8", label: "8" }, { value: "13", label: "13" }, { value: "20", label: "20" }];
    }

    this.formularioDados.controls['cmbPontos'].setValue(ticket.pontos)
    await this.carregaInformacoesAbaSituacao();

    if (ticket.milestone != "" && !this.formularioDados.controls['cmbMilestone'].value) {
      this.formularioDados.controls['cmbMilestone'].setValue(ticket.milestone);
      this.apenasVisualizar = true;
    }

    this.produtividade = "Ticket (Produtividade: " + (ticket.produtividade ?? 0) + ") ";
    if (StringUtil.trim(ticket.revisaoOrigemRetorno) != "") {
      this.localizarAutorDaRevisao();
    }
  }

  carregaInformacoesAbaSituacao() {
    //hibilita todos os componentes da tela independente da situacão do Ticket.
    this.ticketNovo = false;
    this.ticketFechado = false;
    this.ticketAberto = false;
    this.ticketReaberto = false;
    this.apenasVisualizar = false;
    this.alterarTicketFechado = PermissionUtil.hasPermission(this._usuarioStorageService.get().permissoes, 'AlterarTicketFechado', 'alterar');

    switch (this.ticket.status) {
      case TicketConst.STATUS_NEW:
        {
          this.ticketNovo = true;
          this.formularioAbaSituacao.controls['rbgAcao'].setValue('manterNovo')

          if (!this.telaListagemTicketSelecionado) {

            if (this.isNc) {
              this.tabSelecionada = 'situacao';
            } else if (this.isAta) {
              this.tabSelecionada = 'detalhes';
            } else {
              this.tabSelecionada = 'requisitos';
            }
          }
          break;
        }
      case TicketConst.STATUS_CLOSED:
        {
          if (!this.alterarTicketFechado) {
            this.apenasVisualizar = true;
          }

          this.ticketFechado = true;
          // tickeSituacaoForm.rbgAcao = "manterFechada";
          // this.formularioAbaSituacao.controls['rbgAcao'].setValue('manterFechada');

          // this.formularioAbaSituacao.patchValue({
          //   rbgAcao: "manterFechada"
          // })
          this.formularioAbaSituacao.controls['rbgAcao'].setValue('manterFechada');

          this.listarVinculoTecnicoProduto();
          if (this.ticket.tecnico != this.vinculoTecnicoProduto.codTecnicoPreteste && this.ticket.sitant != 60) {
            this.hbTransferirTeste = true;
          } else {
            this.hbTransferirTeste = false;
          }
          this.formularioAbaSituacao.controls['resolverComoNaoTeste'].setValue(this.ticket.resolution, Validators.required);
          this.formularioAbaSituacao.controls['resolverComoTeste'].setValue(this.ticket.resolution, Validators.required);

          if (!this.telaListagemTicketSelecionado) {
            this.tabSelecionada = 'detalhes';
          }
          break;
        }
      case TicketConst.STATUS_ASSIGNED:
        {
          this.ticketAberto = true;
          this.formularioAbaSituacao.controls['rbgAcao'].setValue('manterAceita');
          if (!this.telaListagemTicketSelecionado) {

            if (this.isNp || this.isErro || this.isAta) {
              this.tabSelecionada = 'detalhes';
            } else {
              this.tabSelecionada = 'detalhes';
            }
          }
          break;
        }
      case TicketConst.STATUS_REOPENED:
        {
          this.ticketReaberto = true;
          this.tabSelecionada = 'situacao';
          this.formularioAbaSituacao.controls['rbgAcao'].setValue('manterReaberta');
          if (!this.telaListagemTicketSelecionado) {

            if (this.isAta) {
              this.tabSelecionada = 'detalhes';
            } else {
              this.tabSelecionada = 'situacao';
            }
          }
          break;
        }
    }
    this.listarEnum();
  }

  async inserirTicketChange() {
    let ticketDetalheForm = this.formularioAbaDetalheTicket.value;
    let ticketSituacaoDados = this.formularioDados.value;
    let ticketChange: TicketChange = new TicketChange();
    let mensagemComentario: string = "";

    ticketChange.ticket = this.ticket.id;
    ticketChange.author = this.usuario.login;
    ticketChange.field = "comment";

    if (ticketDetalheForm.revisao == 'nao') {
      mensagemComentario = "'''Alteracoes (SGPSWeb)'''\n" + ticketSituacaoDados.comentario;
    } else {
      mensagemComentario = ticketSituacaoDados.comentario;
    }
    mensagemComentario = ticketSituacaoDados.comentario;

    if (ticketDetalheForm.chkTeste == true) {
      if (mensagemComentario == "") {
        mensagemComentario += "Testado por " + this.usuario.login + " em " + this.dataAtual.getDate() + "/" + this.dataAtual.getMonth() + "/" + this.dataAtual.getFullYear() + " ás " + this.horaAtual.getHours() + ":" + this.horaAtual.getMinutes() + ":" + this.horaAtual.getSeconds();
      } else {
        mensagemComentario += "\n\nTestado por " + this.usuario.login + " em " + this.dataAtual.getDate() + "/" + this.dataAtual.getMonth() + "/" + this.dataAtual.getFullYear() + " ás " + this.horaAtual.getHours() + ":" + this.horaAtual.getMinutes() + ":" + this.horaAtual.getSeconds();
      }
    }

    if (ticketDetalheForm.chkVisto == true) {
      if (mensagemComentario == "") {
        mensagemComentario += "VISTO ";
      } else {
        mensagemComentario += "\n\nVISTO";
      }
    }
    ticketChange.newValue = mensagemComentario;

    try {
      let res = this._ticketChangeServe.inserir(ticketChange);

      if (res != null) {
        this.atualizarDadosUltimoTicketSalvo();

        let toolTip: String = "Milestone: " + this.milestoneUltimoTicket + " - Versão: " + this.versaoUltimoTicket;
        if (this.sprintUltimoTicket != null && this.sprintUltimoTicket != "") {
          toolTip = toolTip + " - Sprint: " + this.sprintUltimoTicket;
        }
        if (this.fecharAposSalvar) {
          this.fecharTela(false);
        }
      } else {
        await this._alertService.message("Atenção", "Não foi possível salvar dados do Ticket.")
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  aplicarDadosProjetoUltimoTicket() {
    this.formularioDados.controls['cmbMilestone'].setValue(this.milestoneUltimoTicket);
    this.formularioDados.controls['cmbVersao'].setValue(this.versaoUltimoTicket);
    this.formularioDados.controls['cmbSprint'].setValue(this.sprintUltimoTicket);
  }

  atualizarDadosUltimoTicketSalvo() {
    let ticketDados = this.formularioDados.value;
    if (ticketDados.cmbMilestone == null) {
      this.milestoneUltimoTicket = "XXXXXXX";
    } else {
      this.milestoneUltimoTicket = ticketDados.cmbMilestone;
    }

    if (ticketDados.cmbVersao == null) {
      this.versaoUltimoTicket = "XX/XX/XX";
    } else {
      this.versaoUltimoTicket = ticketDados.cmbVersao;
    }

    if (ticketDados.cmbSprint == null) {
      this.sprintUltimoTicket = "X";
    } else {
      this.sprintUltimoTicket = ticketDados.cmbSprint;
    }
  }

  async fecharTela(verifica: Boolean = true) {
    if (verifica) {
      await this._alertService.question("Tem Certeza que Deseja Sair?", "Confirmação", this.fechar());
    } else {
      this.fechar();
    }
  }

  fechar() {
    // this.modalTicket.hide();
    this.home();
  }

  async alteraProtecESuptec() {
    let ticketSituacaoForm = this.formularioAbaSituacao.value;

    if (ticketSituacaoForm.rbgAcao == "transferirParaTeste") {
      let alterandoProtecSuptec: Ticket = new Ticket();
      alterandoProtecSuptec.sitant = this.ticket.sitant;
      alterandoProtecSuptec.id = this.ticket.id;
      alterandoProtecSuptec.tecnico = this.ticket.tecnico;

      try {
        await this._ticketService.alteraProtecESuptec(alterandoProtecSuptec);
      } catch (e: any) {
        console.error(e);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
      }
    }
  }

  async carregaObjetoTicket() {
    this.salvarSituacao = false;
    let ticketForm = this.formularioDados.value;
    let ticketRequisitoForm = this.formularioAbaRequisito.value;
    let ticketSituacaoForm = this.formularioAbaSituacao.value;
    let ticketDetalhesForm = this.formularioAbaDetalheTicket.value;

    let mensagemComentario: string = "";

    if (ticketForm.cmbMilestone != null) {
      this.ticket.milestone = ticketForm.cmbMilestone;
    } else {
      this.ticket.milestone = '';
    }

    if (ticketForm.cmbVersao != null) {
      this.ticket.version = ticketForm.cmbVersao;
    } else {
      this.ticket.version = '';
    }

    if (ticketForm.cmbSprint != null) {
      this.ticket.sprint = ticketForm.cmbSprint;

    } else {
      this.ticket.sprint = 0;
    }

    if ((ticketSituacaoForm.atribuirPara != "" || ticketSituacaoForm.atribuirPara != null) && ticketSituacaoForm.rbgAcao == "atribuirPara") {
      this.ticket.owner = ticketSituacaoForm.atribuirPara;
    } else if ((ticketSituacaoForm.reabrirPara != "" || ticketSituacaoForm.reabrirPara != null) && ticketSituacaoForm.rbgAcao == "reabrirPara" ) {
      this.ticket.owner = ticketSituacaoForm.reabrirPara;
    }

    if (this.ticket.status != TicketConst.STATUS_CLOSED) {
      this.ticket.resolution = "";
    }

    this.ticket.summary = ticketForm.txtDescricao;
    this.ticket.pontos = ticketForm.cmbPontos;
    if (ticketDetalhesForm.revisao == 'nao') {
      this.ticket.pesoPlanejadoTeste = "ST";
    } else {
      this.ticket.pesoPlanejadoTeste = ticketDetalhesForm.pesoPlanejadoTeste;
    }
    this.ticket.pontosRetrabalho = Number(ticketDetalhesForm.pontosRetrabalho);
    let requisitos: String = this.txtRequisitos;
    this.ticket.requisito = requisitos == null ? "" : '{{{\n#!html\n' + requisitos + '\n}}}';
    this.ticket.tarefa = this.txtTarefa == null ? "" : '{{{\n#!html\n' + this.txtTarefa + '\n}}}';
    this.ticket.type = ticketDetalhesForm.cmbTipo;
    this.ticket.priority = ticketDetalhesForm.cmbPrioridade;
    this.ticket.revisaoOrigemRetorno = ticketDetalhesForm.txtRevisaoOrigemRetorno;
    this.ticket.ticketOrigemRetorno = this.ticketRevisaoOrigemRetorno;
    this.ticket.releaseNotes = ticketDetalhesForm.releaseNotes;
    this.ticket.keywords = ticketDetalhesForm.txtPalavrasChave;
    this.ticket.sprint = ticketForm.cmbSprint;
    this.ticket.motivo = ticketDetalhesForm.txtMotivo;
    this.ticket.tipoRetrabalho = (ticketDetalhesForm.tipoRetrabalho != null ? ticketDetalhesForm.tipoRetrabalho : "");
    this.ticket.observacaoRetrabalho = ticketDetalhesForm.observacaoRetrabalho;
    this.ticket.revisarManual = ticketRequisitoForm.cmbRevisarManual;
    this.ticket.versiongit = "";
    if (ticketForm.txtVersaoGita) {
      this.ticket.versiongit = ticketForm.txtVersaoGita + "." + ticketForm.txtVersaoGitb + "." + ticketForm.txtVersaoGitc;
    }

    if (this.isErro) {
      this.ticket.localErro = ticketDetalhesForm.localErro;
    }

    this.ticket.campo = "comment";
    let MENSAGEM_ALTERACOES: string = "'''Alteracoes''' (" + this.usuario.login + ")";
    if (ticketSituacaoForm.rbgAcao != 'resolverComoNaoTeste' && ticketSituacaoForm.rbgAcao != 'resolverComoTeste' && ticketSituacaoForm.txtComentario != "") {
      mensagemComentario = MENSAGEM_ALTERACOES + "\n" + ticketSituacaoForm.txtComentario;
    } else {
      mensagemComentario = ticketSituacaoForm.txtComentario;
    }

    if (ticketDetalhesForm.chkTeste) {
      let dataFormatada = ((this.dataAtual.getDate())) + "/" + ((this.dataAtual.getMonth() + 1) + "/" + this.dataAtual.getFullYear());
      let horaFormatada = (this.horaAtual.getHours() + ":" + this.horaAtual.getMinutes() + ":" + this.horaAtual.getSeconds());
      if (mensagemComentario == "") {

        mensagemComentario += "Testado por " + this.usuario.login + " em " + dataFormatada + " às " + horaFormatada;
      } else {
        mensagemComentario += "\n\nTestado por " + this.usuario.login + " em " + dataFormatada + " às " + horaFormatada;
      }
    }

    if (ticketDetalhesForm.chkVisto) {
      if (mensagemComentario == "") {
        mensagemComentario += "VISTO";
      } else {
        mensagemComentario += "\n\nVISTO";
      }
    }

    this.ticket.comentario = mensagemComentario;
  }

  async permitirSalvarComCommitAposViradaVersao() {
    this.respostaValidacaoCommitEmViradaVersao = null;
    await this.verificarPendenciasTicket();
  }

  cmbResolverComo_change() {
    // this.ticket.resolution = this.formularioAbaSituacao.controls['resolverComoNaoTeste'].value;

    // if(this.formularioAbaSituacao.controls['resolverComoNaoTeste'].value == "wontfix") {
    //   this.formularioAbaDetalheTicket.controls['revisao'].setValue("nao");
    // }else {
    //   this.formularioAbaDetalheTicket.controls['revisao'].setValue("sim");
    // }

  }

  cmbResolverComoTeste_change() {
    // this.ticket.resolution = this.formularioAbaSituacao.controls['resolverComoNaoTeste'].value;

    // if(this.formularioAbaSituacao.controls['resolverComoTeste'].value == "wontfix") {
    //   this.formularioAbaDetalheTicket.controls['revisao'].setValue("nao");
    // }else {
    //   this.formularioAbaDetalheTicket.controls['revisao'].setValue("sim");
    // }
  }

  async salvar() {
    this.salvarSituacao = false;
    this.transferirTecnico = 0;
    let ticketForm = this.formularioDados.value;
    let ticketSituacaoForm = this.formularioAbaSituacao.value;
    let ticketDetalhesForm = this.formularioAbaDetalheTicket.value;
    await this.listarVinculoTecnicoProduto();

    if (this.apenasVisualizar) {
      if (this.ticket.status == TicketConst.STATUS_CLOSED && this.versaoTicketInicial != this.ticket.version) {
        this.inserirTicketChange();
        this.salvarTicket();

        return;
      }
      this.inserirTicketChange();
      this.alteraProtecESuptec();
    }

    if (!this.pontosValidos.includes(Number(ticketForm.cmbPontos))) {
      await this._alertService.message("ATENÇÃO", "Os valores permitidos para a pontuação são apenas os seguintes: 0, 0.5, 1, 2, 3, 5, 8, 13, 20, 40 e 100");
      return;
    }

    if (!this.pontosValidos.includes(Number(ticketDetalhesForm.pontosRetrabalho))) {
      this.tabSelecionada = 'detalhes';
      await this._alertService.message("ATENÇÃO", "Os valores permitidos para a pontuação do retrabalho são apenas os seguintes: 0, 0.5, 1, 2, 3, 5, 8, 13, 20, 40 e 100");
      return;
    }

    if (ticketDetalhesForm.pontosRetrabalho != null && ticketDetalhesForm.cmbTipo != TicketConst.TIPO_ERRO && ticketDetalhesForm.cmbTipo != TicketConst.TIPO_ERRO_PARADA && ticketDetalhesForm.cmbTipo != TicketConst.TIPO_ERRO_RETORNO) {
      if ((Number(ticketDetalhesForm.pontosRetrabalho) > Number(ticketForm.cmbPontos))) {
        this.tabSelecionada = 'detalhes';
        await this._alertService.message("ATENÇÃO", "Não é permitido que a pontuação do retrabalho seja maior que a pontuação do ticket!");
        return;
      }
    }

    if (ticketDetalhesForm.tipoRetrabalho != null && (ticketDetalhesForm.cmbTipo == TicketConst.TIPO_ERRO || ticketDetalhesForm.cmbTipo == TicketConst.TIPO_ERRO_PARADA || ticketDetalhesForm.cmbTipo == TicketConst.TIPO_ERRO_RETORNO)) {
      if (ticketDetalhesForm.observacaoRetrabalho != null) {
        if (((ticketDetalhesForm.observacaoRetrabalho).length < 6) && (ticketForm.cmbPontos == 0) && (this.ticket.status == TicketConst.STATUS_CLOSED)) {
          await this._alertService.message(" ATENÇÃO ", "Para " + ticketDetalhesForm.cmbTipo + " com pontuação 0, campo observação é obrigatório!");
          this.tabSelecionada = 'detalhes';
          return;
        }
      } else {
        await this._alertService.message(" ATENÇÃO ", "Para " + ticketDetalhesForm.cmbTipo + " com pontuação 0, campo observação é obrigatório!");
        this.tabSelecionada = 'detalhes';
        return;
      }
    }

    if ((ticketDetalhesForm.tipoRetrabalho == null || ticketDetalhesForm.tipoRetrabalho == "") && (ticketDetalhesForm.pontosRetrabalho != null || StringUtil.trim(ticketDetalhesForm.observacaoRetrabalho) != "")) {
      this.tabSelecionada = 'detalhes';
      await this._notificationService.warning(" ATENÇÃO ", "Selecione o tipo de retrabalho!");
      return;
    }

    if (ticketDetalhesForm.cmbTipo == TicketConst.TIPO_NP && (!ticketDetalhesForm.txtMotivo || ticketDetalhesForm.txtMotivo.length < 10)) {
      await this._notificationService.warning("ATENÇÃO", "O Campo Motivo deve ser preenchido com no minimo 10 caracteres.");
      return;
    }



    if (ticketForm.cmbMilestone.length > 0) {

      let filtros = new Array();
      filtros.push(new Filtro(FiltroConst.MILESTONE_NAME, ticketForm.cmbMilestone))

      let res = await this._projetoService.localizarMilestone(filtros);


      let projeto = Object.assign(new Projeto(), res.data.body);
      let projetoAtivo = Object.assign(new Projeto(), projeto.projeto);

      let sprintSelecionada: number = ticketForm.cmbSprint != null ? ticketForm.cmbSprint : null;
      let milestoneSelecionado: string = ticketForm.cmbMilestone;


      let sprintProjetoAtivoTicket: number = await this._ultilitarioService.getSprint(this.dataAtual,projetoAtivo);
      let milestoneProjetoAtivoTicket: string = projeto.milestoneAtivo;

      if (this.ticket.status == TicketConst.STATUS_NEW && ticketSituacaoForm.rbgAcao != 'aceitar' && projeto != null) {
        if (milestoneSelecionado == milestoneProjetoAtivoTicket && sprintSelecionada == sprintProjetoAtivoTicket) {
          this.ticket.sitant = projetoAtivo.equipe.fkCodSituacaoSprint;
          this.salvarSituacao = true;
        } else if (milestoneSelecionado == milestoneProjetoAtivoTicket) {
          let fkCodSituacaoProjeto = Object.assign(new Projeto(), this.usuario.equipes[0].equipe.fkCodSituacaoProjeto);
          this.ticket.sitant = fkCodSituacaoProjeto;
          this.salvarSituacao = true;
        }
      } else if (this.ticket.status == TicketConst.STATUS_ASSIGNED && ticketSituacaoForm.rbgAcao == 'aceitar' && projeto.projetoAtivo != null) {
        if (milestoneSelecionado == milestoneProjetoAtivoTicket && sprintSelecionada == sprintProjetoAtivoTicket) {
          this.ticket.sitant = projetoAtivo.equipe.fkCodSituacaoDesenvolvimento;
          this.salvarSituacao = true;
        }
      }

      if (this.ticket.status == TicketConst.STATUS_ASSIGNED && ticketSituacaoForm.rbgAcao == 'acetar' && projeto.projetoAtivo == null) {
        this.ticket.sitant = TicketConst.CODSIT_DESENVOLVIMENTO_SEM_MILESTONE;
        this.salvarSituacao = true;
      }
    }

    if (!this.validaRetrabalho) {
      return;
    }

    if ((ticketSituacaoForm.rbgAcao == 'resolverComoTeste' || ticketSituacaoForm.rbgAcao == 'transferirTeste')) {
      this.ticket.teste = "S";
      this.transferirTecnico = 1;
      this.ticket.tecnico = this.vinculoTecnicoProduto.codTecnicoPreteste;
      this.ticket.sitant = 60;
      this.salvarSituacao = true;
      await this._alertService.question("Atenção", "Deseja realmente finalizar o ticket ?", () => this.confirmaSalvar());
    } else if (ticketSituacaoForm.rbgAcao == 'resolverComoNaoTeste') {
      this.confirmaSalvar();
      this.salvarSituacao = true;
    } else if (ticketSituacaoForm.rbgAcao == 'devolverParaPO') {
      this.transferirTecnico = 2;
      this.salvarSituacao = true;

      this.ticket.status = TicketConst.STATUS_NEW;
      this.ticket.sitant = 16;

      this.limparDadosDeProjetoPO();
      this.confirmaSalvar();
    } else if (!this.usuario.equipes[0].equipe.semProjeto) {
      this.projeto = Object.assign(new Projeto(), this.usuario.equipes[0].equipe.projetoAtivo);

      let sprintProjetoAtivoUsuario = await this._ultilitarioService.getSprint(this.dataAtual, this.projeto);
      let milestoneProjetoAtivoUsuario = this.projeto.milestoneAtivo;
      let parametro = this.parametros.find((param: Parametro) => param.nomeParametro == 'idDepartamentoDesenvolvimento');
      let parametroIdDepartamentoDesenvolvimento = parametro?.valorParametro;

      if ( parametroIdDepartamentoDesenvolvimento == this.usuario.departamento.id.toString()) {
        if (sprintProjetoAtivoUsuario == 0) {
          await this._alertService.question("CONFIRMAÇÃO", "Verificamos que a data atual está fora do projeto. Deseja continuar?", () => this.confirmaSalvar());
        } else if (milestoneProjetoAtivoUsuario != this.ticket.milestone || ticketForm.cmbSprint.toString() != sprintProjetoAtivoUsuario) {
          await this._alertService.question("CONFIRMAÇÃO", "Milestone e sprint selecionada diferente de seu projeto ( Projeto: " + milestoneProjetoAtivoUsuario + " - Sprint: " + sprintProjetoAtivoUsuario + " ). Deseja continuar?",() => this.confirmaSalvar());
        } else {
          this.confirmaSalvar();
        }
      } else {
        this.confirmaSalvar();
      }
    } else {
      this.confirmaSalvar();
    }
  }

  limparDadosDeProjetoPO() {
    this.formularioDados.controls['cmbMilestone'].setValue("");
    this.formularioDados.controls['cmbVersao'].setValue("");
    this.formularioDados.controls['cmbSprint'].setValue("");

    this.ticket.milestone = "";
    this.ticket.version = "";
    this.ticket.sprint = 0;

  }

  mudarIdTecnico(event: any) {
    this.ordemServico.codigoTecnico = event;
    this.ticket.idTecnico = event;
    this.ticket.tecnico = event;
  }

  async confirmaSalvar() {
    this.habilitaBotoeSalvar(true)
    try {
      await this._ticketService.alterarTicket(this.ticket, this.salvarSituacao, this.transferirTecnico);
      await this.atualizarDadosUltimoTicketSalvo();
      this.adicionarTicketAlterado(this.ticket);

      let toolTip: String = "Milestone: " + this.milestoneUltimoTicket + " - Versão: " + this.versaoUltimoTicket;

      if (this.sprintUltimoTicket != null && this.sprintUltimoTicket != "") {
        toolTip = toolTip + " - Sprint: " + this.sprintUltimoTicket;
      }
      if (this.fecharAposSalvar) {
        // await this._alertService.question("Confirmação", "Tem Certeza que Deseja Sair?", this.modalTicket.hide())
      } else {
        this.iniciarFormulario();
        this.limparAnexos();
      }
      this.abaSituacao = false;

    } catch (e) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, "Não foi possível salvar dados do Ticket.");
    } finally {
      this.habilitaBotoeSalvar(false)
    }
  }

  async adicionarTicketAlterado(ticket: Ticket){
    this.ticketsAlterados.splice(this.ticketsAlterados.indexOf(ticket), 1);
    this.ticketsAlterados.unshift(ticket);

    let filtro = new UsuarioHistoricoTicket();
    filtro.fkIdCodord = ticket.id;

    try {
      await this._ticketUsuarioHistoricoService.salvar(filtro)
      await this.listarHistoricoTicketsUsuario();
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async salvarTicket() {
    let ticket = this.formularioDados.value;

    this.ticket.version = ticket.cmbVersao;
    this.ticket.versiongit = ticket.txtVersaoGita + "." + ticket.txtVersaoGitb + "." + ticket.txtVersaoGitc;
    try {
      await this._ticketService.salvar(this.ticket);

    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async cancelarAlteracoes() {
    this.iniciarFormulario()

    if (this.foiAlterado) {
      await this._alertService.question('Confirmação', 'O Ticket possui alterações!\nDeseja continuar e cancelar todas as alterações?', this.iniciarFormulario());
    }
  }

  chkTeste_clickHandler() {
    this.dataAtualServidor();
    this.horaAtualServidor();
  }

  copiarRequisitosParaTarefa() {
    this.txtTarefa = (this.ticket.tarefa == "" ? "" : "\n") + this.txtTarefa + "\n" + FunctionsUtil.converterXhtmlParaRtf(this.ticket.requisito)
  }

  considerarRequisitosNaTarefa() {
    this.txtTarefa = (this.ticket.tarefa == "" ? "" : "\n") + this.txtTarefa + "\n" + "Considerar requisitos.";
  }

  incrementaComentarioNoTicket(comentario: string) {
    this.ticket.comentario += comentario;
  }

  async listarHistoricoTicketsUsuario() {
    try {
      let res = await this._ticketUsuarioHistoricoService.listar(this.usuario.id);
      if (AmfUtil.validarResponse(res)) {
        this.ticketsAlterados = Object.assign(new Array(), res.data.body)
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  abreTicket() {
    if(this.codOrd == 0)
      return;

    window.open("http://projetos.sgsistemas.com.br/sgsistemas/ticket/" + this.codOrd);
  }

  abreOrdemServico() {
    if(this.codOrd == 0)
      return;

    this.homeComponent.openOrdemServico(this.codOrd, true, false)
  }

  habilitarMotivo() {
    if (this.ticket.pontos == this.formularioDados.controls['cmbPontos'].value) {
      this.formularioAbaDetalheTicket.controls['txtMotivoPontoAlterado'].disable();
    } else {
      this.formularioAbaDetalheTicket.controls['txtMotivoPontoAlterado'].enable();
    }
  }

  vizualizaOrdemServico(ticket: string){
    if(ticket == null)
      return;

    this.homeComponent.openOrdemServico(this.codOrd, true, true);

  }

  private async   listaTickets(){
    let milestone: string = this.formularioDados.controls['cmbMilestone'].value
    let versao: string = this.formularioDados.controls['cmbVersao'].value
    let sprint: string = this.formularioDados.controls['cmbSprint'].value
    let filtros  = new Array()
    this._arrayGridTicket = []

    if(milestone && Number(sprint) > 0){
      filtros.push(new Filtro( FiltroConst.TICKET_MILESTONE, milestone))
      filtros.push(new Filtro( FiltroConst.TICKET_SPRINT, sprint))
      filtros.push(new Filtro( FiltroConst.TICKET_TIPOIN, "^" + Ticket.TIPO_TAREFA + "$|^" + Ticket.TIPO_NP + "$" + "$|^" + Ticket.TIPO_ERRO + "$|^" + Ticket.TIPO_ERRO_PARADA + "$|^" + Ticket.TIPO_ERRO_RETORNO))
      this.hbTotalPontos = "- Milestone: " + milestone + "\n- Versão: " + versao + "\n- Sprint: " + sprint
    }else {
      this.lnkTotalPontos = "Total de Pontos: 0";
      return;
    }

    try {
      let res = await this._ticketService.listar(filtros)
      this.totalDePontos = 0
      if(AmfUtil.validarResponse(res)){
       this._arrayGridTicket = res.data.body       
       this._arrayGridTicket.forEach(ticket => {
          this.totalDePontos += Number(ticket.pontos)
       });
      }
      this.lnkTotalPontos = "Total de Pontos: " + this.totalDePontos.toString();
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  abrirModalListagemTicketsPesqusia(){
    this.modalListagemTicketsPesquisa.preencherGrid( this._arrayGridTicket, this.lnkTotalPontos)
    this.isModalOpen = true;
  }

  desfazer(){}

  refazer(){}

  @HostListener('window:keydown', ['$event'])
  atalhos(event: KeyboardEvent) {

    if (this.isModalOpen && event.key === 'Escape') {
      event.preventDefault();
      this.closeModal();
      return;
    }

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

  closeModal(){
    this.isModalOpen = false;
  }
}
