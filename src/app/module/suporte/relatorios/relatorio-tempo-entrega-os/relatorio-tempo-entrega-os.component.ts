import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { Option } from 'src/app/model/shared/option';
import { CategoriaProdutoHandler } from 'src/app/handler/categoria-produto-handler';
import { ModuloHandler } from 'src/app/handler/modulo-handler';
import { StringUtil } from 'src/app/util/string-util';
import { DateField } from 'src/app/util/date-field-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-tempo-entrega-os',
  templateUrl: './relatorio-tempo-entrega-os.component.html',
  styleUrls: ['./relatorio-tempo-entrega-os.component.scss']
})
export class RelatorioTempoEntregaOsComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;

  dtDataDe: string = '';
  dtDataAte: string = '';
  cmbProduto: string = '';
  cmbModulo: string = '';
  cmbStatus: string = 'Todas';
  radioSelecionado: string = 'Abertas';
  visualizaOSAcimaTempo: string = '';
  cmbCategoria: string = '';

  _cmbProduto: Option[] = [];
  _cmbModulos: Option[] = [];
  _cmbCategorias: Option[] = [];

  private categoriaProdutoHandler = new CategoriaProdutoHandler();
  private moduloHandler = new ModuloHandler();
  
  constructor(private _alertService: AlertService) {}

  open() {
    this.modal.show();
    this.carregarProdutos();
    this.carregarCategorias();
  }

  closed() {
    this.modal.hide();
    console.log(this.visualizaOSAcimaTempo);
  }

  private async carregarProdutos() {
    this._cmbProduto = await this.categoriaProdutoHandler.listarProdutos();
  }

  private async carregarModulos() {
    const filtro = new Array();
    filtro.push(new Filtro(FiltroConst.PRODUTO_MODULO_CODIGO_PRODUTO, this.cmbProduto));
    this._cmbModulos = await this.moduloHandler.listarModulos(filtro);
  }

  private async carregarCategorias() {
    this._cmbCategorias = await this.categoriaProdutoHandler.listarCategorias();
  }

  cmbProdutoChange() {
    this.cmbModulo = '';
    this._cmbModulos = [];
    this.moduloHandler.atualizaSelectModulosSeProdutoAlterado(this.cmbProduto, () => this.carregarModulos());
  }

  gerarRelatorio(extensao: string) {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const [cmbProduto, cmbModulo, cmbCategoria] = StringUtil.atribuirStringVaziaSeNulo(this.cmbProduto, this.cmbModulo, this.cmbCategoria);

    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    this.radioSelecionado = this.radioSelecionado === 'Abertas' ? 'A' : (this.radioSelecionado === 'Fechadas' ? 'F' : '');
    this.visualizaOSAcimaTempo = this.visualizaOSAcimaTempo ? 'S' : 'N';

    const urlRelatorio = gerarUrlRelatorio(
     "/relatorio/RelatorioTempoEntregaOrdemServico.php",
     ['produto', cmbProduto],
     ['modulo', cmbModulo],
     ['categoria', cmbCategoria],
     ['dataDe', datas.dataDeFormatada],
     ['dataAte', datas.dataAteFormatada],
     ['visualizarOSAcimaTempo', this.visualizaOSAcimaTempo],
     ['status', this.cmbStatus],
     ['radioButtonFiltro', this.radioSelecionado],
     ['extensao', extensao]
    );
  
    window.open(urlRelatorio, "_blank");
  }
}
