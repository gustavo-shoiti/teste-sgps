import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { Option } from 'src/app/model/shared/option';
import { CategoriaProdutoHandler } from 'src/app/handler/categoria-produto-handler';
import { ModuloHandler } from 'src/app/handler/modulo-handler';
import { TipoClienteHandler } from 'src/app/handler/tipo-cliente-handler';
import { OptionWithCheck } from 'src/app/model/shared/OptionWithCheck';
import { converterOptionsParaOptionsWithCheck } from 'src/app/util/optionConverter-utils';
import { DateField } from 'src/app/util/date-field-util';
import { StringUtil } from 'src/app/util/string-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-ordem-servico-tipo-cliente',
  templateUrl: './relatorio-ordem-servico-tipo-cliente.component.html',
  styleUrls: ['./relatorio-ordem-servico-tipo-cliente.component.scss']
})
export class RelatorioOrdemServicoTipoClienteComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbProdutos: Option[] = [];
  _cmbModulos: Option[] = [];
  _cmbCategorias: Option[] = [];
  _cmbSituacao = [
    { value: "aberta", label: "aberta" },
    { value: "fechada", label: "Fechada" },
    { value: "programacao", label: "Programação" }
  ];

  cmbSituacao: string = '';
  _cmbTipoCliente: OptionWithCheck[] = [];
  cmbTipoCliente: string = '';
  cmbCategoria: string = '';
  cmbModulo: string = '';
  cmbProduto: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';
  selectedOption: string | null = '';

  constructor(
    private _alertService: AlertService,
  ) { }

  private categoriaProdutoHandler = new CategoriaProdutoHandler();
  private moduloHandler = new ModuloHandler();
  private tipoClienteHandler = new TipoClienteHandler();

  open() {
    this.modal.show();
    this.carregarProdutos();
    this.carregarCategoria();
    this.listaTipoCliente();
  }

  closed() {
    this.modal.hide();
  }

  private async carregarProdutos() {
    this._cmbProdutos = await this.categoriaProdutoHandler.listarProdutos();
  }

  private async carregarModulos() {
    const filtro = new Array();
    filtro.push(new Filtro(FiltroConst.PRODUTO_MODULO_CODIGO_PRODUTO, this.cmbProduto));

    this._cmbModulos = await this.moduloHandler.listarModulos(filtro);
  }

  private async carregarCategoria() {
    this._cmbCategorias = await this.categoriaProdutoHandler.listarCategorias();
  }

  private async listaTipoCliente() {
    const tipoClientes = await this.tipoClienteHandler.listarTipoCliente();
    this._cmbTipoCliente = converterOptionsParaOptionsWithCheck(tipoClientes, false);
  }

  checkUsuarios(id: any) {
    this._cmbTipoCliente.forEach(obj => obj.alternarStatusCheckPorId(id));
    //Garente a atualização do ngModel do select para null. 
    setTimeout(() => {
      this.selectedOption = null;
    });
  }

  cmbProdutoChange() {
    this.cmbModulo = '';
    this._cmbModulos = [];
    this.moduloHandler.atualizaSelectModulosSeProdutoAlterado(this.cmbProduto, () => this.carregarModulos());
  }

  gerarRelatorio() {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const [cmbProduto, cmbModulo, cmbCategoria, cmbSituacao] = StringUtil.atribuirStringVaziaSeNulo(this.cmbProduto, this.cmbModulo, this.cmbCategoria, this.cmbSituacao);

    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    const clientesSelecionados = this._cmbTipoCliente.filter(obj => obj.obterSelecionado() !== undefined); //coleta os objetos selecionados
    const clientesSelecionadosFormatado = clientesSelecionados.map(obj => obj.value).toString(); //coleta a propriedade values desses objetos

    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioOrdemServicoTipoCliente.php",
      ['produto', cmbProduto],
      ['modulo', cmbModulo],
      ['categoria', cmbCategoria],
      ['situacao', cmbSituacao],
      ['tipoCliente', clientesSelecionadosFormatado],
      ['dataDe', datas.dataDeFormatada],
      ['dataAte', datas.dataAteFormatada],
      ['cadcli', ''],
      ['sgpscli', '']
    );
    
    window.open(urlRelatorio, "_blank");
  }
}
