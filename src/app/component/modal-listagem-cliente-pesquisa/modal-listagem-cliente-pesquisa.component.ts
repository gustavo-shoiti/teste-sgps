import { FormGroup } from '@angular/forms';
import { Component, Output, ViewChild, EventEmitter } from '@angular/core';
import { Option } from 'src/app/model/shared/option';
import { AmfUtil } from 'src/app/util/amf-util';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { ClienteService } from 'src/app/service/web/cliente.service';
import { CepMascaraPipe } from '../../util/cep-mascara.pipe';
import { Filtro } from 'src/app/model/filtro/filtro';
import { NotificationConst } from 'src/app/const/notification-const';
import { CpfMascaraPipe } from 'src/app/util/cpf-mascara.pipe';
import { TelefoneMascaraPipe } from 'src/app/util/telefone-mascara.pipe';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-modal-listagem-cliente-pesquisa',
  templateUrl: './modal-listagem-cliente-pesquisa.component.html',
  styleUrls: ['./modal-listagem-cliente-pesquisa.component.scss']
})
export class ModalListagemClientePesquisaComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;
  @Output() close = new EventEmitter();
  @Output() afterBuscar:any;

  _rows = new Array<any>();

  formGroup!: FormGroup;

  _title: string = "Clientes";
  textoFiltro: string = "";
  filtroSelecionado: string = "todos";
  botaoPesquisa: boolean = true;
  colunas: boolean = false;

  filtro: Option[] = [
    { value: '', label: 'Selecione o Filtro'},
    { value: FiltroConst.CLIENTE_PESQUISA_CODIGO_SGS, label: 'Código SgsCli' },
    { value: FiltroConst.CLIENTE_PESQUISA_CODIGO, label: 'Código CadCli' },
    { value: FiltroConst.CLIENTE_PESQUISA_NOME_FANTASIA, label: "Nome Fantasia" },
    { value: FiltroConst.CLIENTE_PESQUISA_RAZAO_SOCIAL, label: 'Razão Social' },
    { value: FiltroConst.CLIENTE_PESQUISA_CNPJ_CPF, label: 'CNPJ/CPF' },
    { value: FiltroConst.CLIENTE_PESQUISA_ENDERECO, label: 'Endereço' },
    { value: FiltroConst.CLIENTE_PESQUISA_TELEFONE, label: 'Telefone' },
    { value: FiltroConst.CLIENTE_PESQUISA_EMAIL, label: 'Email' },
    { value: FiltroConst.CLIENTE_PESQUISA_NOME_RESPONSAVEL, label: 'Responsável' }
  ];

  checkBoxClick: Array<any> = [
    {nome:'Cód. SgsCli', situacao:true, width:80, prop:'sgscli.empresa'},
    {nome:'Cód. CadCli', situacao:false, width:80, prop:'cadcli.codcli10'},
    {nome:'Nome Fantasia', situacao:true, width:250, prop:'cadcli.nomefan10'},
    {nome:'Razão Social', situacao:true, width:280, prop:'cadcli.razsoc10'},
    {nome:'Situação', situacao:true, width:120, prop:'situacao'},
    {nome:'CNPJ/CPF', situacao:true, width:120, prop:'cadcli.cgccpf10'},
    {nome:'Cidade', situacao:true, width:120, prop:'cidade'},
    {nome:'Endereço', situacao:true, width:200, prop:'cadcli.endcli10'},
    {nome:'Bairro', situacao:true, width:160, prop:'cadcli.bairro10'},
    {nome:'Cep', situacao:true, width:100, prop:'cadcli.cepcli10'},
    {nome:'Telefone', situacao:false, width:100, prop:'cadcli.fonecli10'},
    {nome:'E-mail', situacao:false, width:100, prop:'cadcli.emailcli10'},
    {nome:'Responsável', situacao:true, width:180, prop:'nomeResponsavel'}
  ];

  constructor(private _notificationService: NotificationService,
              private _clienteService: ClienteService,
              private _cardManagerService: CardmanagerService) {
  }

  onActivate(row: any) {
      this.afterBuscar = row;
      this.modal.hide();
      this.close.emit();
  }

  open() {
    this.colunas = false;
    this.modal.show();
    this.textoFiltro!=undefined?this.loadClienteService():null;
    this._cardManagerService.addCard("modalListagemClientePesquisa");
  }

  onClose(){
    this.modal.hide();
    this._cardManagerService.removeCard("modalListagemClientePesquisa");
  }

  async loadClienteService() {
    try {
      this.botaoPesquisa = false
      this._rows = [];
      let filtroRow = [new Filtro(this.filtroSelecionado, this.textoFiltro)];
      let res = await this._clienteService.listar(filtroRow,50);
      if (AmfUtil.validarResponse(res)) {
        this._rows = res.data.body;
        this.botaoPesquisa = true;

        if (this._rows.length === 1) {
          this.onActivate(this._rows[0]);
        }
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  abrirColunas(){
    return this.colunas = !this.colunas;
  }

  mudarCheckBox(indice:number):void{
    this.checkBoxClick[indice].situacao = !this.checkBoxClick[indice].situacao;
  }

  pipeficador(texto:string,prop:string):string{
    switch(prop){
      case 'cadcli.cgccpf10':
        return CpfMascaraPipe.transform(texto);
      case 'cadcli.cepcli10':
        return CepMascaraPipe.transform(texto);
      case 'cadcli.fonecli10':
        return TelefoneMascaraPipe.transform(texto);
      default:
        return texto = texto == 'null'?'':texto;
    }
  }

  getPropValue(obj: any, prop: string): any {
    let val: any = obj;
    prop.split('.').forEach(p => (val = val[p]=='endcli10'?val[p]+val['numendcl10']:val[p]));
    return val = val == obj.cadcli.endcli10? obj.cadcli.endcli10 + ', n. ' + obj.cadcli.numendcl10:val;
  }

  updateDisplayList(row: any){
    return row.sgscli.srvcentr != 'Sim' && row.qtdeEmpresa > 1 && row.situacao != 'Inativo'
  }

}
