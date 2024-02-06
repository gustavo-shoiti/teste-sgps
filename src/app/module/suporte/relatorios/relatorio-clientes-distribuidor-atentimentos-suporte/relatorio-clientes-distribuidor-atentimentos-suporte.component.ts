import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { CategoriaProdutoHandler } from 'src/app/handler/categoria-produto-handler';
import { TipoClienteHandler } from 'src/app/handler/tipo-cliente-handler';
import { Option } from 'src/app/model/shared/option';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { DateField } from 'src/app/util/date-field-util';
import { StringUtil } from 'src/app/util/string-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-clientes-distribuidor-atentimentos-suporte',
  templateUrl: './relatorio-clientes-distribuidor-atentimentos-suporte.component.html',
  styleUrls: ['./relatorio-clientes-distribuidor-atentimentos-suporte.component.scss']
})
export class RelatorioClientesDistribuidorAtentimentosSuporteComponent {
  
  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbProduto: Option[] = [];
  _cmbTipoCliente: Option[] = [];
  cmbSituacao: string = '';
  cmbProduto: string = '';
  _cmbSituacao: any[] = [{ value: "aberta", label: "Aberta" }, { value: "fechada", label: "Fechada" }, { value: "programacao", label: "Programação" }]
  cmbTipoCliente: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';
  ckEmitirResumoAnalitico = false;

  private produtoHandler = new CategoriaProdutoHandler();
  private tipoClienteHandler = new TipoClienteHandler();

  constructor(private _alertService: AlertService) {}

  open() {
    this.modal.show();
    this.carregarProduto();
    this.carregarTipoCliente();
  }

  closed() {
    this.modal.hide();
  }

  private async carregarProduto() {
    this._cmbProduto = await this.produtoHandler.listarProdutos();
  }

  private async carregarTipoCliente() {
    this._cmbTipoCliente = await this.tipoClienteHandler.listarTipoCliente();
  }

  gerarRelatorio() {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const [cmbProduto, cmbSituacao, cmbTipoCliente] = StringUtil.atribuirStringVaziaSeNulo(this.cmbProduto, this.cmbSituacao, this.cmbTipoCliente);

    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    const checkbox = StringUtil.setCheckBox(this.ckEmitirResumoAnalitico);

    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioOSClienteDistribuidor.php",
      ["produto", cmbProduto],
      ["situacao", cmbSituacao],
      ["tipoCliente", cmbTipoCliente],
      ["dataDe", datas.dataDeFormatada],
      ["dataAte", datas.dataAteFormatada],
      ["emitirResumoAnalitico", checkbox]
    );

    console.log(urlRelatorio);
    window.open(urlRelatorio, "_blank");

  }
}
