import { Component, ViewChild } from '@angular/core';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { FiltroConst } from 'src/app/const/filtro-const';
import { AlertService } from 'src/app/service/shared/alert.service';
import { AlertConst } from 'src/app/const/alert-const';
import { environment } from 'src/environments/environment';
import { RelatorioSuporteService } from '../shared/relatorio-suporte.service';
import { Filtro } from 'src/app/model/filtro/filtro';

@Component({
  selector: 'app-relatorio-indicadores-atendimento',
  templateUrl: './relatorio-indicadores-atendimento.component.html',
  styleUrls: ['./relatorio-indicadores-atendimento.component.scss']
})
export class RelatorioIndicadoresAtendimentoComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbTipoEmissao = [
    { value: "1", label: "Completo sem Tipo de Atendimento" },
    { value: "2", label: "Completo com Tipo de Atendimento" },
    { value: "3", label: "Relatorio sem resumo" },
    { value: "4", label: "Resumo sem Tipo de Atendimento" },
    { value: "5", label: "Resumo com Tipo de Atendimento" }
  ];

  _cmbProduto: HTMLOptionElement[] = [];
  _cmbModulos: HTMLOptionElement[] = [];

  cmbTipoEmissao: string = '';
  cmbProduto: string = '';
  cmbModulo: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';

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

    if (datas === null || !this.cmbTipoEmissao) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Preencha os campos de data e Emissão");
      return;
    }

    if (!this._relatorioSuporteService.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    const link: String = `/relatorio/RelatorioIndicadoresAtendimento.php?produto=${valoresTratados[0]}&modulo=${valoresTratados[1]}dataDe=${datas.dataDeFormatada}&dataAte=${datas.dataAteFormatada}&tipoEmissao=${this.cmbTipoEmissao}`;
    const relatorioS = environment.urlHost + link;
    window.open(relatorioS, "_blank");
  }
}