import { map } from 'rxjs';
import { Component, HostListener } from '@angular/core';
import { EquipeService } from 'src/app/service/web/equipe.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { AlertConst } from 'src/app/const/alert-const';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { Usuario } from 'src/app/model/web/usuario';
import { TracService } from 'src/app/service/web/trac.service';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { TicketService } from 'src/app/service/web/ticket.service';
import { ExportaGrid } from 'src/app/util/exporta-gid';
import { HomeComponent } from 'src/app/component/home/home.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-listagem-ticket-nao-testados',
  templateUrl: './listagem-ticket-nao-testados.component.html',
  styleUrls: ['./listagem-ticket-nao-testados.component.scss']
})
export class ListagemTicketNaoTestadosComponent {

  visible: boolean = false;

  _cmbEquipe: any[] = [];
  cmbEquipe: string = '';

  _cmbMilestone: [] = [];
  cmbMilestone: string = '';

  _cmbSprint: any[] = [{ value: 1, label: '1' }, { value: 2, label: '2' }, { value: 3, label: '3' }, { value: 4, label: '4' }];
  cmbSprint: number = 0;
  
  carregando: boolean = false;
  expandirConfigColuna: boolean = false;


  _gdTicket: any[] = [];

  colunas: any[] = [
    { idx: 0, id: "id", width: 80, header: "Ticket", field: "id", tipo: "string", visivel: true },
    { idx: 1, id: "summary", width: 80, header: "Descrição do Ticket", field: "summary", tipo: "string", visivel: true },
    { idx: 2, id: "pontos", width: 80, header: "Pontos", field: "pontos", tipo: "inteiro", visivel: true },
    { idx: 3, id: "owner", width: 80, header: "Técnico", field: "owner", tipo: "string", visivel: true },
  ];

  usuario: Usuario = new Usuario;
  cardName: string = "listagem-ticket-nao-testados"

  constructor(
    private _equipeService: EquipeService, 
    private _notificationService: NotificationService, 
    private _tracService: TracService,
    private _usuarioStorageService: UsuarioStorageService,
    private _utilitarioService: UtilitarioService,
    private _ticketService: TicketService,
    private _homeComponent: HomeComponent,
    private _cardManagerService: CardmanagerService
    ) {
      this.usuario = this._usuarioStorageService.get();      
    }

  open() {
    this.visible = true;
    this.listarEquipe();
  }
  
  onClose() {
    this.visible = false;
    this._cardManagerService.removeCard("listagem-ticket-nao-testados")
  }

  async listarTicket() {
    this.carregando = true;
    let filtro: Filtro[] = [];
    let milestoneEquipe: string = '';

    if (this.cmbMilestone) {
      filtro.push(new Filtro(FiltroConst.TICKET_MILESTONE, this.cmbMilestone))
    
    } else if (this.cmbEquipe) {
      this._cmbMilestone.forEach((element: any, indice) => {
        if ((indice > 0) && (indice <  this._cmbMilestone.length)) {
          milestoneEquipe += '|';
        }
        milestoneEquipe += element.label;
      });
      filtro.push(new Filtro(FiltroConst.TICKET_MILESTONE_EQUIPE, milestoneEquipe));

    }
    if (this.cmbSprint) {
      filtro.push(new Filtro(FiltroConst.TICKET_SPRINT, this.cmbSprint.toString()))
    }

    try {
      let res = await this._ticketService.localizarTicketsNaoTestado(filtro);
      
      if (AmfUtil.validarResponse(res)) {
        this._gdTicket = res.data.body;
        this.carregando = false;
      }

    
    } catch (Error: any) {
      this.carregando = false;
      console.error(Error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, Error.message);
    }
  }

  exportarListagemParaXLS() {
    let colunaSelecionada: Array<any> = Array();
    let arrayDados: Array<any> = new Array();
    let i = 0;

    this.colunas.forEach(coluna => {
      if (coluna.visivel) {
        colunaSelecionada.push(coluna);
      }
    });

    this._gdTicket.forEach(dados => {
      let row = "";
      this.colunas.forEach(coluna => {
        if (coluna.visivel) {
          row += this.getValue(dados, coluna.field) + "#|#"
        }
      })
      arrayDados.push(row)
    });

    ExportaGrid.exportarListagemParaXLS(colunaSelecionada, arrayDados, "ticketsNaoTestados.xls", "Tickets Não Testados");

  }

  getValue(obj: any, field: string): string {
    if (!field.indexOf("."))
      return field

    const properties = field.split('.');
    return properties.reduce((prev, curr) => prev ? prev[curr] : undefined, obj);
  }


  alterarTicket(row: any) {
    this._homeComponent.openTicket(row.id);
  }

  async listarEquipe() {
    try {
      let res = await this._equipeService.listar([])
      if (AmfUtil.validarResponse(res)) {
        this._cmbEquipe = res.data.body.map((equipe: any) => ({"label": equipe.descricao, "value":equipe.id}));
        
        if (this.usuario.equipeSelecionada.equipe != null) {
          this.cmbEquipe = this.usuario.equipeSelecionada.equipe.id.toString();
          if (this.usuario.equipeSelecionada.equipe.projetoAtivo) {
            this.cmbMilestone = this.usuario.equipeSelecionada.equipe.projetoAtivo.milestoneAtivo;
          }
        }
        await this.listarMilestone()
      }

    } catch(Error: any) {
      console.error(Error)  ;
      this._notificationService.error(AlertConst.TITLE_DEFAULT, Error.message);
    }
  }

  async listarMilestone() {
    
    try {

      let filtro = new Array();
      let equipe: string = ''
      
      if ( this.cmbEquipe != '') {
        equipe = this._cmbEquipe.find(idEquipe => idEquipe.value == this.cmbEquipe).label;
        filtro.push(new Filtro(FiltroConst.MILESTONE_EQUIPE, equipe))
      }
      
      let res = await this._tracService.listarMilestone(filtro);
      if (AmfUtil.validarResponse(res)) {
        this._cmbMilestone = res.data.body.map((milestone: any) => ({"label":milestone.name, "value":milestone.name}));
      

        this.cmbSprint = this._utilitarioService.getSprint(new Date(), this.usuario.equipeSelecionada.equipe.projetoAtivo);
      }
    } catch (Error: any) {
      console.error(Error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, Error.message);
    }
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
