import { Component, ViewChild } from '@angular/core';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { FiltroConst } from 'src/app/const/filtro-const';
import { AlertService } from 'src/app/service/shared/alert.service';
import { AlertConst } from 'src/app/const/alert-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Option } from 'src/app/model/shared/option';
import { CategoriaProdutoHandler } from 'src/app/handler/categoria-produto-handler';

import { DateField } from 'src/app/util/date-field-util';
import { StringUtil } from 'src/app/util/string-util';
import { ModuloHandler } from 'src/app/handler/modulo-handler';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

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

  _cmbProduto: Option[] = [];
  _cmbModulos: Option[] = [];

  cmbTipoEmissao: string = '';
  cmbProduto: string = '';
  cmbModulo: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';

  produtoHandler = new CategoriaProdutoHandler();
  moduloHandler = new ModuloHandler();

  constructor( private _alertService: AlertService ) {}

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

  public cmbProdutoChange() {
    this.cmbModulo = '';
    this._cmbModulos = [];
    this.moduloHandler.atualizaSelectModulosSeProdutoAlterado(this.cmbProduto, () => this.carregarModulos());
  }

  gerarRelatorio() {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const [cmbProduto, cmbModulo] = StringUtil.atribuirStringVaziaSeNulo(this.cmbProduto, this.cmbModulo);

    if (datas === null || !this.cmbTipoEmissao) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Preencha os campos de data e Emissão");
      return;
    }

    if (!DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    const urlRelatorio = gerarUrlRelatorio(
      '/relatorio/RelatorioIndicadoresAtendimento.php',
      ['produto', cmbProduto],
      ['modulo', cmbModulo],
      ['dataDe', datas.dataDeFormatada],
      ['dataAte', datas.dataAteFormatada],
      ['tipoEmissao', this.cmbTipoEmissao]
    );

    window.open(urlRelatorio, "_blank");
  }

}