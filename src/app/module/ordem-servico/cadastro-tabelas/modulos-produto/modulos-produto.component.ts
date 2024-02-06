import { Component } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Modatp } from 'src/app/model/sgps/modatp';
import { ListarSGPSService } from 'src/app/service/sgps/listar-sgps.service';
import { ModatpService } from 'src/app/service/sgps/modatp.service';
import { ModuloService } from 'src/app/service/sgps/modulo.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { AmfUtil } from 'src/app/util/amf-util';

@Component({
  selector: 'app-modulos-produto',
  templateUrl: './modulos-produto.component.html',
  styleUrls: ['./modulos-produto.component.scss']
})
export class ModulosProdutoComponent {

  visible: boolean = false;
  _cmbFiltro: any[] = [{"value": FiltroConst.PRODUTO_MODULO_NOME_PRODUTO, "label": "Nome do produto"}, {"value": FiltroConst.PRODUTO_MODULO_NOME_MODULO, "label": "Nome do Modulo"}];
  cmbFiltro: string = '';
  txtFiltro: string = '';
  mostraCadastro: boolean = false;

  txtCodigo: string = '0'; 
  _cmbProduto: any[] = [];
  cmbProduto: string = '';
  txtProduto: string = '';
  txtDescricaoModulo: string = '';
  _gdDados: any[] = [];
  rc_recno = 0;

  constructor(
    private _listarSgpsService: ListarSGPSService,
    private _moduloService: ModuloService,
    private _notificationService: NotificationService,
    private _modatpService: ModatpService,
    private _alertService: AlertService
  ) {}

  open() {
    this.visible = true;
    this.listaProduto();
    this.lista();
  }

  onClose() {
    this.visible = false;
  }

  async lista() {
    
    let filtros = new Array();
    
    if (this.txtFiltro) {
      filtros.push(new Filtro(this.cmbFiltro, this.txtFiltro));
    }
    try {
      let res = await this._moduloService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this._gdDados = res.data.body;
      }

    } catch (error: any) {
      console.error(error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message);
    }
  }

  async listaProduto() {
    try {
      let res = await this._listarSgpsService.listar_produtos();

      if (AmfUtil.validarResponse(res)) {
        this._cmbProduto = res.data.body.DADOS;
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message);
    }
  }

  atualizaSelectCadastroProduto() {
    const itemEncontrado = this._cmbProduto.find(item => item.codigo == this.txtProduto);

    if (itemEncontrado) {
      this.cmbProduto = itemEncontrado;
    }
  }

  mostrarCadastro() {
    this.mostraCadastro = this.mostraCadastro ? false : true;
    this.limpar();
  }

  async cadastro() {
    let modatp = new Modatp();
    if(!this.txtCodigo) {
      this._notificationService.warning(AlertConst.TITLE_ATENCAO, "Preencha os campos");
      return
    }

    modatp.codigo = Number(this.txtCodigo);
    modatp.descricao = this.txtDescricaoModulo;
    modatp.codpro = Number(this.txtProduto);
    modatp.sr_recno = Number(this.rc_recno);
    
    try {
      console.log(modatp);
      await this._modatpService.salvar(modatp);
      this.mostraCadastro = false;
      this.limpar();

    } catch (error: any) {
      console.error(error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message);

    } 
  }
  
  alterar(produto: Modatp) {
    this.mostraCadastro = true;
    this.txtCodigo = produto.codigo.toString();
    this.txtDescricaoModulo = produto.descricao;
    this.txtProduto = produto.codpro.toString();
    this.rc_recno = produto.sr_recno;
  }

  excluir(produto: Modatp) {
    this._alertService.questionYesNo(AlertConst.TITLE_ATENCAO, 
      `Deseja realmente excluir o Modulo ${produto.moduloProduto}`, () => this.excluirConfirmado(produto),  // Utilize uma função anônima para evitar a execução imediata
      () => {});
  }

  async excluirConfirmado(produto: Modatp) {
    try {
      await this._modatpService.excluir(produto);
      this.lista();
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(AlertConst.TITLE_DEFAULT, error.message);
    } 
  }

  limpar() {
    this.txtCodigo = '0';
    this.txtDescricaoModulo = '';
    this.lista();  
  }

}
