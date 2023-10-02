import { Component, OnInit, ViewChild, ViewChildren } from '@angular/core';
import { DatatableComponent } from '@swimlane/ngx-datatable';
import { NotificationConst } from 'src/app/const/notification-const';
import { ListarSGPSService } from 'src/app/service/sgps/listar-sgps.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AmfUtil } from 'src/app/util/amf-util';
import { DateField } from 'src/app/util/date-field-util';
import { TableUtil } from 'src/app/util/table-util';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-relatorio-indicadores-erro-produto-modulo',
  templateUrl: './relatorio-indicadores-erro-produto-modulo.component.html',
  styleUrls: ['./relatorio-indicadores-erro-produto-modulo.component.scss']
})
export class RelatorioIndicadoresErroProdutoModuloComponent{
  @ViewChild('modal') modal!: ModalBasicComponent
  @ViewChild('ngxDatatable') ngxDatatable!: DatatableComponent;

  filtroProduto = new Array();
  produtoObjeto = new Array();
  _anos = new Array();

  produtoSelecionada: string = "";
  dataInicioSelecionado: string = "";
  dataFimSelecionado: string = "";

  marcarTodosProdutos: boolean = false;

  _tableConfig = TableUtil.getConfig();

  constructor(private _notificationService: NotificationService,
              private _listarSGPSService: ListarSGPSService) { }

  async open() {
    await this.listarProdutos();
    this.modal.show();
  }

  closed(){
    this.modal.hide();
    this.limpar();
  }

  limpar(){
    this.produtoSelecionada = "";
    this.dataInicioSelecionado = "";
    this.dataFimSelecionado = "";
    this.marcarTodosProdutos = true;
    this.marcarCheckTodosProdutos();
  }

  onGetMessages(): any {
    return TableUtil.getMessagesDefault();
  }

  marcarCheckTodosProdutos() {
    if (this.marcarTodosProdutos) {
      this.marcarTodosProdutos = false;
      this.produtoObjeto.forEach(linha => {
        linha['check'] = false;
      });

    } else {
      this.marcarTodosProdutos = true;
      this.produtoObjeto.forEach(linha => {
        linha['check'] = true;
      });
    }
  }

  chkMarcar_changeProdutos(row: any) {
    this.produtoObjeto.forEach(linha => {
      if (linha.codigo == row.codigo) {
        if (linha['check']) {
          linha['check'] = false;
          this.marcarTodosProdutos = false;
        } else {
          linha['check'] = true;
          if(this.produtoObjeto.filter(e => !e['check']).length > 0){
            this.marcarTodosProdutos = false;
          }else{
            this.marcarTodosProdutos = true;
          }
        }
      }
    });
  }

  marcarDesmarcarProduto(){
    this.produtoObjeto.forEach(linha => {
      if (linha.codigo == Number(this.produtoSelecionada)) {
        if (linha['check']) {
          linha['check'] = false;
          this.marcarTodosProdutos = false;
        } else {
          linha['check'] = true;
          if(this.produtoObjeto.filter(e => !e['check']).length > 0){
            this.marcarTodosProdutos = false;
          }else{
            this.marcarTodosProdutos = true;
          }
        }
      }
    }); 
  }

  async listarProdutos(){
    try {
      let res = await this._listarSGPSService.listar_produtos()
      if(AmfUtil.validarResponse(res)){
        setTimeout(() => {
          this.produtoObjeto = [... res.data.body["DADOS"]]
          this.marcarCheckTodosProdutos();
        }, 1);
        this.filtroProduto = this.produtoObjeto.map(
          (produto) => new Option(`${produto.descricao}`, produto.codigo)
          );
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  gerarRelatorio() {  
    let dataDe = "";
    let dataAte = "";

    if (this.dataInicioSelecionado != "" && this.dataFimSelecionado != "") {
      dataDe = DateField.dateFormat('dd/MM/yyyy',this.dataInicioSelecionado);
      dataAte = DateField.dateFormat('dd/MM/yyyy',this.dataFimSelecionado);

      if(dataDe > dataAte){
        this._notificationService.warning(NotificationConst.TITLE_ATENCAO,"A data final dever posterior a data inicial");
        return;
      }
    }

    if(this.produtoObjeto.filter(e => e['check']).length == 0){
      this._notificationService.warning(NotificationConst.TITLE_ATENCAO, "Pelo menos um produto deve ser selecionado!");
      return;
    }

    let produtoTmp = new Array();
    this.produtoObjeto.forEach(produto => {
      if(produto['check']){
        produtoTmp.push(produto.codigo)
      }
    });

    let link: String = `/relatorio/RelatorioIndicadoresErroProdutoModulo.php?produto=${produtoTmp.toString()}&dataDe=${dataDe.toString()}&dataAte=${dataAte.toString()}`;
    let relatorioS = environment.urlHost + link;
    window.open(relatorioS, "_blank", "width=800,height=500");
  }

}
