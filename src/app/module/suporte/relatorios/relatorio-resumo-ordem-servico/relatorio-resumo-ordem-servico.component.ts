import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { Option } from 'src/app/model/shared/option';
import { CategoriaProdutoHandler } from 'src/app/handler/categoria-produto-handler';
import { ModuloHandler } from 'src/app/handler/modulo-handler';
import { DateField } from 'src/app/util/date-field-util';
import { StringUtil } from 'src/app/util/string-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-resumo-ordem-servico',
  templateUrl: './relatorio-resumo-ordem-servico.component.html',
  styleUrls: ['./relatorio-resumo-ordem-servico.component.scss']
})
export class RelatorioResumoOrdemServicoComponent {

  @ViewChild('modal') modal !: ModalBasicComponent;

  cmbTipoEmissao: string = '';
  cmbProduto: string = '';
  cmbModulo: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';

  _cmbProduto: Option[] = [];
  _cmbModulos: Option[] = [];

  private produtoHandler = new CategoriaProdutoHandler();
  private moduloHandler = new ModuloHandler();

  constructor(
    private _alertService: AlertService
  ) { }

  open() {
    this.modal.show();
    this.carregarProdutos();
  }

  closed() {
    this.modal.hide();
  }

  private async carregarProdutos() {
    this._cmbProduto = await this.produtoHandler.listarProdutos();
  }

  private async carregarModulos() {
    const filtro = new Array();
    filtro.push(new Filtro(FiltroConst.PRODUTO_MODULO_CODIGO_PRODUTO, this.cmbProduto));
    this._cmbModulos = await this.moduloHandler.listarModulos(filtro);
  }

  cmbProdutoChange() {
    this.cmbModulo = '';
    this._cmbModulos = [];
    this.moduloHandler.atualizaSelectModulosSeProdutoAlterado(this.cmbProduto,() => this.carregarModulos())
  }

  gerarRelatorio() {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const [cmbProduto, cmbModulo] = StringUtil.atribuirStringVaziaSeNulo(this.cmbProduto, this.cmbModulo);
    
    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    const urlRelatorio = gerarUrlRelatorio(
      "/relatorio/relatorioResumoOrdemServico.php",
      ['produto', cmbProduto],
      ['modulo', cmbModulo],
      ['dataDe', datas.dataDeFormatada],
      ['dataAte', datas.dataAteFormatada]
    );

    window.open(urlRelatorio, "_blank");
  }
}
