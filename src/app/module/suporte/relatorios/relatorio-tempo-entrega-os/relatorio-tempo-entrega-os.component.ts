import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { environment } from 'src/environments/environment';
import { RelatorioSuporteService } from '../shared/relatorio-suporte.service';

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

  _cmbProduto: HTMLOptionElement[] = [];
  _cmbModulos: HTMLOptionElement[] = [];
  _cmbCategorias: HTMLOptionElement[] = [];

  constructor(
    private _relatorioSuporteService: RelatorioSuporteService,
    private _alertService: AlertService
  ) { }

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
    this._cmbProduto = await this._relatorioSuporteService.listarProdutos();
  }

  private async carregarModulos() {
    const filtro = new Array();
    filtro.push(new Filtro(FiltroConst.PRODUTO_MODULO_CODIGO_PRODUTO, this.cmbProduto));
    this._cmbModulos = await this._relatorioSuporteService.listarModulos(filtro);
  }

  private async carregarCategorias() {
    this._cmbCategorias = await this._relatorioSuporteService.listarCategorias();
  }

  cmbProdutoChange() {
    this.cmbModulo = '';
    this._relatorioSuporteService.recarregaListaDeModulos(this.cmbProduto, () => this.carregarModulos());
  }

  gerarRelatorio(extensao: string) {
    const datas = this._relatorioSuporteService.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const valoresTratados = this._relatorioSuporteService.atribuirStringVaziaSeNulo(this.cmbProduto, this.cmbModulo, this.cmbCategoria);

    if (datas === null) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Preencha os campos de data");
      return;
    }

    if (!this._relatorioSuporteService.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    this.radioSelecionado = this.radioSelecionado === 'Abertas' ? 'A' : (this.radioSelecionado === 'Fechadas' ? 'F' : '');
    this.visualizaOSAcimaTempo = this.visualizaOSAcimaTempo ? 'S' : 'N';

    const link: String = `/relatorio/RelatorioTempoEntregaOrdemServico.php?produto=${valoresTratados[0]}&modulo=${valoresTratados[1]}&categoria=${valoresTratados[3]}&dataDe=${datas.dataDeFormatada}&dataAte=${datas.dataAteFormatada}&visualizarOSAcimaTempo=${this.visualizaOSAcimaTempo}&status=${this.cmbStatus}&radioButtonFiltro${this.radioSelecionado}&extensao=${extensao}`;
    const relatorioS = environment.urlHost + link;
    window.open(relatorioS, "_blank");
  }
}
