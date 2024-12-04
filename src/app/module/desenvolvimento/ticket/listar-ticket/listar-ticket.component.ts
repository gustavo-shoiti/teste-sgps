import { UsuarioService } from 'src/app/service/web/usuario.service';
import { ProatpService } from 'src/app/service/sgps/proatp.service';
import { TracService } from 'src/app/service/web/trac.service';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { AmfUtil } from 'src/app/util/amf-util';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';

import { ExportaGrid } from 'src/app/util/exporta-gid';
import { PermissionUtil } from 'src/app/util/permission-util';
import { UsuarioFiltro } from 'src/app/model/web/usuario-filtro';
import { UsuarioFiltroService } from 'src/app/service/web/usuario-filtro.service';
import { TicketService } from 'src/app/service/web/ticket.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { HomeComponent } from 'src/app/component/home/home.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-listar-ticket',
  templateUrl: './listar-ticket.component.html',
  styleUrls: ['./listar-ticket.component.scss']
})
export class ListarTicketComponent {
  valorFiltroEquipe: string = "";
  valorFiltroMilestone: string = "";
  valorFiltroSprint: string = "";
  valorFiltroPor: string = "";
  valorFiltroOpcao: string = "";
  valorFiltroStatus: string = "";

  opcoesFiltroEquipe = new Array();
  opcoesFiltroMilestone = new Array();
  opcoesFiltroSprint = new Array();
  opcoesFiltroPor = new Array();
  opcoesFiltroOpcao = new Array();
  opcoesFiltroStatus = new Array();
  opcoesFiltroProduto = new Array();
  opcoesFiltroUsuario = new Array();
  opcoesFiltroTipo = new Array();
  opcoesFiltroTestado = new Array();
  cmbTipo = new Array();
  cmbProdutos = new Array();
  cmbUsuario = new Array();
  idEquipes = new Array();
  rows = new Array();
  checkboxColunas = new Array();
  cmbEquipe = new Array();

  loading: boolean = true;
  customize: boolean = false;
  showAlterarTicket: boolean = false;
  permissaoAlterarTicket: boolean = false;
  permissaoEditarOs: boolean = false;
  carregarFiltroUsuario: boolean = true;
  visible: boolean = false;

  pontos: number = 0;
  isModalOpen: boolean = false;
  cardName: string = "listar-ticket"

  colunas = [{ id: 1, header: 'Ticket', visible: true, field: 'id', tipo: "string", width: 80, },
              { id: 2, header: 'Summary', visible: true, field: 'summary', tipo: "string",width: 200},
              { id: 3, header: 'Milestone', visible: true, field: 'milestone', tipo: "string",width: 200},
              { id: 4, header: 'Sprint', visible: true, field: 'sprint', tipo: "string",width: 80},
              { id: 5, header: 'Status', visible: true, field: 'status', tipo: "string",width: 80},
              { id: 6, header: 'Resolution', visible: false, field: 'resolution', tipo: "string",width: 80},
              { id: 7, header: 'Type', visible: true, field: 'type', tipo: "string",width: 80},
              { id: 8, header: 'Owner', visible: true, field: 'owner', tipo: "string",width: 100},
              { id: 9, header: 'Component', visible: true, field: 'component', tipo: "string",width: 120},
              { id: 10, header: 'Version', visible: false, field: 'version', tipo: "string",width: 100},
              { id: 11, header: 'Modified', visible: false, field: 'changetime', tipo: "string",width: 170},
              { id: 12, header: 'Pontos estimados', visible: true, field: 'pontos', tipo: "inteiro",width: 180},
              { id: 13, header: 'Pontos retrabalho', visible: false, field: 'pontosRetrabalho', tipo: "string",width: 180},
              { id: 14, header: 'S.L.A', visible: false, field: 'sla', width: 60, tipo: "string",},
              { id: 15, header: 'Reporter', visible: false, field: 'reporter', width: 70, tipo: "string",},
              { id: 16, header: 'Testado por', visible: false, field: 'TestadoPorDataField', width: 100, tipo: "string",}];

  constructor(private _notificationService: NotificationService,
    private _ticketService: TicketService,
    private _equipeService: EquipeService,
    private _milestoneService: TracService,
    private _produtoService: ProatpService,
    private _usuarioService: UsuarioService,
    private _tipoService: TracService,
    private _usuarioStorage: UsuarioStorageService,
    private _usuarioFiltroService: UsuarioFiltroService,
    private _homeComponet: HomeComponent,
    private _cardManagerService: CardmanagerService) { }

  open(){
    this.loadEquipes();
    this.loadSprints();
    this.loadStatus();
    this.loadFiltroPor();
    this.loadFiltros();
    this.loading = false;
    this.loadPermissao();
    this.visible = true;
  }

  async loadPermissao() {
    this.permissaoAlterarTicket = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'Ticket', 'alterar');
    this.permissaoEditarOs = PermissionUtil.hasPermission(this._usuarioStorage.get().permissoes, 'OrdemDeServico', 'alterar');
  }

   async loadFiltros() {
    await this.loadMilestones();
    await this.loadFiltroProduto();
    await this.loadFiltroUsuario();
    await this.loadFiltroTestado();
    await this.loadFiltroOpcao();
    await this.loadFiltroTipo();
    await this.selecionarFiltroPadraoDoUsuario();
    await this.selecionarFiltroPadraoDoUsuarioP2();

  }

  async loadEquipes() {
    try {
      let res = await this._equipeService.listar([]);
      if (AmfUtil.validarResponse(res)) {
        this.cmbEquipe = res.data.body;
        this.idEquipes = res.data.body.map(
          (equipe: any) => new Object({ descricao: equipe.descricao, valor: equipe.id })
        );
        this.opcoesFiltroEquipe = res.data.body.map(
          (equipe: any) => new Option(equipe.descricao, equipe.descricao)
        );
      }
    } catch (e: any) {
      console.error('ListarTicketComponent.laodEquipes', e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async loadMilestones() {
    let filtro = new Array<Filtro>();
    try {
      filtro.push(new Filtro(FiltroConst.MILESTONE_EQUIPE, this.valorFiltroEquipe));
      let res = await this._milestoneService.listarMilestone(filtro);
      if (AmfUtil.validarResponse(res)) {
        this.opcoesFiltroMilestone = res.data.body.map(
          (milestone: any) => new Option(milestone.name, milestone.name)
        );
      }
    } catch (e: any) {
      console.error('ListarTicketComponent.loadMilestones', e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  loadSprints() {
    this.opcoesFiltroSprint = [
      { label: '1', value: '1' },
      { label: '2', value: '2' },
      { label: '3', value: '3' },
      { label: '4', value: '4' }
    ]
  }

  loadStatus() {
    this.opcoesFiltroStatus = [
      { label: 'New', value: 'new' },
      { label: 'Assigned', value: 'assigned' },
      { label: 'Reopened', value: 'reopened' },
      { label: 'Closed', value: 'closed' }
    ]
  }

  loadFiltroPor() {
    this.opcoesFiltroPor = [
      { label: 'Produto', value: FiltroConst.TICKET_PRODUTO },
      { label: 'Usuario', value: FiltroConst.TICKET_USUARIO },
      { label: 'Tipo', value: FiltroConst.TICKET_TIPO },
      { label: 'Testado', value: FiltroConst.TICKET_TESTADO },
    ];
  }

  loadFiltroOpcao() {
    switch (this.valorFiltroPor) {
      case FiltroConst.TICKET_PRODUTO:
        this.opcoesFiltroOpcao = this.opcoesFiltroProduto;
        break;
      case FiltroConst.TICKET_USUARIO:
        this.opcoesFiltroOpcao = this.opcoesFiltroUsuario;
        break;
      case FiltroConst.TICKET_TIPO:
        this.opcoesFiltroOpcao = this.opcoesFiltroTipo;
        break;
      case FiltroConst.TICKET_TESTADO:
        this.opcoesFiltroOpcao = this.opcoesFiltroTestado;
        break;
      default:
        this.opcoesFiltroOpcao = [];
        break;
    }
  }

  async loadFiltroProduto() {
    let filtro = new Array<Filtro>();
    try {
      let valor = this.idEquipes.filter((equipe) => { return equipe.descricao === this.valorFiltroEquipe });
      filtro.push(new Filtro(FiltroConst.PRODUTO_EQUIPE, valor.length > 0 ? valor[0].valor : ''));
      let res = await this._produtoService.listar(filtro);
      if (AmfUtil.validarResponse(res)) {
        this.cmbProdutos = res.data.body;
        this.opcoesFiltroProduto = res.data.body.map(
          (produto: any) => new Option(produto.descricao, produto.descricao)
        );
      }
    } catch (e: any) {
      console.error('ListarTicketComponent.loadFiltroProduto', e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async loadFiltroUsuario() {
    let filtro = new Array<Filtro>();
    try {
      let valor = this.idEquipes.filter((equipe) => { return equipe.descricao === this.valorFiltroEquipe });
      filtro.push(new Filtro(FiltroConst.USUARIO_EQUIPE, valor.length > 0 ? valor[0].valor : ''));
      filtro.push(new Filtro(FiltroConst.USUARIO_BLOQUEADO, 'N'));
      let res = await this._usuarioService.listar(filtro);
      if (AmfUtil.validarResponse(res)) {
        this.cmbUsuario = res.data.body;
        this.opcoesFiltroUsuario = res.data.body.map(
          (usuario: any) => new Option(`${usuario.id} - ${usuario.nome}`, usuario.login)
        );
      }
    } catch (e: any) {
      console.error('ListarTicketComponent.loadTickets', e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async loadFiltroTipo() {
    try {
      let res = await this._tipoService.listarTicketType();
      if (AmfUtil.validarResponse(res)) {
        this.cmbTipo = res.data.body;
        this.opcoesFiltroTipo = res.data.body.map(
          (tipo: any) => new Option(tipo.name, tipo.name)
        );
      }
    } catch (e: any) {
      console.error('ListarTicketComponent.loadTickets', e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  async loadFiltroTestado() {
    this.opcoesFiltroTestado = [
      { label: 'Sim', value: FiltroConst.TICKET_TESTADO },
      { label: 'Não', value: FiltroConst.TICKET_NAO_TESTADO }
    ];
  }

  async loadTickets() {
    let filtros = new Array<Filtro>();
    this.pontos = 0;
    try {
      if (this.valorFiltroMilestone) {
        filtros.push(new Filtro(FiltroConst.TICKET_MILESTONE, this.valorFiltroMilestone));
      }

      if (this.valorFiltroSprint) {
        filtros.push(new Filtro(FiltroConst.TICKET_SPRINT, this.valorFiltroSprint));
      }

      if (this.valorFiltroStatus) {
        filtros.push(new Filtro(FiltroConst.TICKET_STATUS, this.valorFiltroStatus));
      }

      if (this.valorFiltroPor && this.valorFiltroOpcao) {
        if (this.valorFiltroOpcao !== FiltroConst.TICKET_TESTADO && this.valorFiltroOpcao !== FiltroConst.TICKET_NAO_TESTADO) {
          filtros.push(new Filtro(this.valorFiltroPor, this.valorFiltroOpcao));
        } else {
          filtros.push(new Filtro(this.valorFiltroOpcao, ''));
        }
      }

      this.loading = true;

      let res = await this._ticketService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.rows = res.data.body;

        this.rows.forEach(
          row => this.pontos += isNaN(Number(row.pontos)) === true ? 0 : Number(row.pontos)
        );

        this.loading = false;

        this.salvarFiltroUsuario()
      }

    } catch (e: any) {
      console.error('ListarTicketComponent.loadTickets', e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  private async salvarFiltroUsuario() {
    let filtros = new Array();
    let usuarioFiltro = new UsuarioFiltro();

    usuarioFiltro.fkIdWebUsuario = this._usuarioStorage.get().id;
    usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_TICKET;
    usuarioFiltro.nomeFiltro = UsuarioFiltro.EQUIPE;
    usuarioFiltro.valorFiltro = FiltroConst.TICKET_MILESTONE_EQUIPE + UsuarioFiltro.SEPARADOR_VALORES + (this.valorFiltroEquipe ? this.cmbEquipe.find(equipe => equipe.descricao == this.valorFiltroEquipe).id : "");
    filtros.push(usuarioFiltro);

    usuarioFiltro = new UsuarioFiltro()
    usuarioFiltro.fkIdWebUsuario = this._usuarioStorage.get().id;
    usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_TICKET;
    usuarioFiltro.nomeFiltro = UsuarioFiltro.MILLESTONE;
    usuarioFiltro.valorFiltro = FiltroConst.TICKET_MILESTONE + UsuarioFiltro.SEPARADOR_VALORES + (this.valorFiltroMilestone ? this.valorFiltroMilestone : "");
    filtros.push(usuarioFiltro);

    usuarioFiltro = new UsuarioFiltro()
    usuarioFiltro.fkIdWebUsuario = this._usuarioStorage.get().id;
    usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_TICKET;
    usuarioFiltro.nomeFiltro = UsuarioFiltro.SPRINT;
    usuarioFiltro.valorFiltro = FiltroConst.TICKET_SPRINT + UsuarioFiltro.SEPARADOR_VALORES + (this.valorFiltroSprint ? this.valorFiltroSprint : "");
    filtros.push(usuarioFiltro);

    usuarioFiltro = new UsuarioFiltro()
    usuarioFiltro.fkIdWebUsuario = this._usuarioStorage.get().id;
    usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_TICKET;
    usuarioFiltro.nomeFiltro = UsuarioFiltro.STATUS;
    usuarioFiltro.valorFiltro = FiltroConst.TICKET_STATUS + UsuarioFiltro.SEPARADOR_VALORES + (this.valorFiltroStatus ? this.valorFiltroStatus : "");
    filtros.push(usuarioFiltro);

    let valorFiltroSelecionado = "";
    let tipoFiltroSelecionado = "";
    if (this.valorFiltroPor) {
      tipoFiltroSelecionado = this.valorFiltroPor;
      switch (this.valorFiltroPor) {
        case FiltroConst.TICKET_PRODUTO:
          if (this.valorFiltroOpcao) {
            valorFiltroSelecionado = this.cmbProdutos.find(produto => produto.descricao == this.valorFiltroOpcao).sr_recno;
          }
          break;
        case FiltroConst.TICKET_USUARIO:
          if (this.valorFiltroOpcao) {
            valorFiltroSelecionado = this.cmbUsuario.find(usuario => usuario.login == this.valorFiltroOpcao).id;
          }
          break;
        case FiltroConst.TICKET_TIPO:
          if (this.valorFiltroOpcao) {
            valorFiltroSelecionado = this.valorFiltroOpcao;
          }
          break;
        case "TESTADO_POR":
          if (this.valorFiltroOpcao) {
            valorFiltroSelecionado = this.valorFiltroOpcao;
          }
          break;
      }
    }

    usuarioFiltro = new UsuarioFiltro();
    usuarioFiltro.fkIdWebUsuario = this._usuarioStorage.get().id;
    usuarioFiltro.nomeTela = UsuarioFiltro.TELA_LISTAGEM_TICKET;
    usuarioFiltro.nomeFiltro = UsuarioFiltro.FILTRAR_POR;
    usuarioFiltro.valorFiltro = tipoFiltroSelecionado + UsuarioFiltro.SEPARADOR_VALORES + valorFiltroSelecionado;
    filtros.push(usuarioFiltro);

    filtros.forEach(async filtro => {
      try {
        let res = await this._usuarioFiltroService.salvar(filtro)
        if (AmfUtil.validarResponse(res)) {
          let filtro = new Array();
          filtro.push(new Filtro(FiltroConst.USUARIO_FILTRO_ID_USUARIO, this._usuarioStorage.get().id.toString()));
          this.listar(filtro)
        }
      } catch (error: any) {
        console.error(error);
        this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
      }
    });
  }

  private async listar(filtro: any[]) {
    try {
      let res = await this._usuarioFiltroService.listar(filtro)
      if (AmfUtil.validarResponse(res)) {
        let usuario = this._usuarioStorage.get();
        usuario.filtros = res.data.body
        this._usuarioStorage.set(usuario);
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async selecionarFiltroPadraoDoUsuario() {
    if (this._usuarioStorage.get().filtros != null && this._usuarioStorage.get().filtros.length > 0) {
      this._usuarioStorage.get().filtros.forEach(usuarioFiltro => {
        if (usuarioFiltro.nomeTela == UsuarioFiltro.TELA_LISTAGEM_TICKET) {
          if (usuarioFiltro.nomeFiltro == UsuarioFiltro.EQUIPE) {
            if (usuarioFiltro.valorFiltro == "") {
              this.valorFiltroEquipe = "";
            } else {
              this.valorFiltroEquipe = this.cmbEquipe.find(equipe => equipe.id == usuarioFiltro.valorFiltro).descricao;
            }
          }

          if (usuarioFiltro.nomeFiltro == UsuarioFiltro.STATUS) {
            if (usuarioFiltro.valorFiltro == "") {
              this.valorFiltroStatus = "";
            } else {
              this.valorFiltroStatus = usuarioFiltro.valorFiltro
            }
          }

          if (usuarioFiltro.nomeFiltro == UsuarioFiltro.SPRINT) {
            if (usuarioFiltro.valorFiltro == "") {
              this.valorFiltroSprint = "";
            } else {
              this.valorFiltroSprint = usuarioFiltro.valorFiltro;
            }
          }
        }
      });
    }
  }

  private selecionarFiltroPadraoDoUsuarioP2() {
    if (this._usuarioStorage.get().filtros != null && this._usuarioStorage.get().filtros.length > 0) {
      this._usuarioStorage.get().filtros.forEach(async usuarioFiltro => {
        if (usuarioFiltro.nomeTela == UsuarioFiltro.TELA_LISTAGEM_TICKET) {
          if (usuarioFiltro.nomeFiltro == UsuarioFiltro.MILLESTONE) {
            if (usuarioFiltro.valorFiltro == "") {
              this.valorFiltroMilestone = ""
            } else {
              this.valorFiltroMilestone = usuarioFiltro.valorFiltro;
            }
          }

          if (usuarioFiltro.nomeFiltro == UsuarioFiltro.FILTRAR_POR) {
            if (usuarioFiltro.valorSelecionado == "" || usuarioFiltro.valorFiltro == "") {
              this.valorFiltroPor = "";
            } else {
              this.valorFiltroPor = usuarioFiltro.valorSelecionado
            }

            await this.loadFiltroOpcao();

            switch (this.valorFiltroPor) {
              case FiltroConst.TICKET_PRODUTO:
                this.valorFiltroOpcao = this.cmbProdutos.find(produto => produto.sr_recno == usuarioFiltro.valorFiltro).descricao;
                break;
              case FiltroConst.TICKET_USUARIO:
                this.valorFiltroOpcao = this.cmbUsuario.find(usuario => usuario.id == usuarioFiltro.valorFiltro).login;
                break;
              case FiltroConst.TICKET_TIPO:
                this.valorFiltroOpcao = this.valorFiltroOpcao;
                break;
              case "TESTADO_POR":
                this.valorFiltroOpcao = this.valorFiltroOpcao;
                break;
            }
          }
        }
      });
    }
  }

  setVisibleColumns(colunaId: number) {
    this.colunas.every(coluna => {
      if (coluna.id == colunaId) {
        coluna.visible == true ? coluna.visible = false : coluna.visible = true;
        return false;
      } else return true;
    });
  }

  customizeColumns() {    
    this.customize
      ? this.customize = false
      : this.customize = true;
  }

  exportToXLS() {

    let colunaSelecionada: Array<any> = Array();
    let arrayDados: Array<any> = new Array();

    this.colunas.forEach(coluna => {
      if (coluna.visible) {
        colunaSelecionada.push(coluna);
      }
    });

    this.rows.forEach(dados => {
      let row = "";
      this.colunas.forEach(coluna =>{
        if(coluna.visible){
          row += dados[coluna.field] + "#|#"
        }
      })
      arrayDados.push(row)
    });

    ExportaGrid.exportarListagemParaXLS(colunaSelecionada, arrayDados, 'ListagemTickets.xls', 'Listagem de Tickets');

  }

  editarTicket(row: any) {
    this._homeComponet.openTicket(row.id)
  }

  async alterarOrdemServico(row: any) {
    this._homeComponet.openOrdemServico(row.id, true, false)
  }

  closed() {
    this.visible = false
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
