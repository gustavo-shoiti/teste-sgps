import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ClienteService } from 'src/app/service/web/cliente.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { TableUtil } from 'src/app/util/table-util';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { NotificationService } from 'src/app/service/shared/notification.service';

@Component({
  selector: 'app-modal-listagem-simples-cliente',
  template: `
  <app-modal-basic #modal [dialogClass]="'modal-lg'">

    <div class="app-modal-header">

      <label class="modal-title">Clientes</label>

      <button type="button" class="close basic-close" (click)="this.close()">
        <span aria-hidden="true">&times;</span>
      </button>

    </div>

    <div class="app-modal-body">

      <span style="float: right; margin-left: 3px;" (click)="customizeColumns()" *ngIf="!this.loading">
        <i class="icofont icofont-gear icofont-2x"></i>
      </span>

      <div class="form-row">

        <div class="col-sm-1" style="text-align: center">
          <label>Filtrar por:</label>
        </div>

        <div class="col-sm-3">
          <select name="select" class="form-select" style="height: 25px; width: 100%;"
          [(ngModel)]="filter" (ngModelChange)="updateFilterInput()">
            <option *ngFor="let option of filterBy" [value]="option.value">{{option.label}}</option>
          </select>
        </div>

        <div class="col-sm-7">
          <input type="text" class="form-input" style="height: 25px; width: 100%;"
          [(ngModel)]="filterValue" (keyup.enter)="loadClients()" [disabled]="filter === 'todos'">
        </div>

        <div class="col-sm-1">
          <button class="btn btn-primary btn-sm" type="button" style="height: 25px; width: 100%;" (click)="loadClients()">
            <i class="fa fa-search align-top" aria-hidden="true"></i>
          </button>
        </div>

      </div>

      <div class="text-center m-t-25" *ngIf="this.loading">
        <div class="spinner-border" style="width: 3rem; height: 3rem;" role="status"></div>
      </div>

      <div *ngIf="!this.loading">

        <div class="m-t-5" *ngIf="customize" style="margin-left: auto; margin-right: auto;">
          <div *ngFor="let linha of menuColunas(5)" style="display: flex; flex-flow: row wrap; justify-content: center; align-items: center;">
            <div *ngFor="let coluna of linha" style="flex: 1 1 0px; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis;">
              <div *ngIf="coluna !== ''">
              <input type="checkbox" [checked]="coluna.visible" (click)="setVisibleColumns(coluna.id)">
              <label class="m-l-5 small" (click)="setVisibleColumns(coluna.id)">{{coluna.name}}</label>
              </div>
            </div>
          </div>
        </div>


      </div>

    </div>

  </app-modal-basic>
  `,
  styleUrls: ['./modal-listagem-simples-cliente.component.scss']
})
export class ModalListagemSimplesClienteComponent implements OnInit {

  @Output() selected: EventEmitter<any> = new EventEmitter();
  @ViewChild('modal') modal!: ModalBasicComponent;
  tableConfig = TableUtil.getConfig();
  loading: boolean = false;
  rows: any[] = [];
  selectedRow: any;
  filter: string = 'todos';
  filterValue: string = '';

  customize: boolean = false;

  columns = [
    { id: 1, name: 'Cód. SgsCli', prop: 'sgscli.empresa', visible: true, frozenLeft: true, width: 140 },
    { id: 2, name: 'Cód. CadCli', prop: 'cadcli.codcli10', visible: false, frozenLeft: false, width: 145 },
    { id: 3, name: 'Responsável', prop: 'nomeResponsavel', visible: true, frozenLeft: false, width: 200 },
    { id: 4, name: 'Razão Social', prop: 'cadcli.razsoc10', visible: true, frozenLeft: false, width: 370 },
    { id: 5, name: 'Nome Fantasia', prop: 'cadcli.nomefan10', visible: true, frozenLeft: true, width: 280 },
    { id: 6, name: 'Situação', prop: 'situacao', visible: true, frozenLeft: false, width: 120 },
    { id: 7, name: 'CNPJ/CPF', prop: 'cadcli.cgccpf10', visible: true, frozenLeft: false, width: 160 },
    { id: 8, name: 'Cidade', prop: 'cidade', visible: true, frozenLeft: false, width: 170 },
    { id: 9, name: 'Endereço', prop: 'cadcli.endcli10', visible: true, frozenLeft: false, width: 430 },
    { id: 10, name: 'Bairro', prop: 'cadcli.bairro10', visible: true, frozenLeft: false, width: 100 },
    { id: 11, name: 'CEP', prop: 'cadcli.cepcli10', visible: true, frozenLeft: false, width: 100 },
    { id: 12, name: 'Telefone', prop: 'cadcli.fonecli10', visible: false, frozenLeft: false, width: 130 },
    { id: 13, name: 'E-mail', prop: 'cadcli.emailcli10', visible: false, frozenLeft: false, width: 330 },
  ];

  filterBy = [
    { value: 'todos', label: "Todos" },
    { value: FiltroConst.CLIENTE_PESQUISA_NOME_FANTASIA, label: "Nome Fantasia" },
    { value: FiltroConst.CLIENTE_PESQUISA_RAZAO_SOCIAL, label: "Razão Social" },
    { value: FiltroConst.CLIENTE_PESQUISA_CNPJ_CPF, label: "CPF/CNPJ" },
    { value: FiltroConst.CLIENTE_PESQUISA_TELEFONE, label: "Telefone" },
    { value: FiltroConst.CLIENTE_PESQUISA_EMAIL, label: "Email" },
    { value: FiltroConst.CLIENTE_PESQUISA_CODIGO, label: "Código CadCli" },
    { value: FiltroConst.CLIENTE_PESQUISA_CODIGO_SGS, label: "Código SgsCli" },
    { value: FiltroConst.CLIENTE_PESQUISA_ENDERECO, label: "Endereço" }
  ];


  constructor(private _clienteService: ClienteService,
    private _notificationService: NotificationService
  ) { }

  ngOnInit() {
  }

  open() { // cpfcnpj: string
    this.rows = [];
    this.modal.show();
    this.filter = 'todos';
    this.filterValue = '';
  }

  close() {
    this.modal.hide();
  }

  onGetMessages(): any {
    return TableUtil.getMessagesDefault();
  }

  getVisibleColumns() {
    return this.columns.filter(column => { return column.visible === true });
  }

  updateFilterInput() {
    //this.filterValue = '';
  }

  selectRow(event: any) {
    if (event.type === 'dblclick' && event.row !== undefined) {
      this.selected.emit(event.row);
    }
  }

  async loadClients() {
    this.loading = true;
    let filtro = [];
    try {
      if (this.filter && this.filter != "todos") {
        filtro.push(new Filtro(this.filter, this.filterValue));
      }
      let res = await this._clienteService.listar(filtro, 100);
      if (AmfUtil.validarResponse(res)) {
        this.rows = res.data.body;
      }
    } catch (e: any) {
      console.error('erro', e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
    this.loading = false;
  }

  customizeColumns() {
    this.customize
      ? this.customize = false
      : this.customize = true;
  }

  menuColunas(numeroColunas: number): any[] {
    let index: number = 0;
    let linhas: any[] = [];
    this.columns.forEach(coluna => {
      if (coluna.id % numeroColunas == 1) {
        linhas.push([]);
        linhas[index].push(coluna);
        index++;
      } else linhas[index - 1].push(coluna);
    });
    while (numeroColunas > linhas[index - 1].length) linhas[index - 1].push('');
    return linhas;
  }

  setVisibleColumns(colunaId: number) {
    this.columns.every(coluna => {
      if (coluna.id == colunaId) {
        coluna.visible == true ? coluna.visible = false : coluna.visible = true;
        return false;
      } else return true;
    });
  }

}
