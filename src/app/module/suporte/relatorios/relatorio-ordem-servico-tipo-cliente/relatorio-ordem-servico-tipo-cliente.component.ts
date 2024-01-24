import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { environment } from 'src/environments/environment';
import { RelatorioSuporteService, WithCheck } from '../shared/relatorio-suporte.service';
import { Option } from 'src/app/model/shared/option';

@Component({
  selector: 'app-relatorio-ordem-servico-tipo-cliente',
  templateUrl: './relatorio-ordem-servico-tipo-cliente.component.html',
  styleUrls: ['./relatorio-ordem-servico-tipo-cliente.component.scss']
})
export class RelatorioOrdemServicoTipoClienteComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbProdutos: HTMLOptionElement[] = [];
  _cmbModulos: HTMLOptionElement[] = [];
  _cmbCategorias: HTMLOptionElement[] = [];
  _cmbSituacao = [
    { value: "aberta", label: "aberta" }, 
    { value: "fechada", label: "Fechada" }, 
    { value: "programacao", label: "Programação" }
  ];

  cmbSituacao: string = '';
  _cmbTipoCliente: WithCheck<Option>[] = [];
  cmbTipoCliente: string = '';
  cmbCategoria: string = '';
  cmbModulo: string = '';
  cmbProduto: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';
  selectedOption: string | null = '';

  constructor(
    private _relatorioSuporteService: RelatorioSuporteService,
    private _alertService: AlertService,
    ) {

    }
  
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
    this._cmbProdutos = await this._relatorioSuporteService.listarProdutos();
  }

  private async carregarModulos() {
    const filtro = new Array();
    filtro.push(new Filtro(FiltroConst.PRODUTO_MODULO_CODIGO_PRODUTO, this.cmbProduto));

    this._cmbModulos = await this._relatorioSuporteService.listarModulos(filtro); 
  }

  private async carregarCategoria() {
    this._cmbCategorias = await this._relatorioSuporteService.listarCategorias();
  }

  private async listaTipoCliente() {

    const tipoClientes = await this._relatorioSuporteService.listarTipoCliente();
    
    this._cmbTipoCliente = tipoClientes.map(item => {
      const option = new Option(item.label, item.value) as WithCheck<Option> 
      option.check = false;
      return option;
    });
  }

  
  checkUsuarios(id: any) {
    this._relatorioSuporteService.alternarStatusCheckUsuario(id, this._cmbTipoCliente);
    //Garente a atualização do ngModel do select para null. 
    setTimeout(() => {
      this.selectedOption = null;
    });
  }

  cmbProdutoChange() {
    this.cmbModulo = '';
    this._relatorioSuporteService.recarregaListaDeModulos(this.cmbProduto, () => this.carregarModulos());
  }

  gerarRelatorio() {
    const datas = this._relatorioSuporteService.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const valoresTratados = this._relatorioSuporteService.atribuirStringVaziaSeNulo(this.cmbProduto, this.cmbModulo, this.cmbCategoria, this.cmbSituacao);
    
    if (datas === null) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Preencha os campos de data");
      return;
    }

    if (!this._relatorioSuporteService.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }
    
    const clientesSelecionados = this._relatorioSuporteService.obterDadosSelecionadosFormatados(this._cmbTipoCliente);
    
    const link: String = `/relatorio/RelatorioOrdemServicoTipoCliente.php?produto=${valoresTratados[0]}&modulo=${valoresTratados[1]}&categoria=${valoresTratados[2]}&situacao=${valoresTratados[3]}&tipoCliente=${clientesSelecionados}&dataDe=${this.dtDataDe}&dataAte=${this.dtDataAte}&cadcli=&sgscli=`;
    const relatorioS = environment.urlHost + link;
    window.open(relatorioS, "_blank");
  }
}
