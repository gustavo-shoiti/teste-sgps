import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { environment } from 'src/environments/environment';
import { RelatorioSuporteService } from '../shared/relatorio-suporte.service';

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

  _cmbProduto: HTMLOptionElement[] = [];
  _cmbModulos = new Array();

  constructor(
    private _relatorioSuporteService: RelatorioSuporteService,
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
    this._cmbProduto = await this._relatorioSuporteService.listarProdutos();
  }

  private async carregarModulos() {
    const filtro = new Array();
    filtro.push(new Filtro(FiltroConst.PRODUTO_MODULO_CODIGO_PRODUTO, this.cmbProduto));
    this._cmbModulos = await this._relatorioSuporteService.listarModulos(filtro);
  }

  cmbProdutoChange() {
    this.cmbModulo = '';
    this._relatorioSuporteService.recarregaListaDeModulos(this.cmbProduto,() => this.carregarModulos())
  }

  gerarRelatorio() {
    const datas = this._relatorioSuporteService.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const valoresTratados = this._relatorioSuporteService.atribuirStringVaziaSeNulo(this.cmbProduto, this.cmbModulo);
    
    if (datas === null) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Preencha os campos de data");
      return;
    }

    if (!this._relatorioSuporteService.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    const link: String = `/relatorio/RelatorioResumoOrdemServico.php?produto=${valoresTratados[0]}&modulo=${valoresTratados[1]}&dataDe=${datas.dataDeFormatada}&dataAte=${datas.dataAteFormatada}`;
    const relatorioS = environment.urlHost + link;
    window.open(relatorioS, "_blank");
  }
}
