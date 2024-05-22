import { Component, ViewChild } from '@angular/core';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { FiltroConst } from 'src/app/const/filtro-const';
import { AlertService } from 'src/app/service/shared/alert.service';
import { AlertConst } from 'src/app/const/alert-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { DateField } from 'src/app/util/date-field-util';
import { StringUtil } from 'src/app/util/string-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';
import { ListarSGPSService } from 'src/app/service/sgps/listar-sgps.service';
import { NotificationConst } from 'src/app/const/notification-const';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { ModuloService } from 'src/app/service/sgps/modulo.service';

@Component({
  selector: 'app-relatorio-indicadores-atendimento',
  templateUrl: './relatorio-indicadores-atendimento.component.html',
  styleUrls: ['./relatorio-indicadores-atendimento.component.scss']
})
export class RelatorioIndicadoresAtendimentoComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbTipoEmissao = [
    { value: "1", label: "Com tipo de atendimento" },
    { value: "2", label: "Sem tipo de atendimento" }
  ];

  _cmbProduto: any[] = [];
  _cmbModulos: any[] = [];

  cmbTipoEmissao: string = '';
  cmbProduto: string = '';
  cmbModulo: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';

  constructor(
    private _alertService: AlertService,
    private _listarSgpsService: ListarSGPSService,
    private _notificationService: NotificationService,
    private _moduloService: ModuloService
  ) {}

  open() {
    this.modal.show();
    this.carregarProdutos();
  }

  closed() {
    this.modal.hide();
    this.limparCampos();
  }

  private async carregarProdutos() {
    try {
      const produtos = await this._listarSgpsService.listar_produtos();
      this._cmbProduto = produtos.data.body.DADOS.map((produto: any) => ({
        "label": produto.descricao, "value": produto.codigo
      }));

    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async carregarModulos() {
    const filtro = new Array();
    filtro.push(new Filtro(FiltroConst.PRODUTO_MODULO_CODIGO_PRODUTO, this.cmbProduto));

    try {
      const modulos = await this._moduloService.listar(filtro);
    this._cmbModulos = modulos.data.body.map((modulo: any) => ({
      "label": modulo.descricao, "value": modulo.codigo
    }));
    
    } catch (error: any) {
      console.error(error)
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  public atualizaSelectModulosSeProdutoAlterado(produto: string): void {
    if (produto) {
      this.carregarModulos();
    }
  }

  public cmbProdutoChange() {
    this.cmbModulo = '';
    this._cmbModulos = [];
    this.atualizaSelectModulosSeProdutoAlterado(this.cmbProduto);
  }

  gerarRelatorio() {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const [cmbProduto, cmbModulo] = StringUtil.atribuirStringVaziaSeNulo(this.cmbProduto, this.cmbModulo);

    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    if (!this.cmbTipoEmissao) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Preencha o campo de Emissão");
      return;
    }

    const urlRelatorio = gerarUrlRelatorio(
      'relatorio/RelatorioIndicadoresAtendimento.php',
      ['produto', cmbProduto],
      ['modulo', cmbModulo],
      ['dataDe', datas.dataDeFormatada],
      ['dataAte', datas.dataAteFormatada],
      ['tipoEmissao', this.cmbTipoEmissao]
    );
    window.open(urlRelatorio, "_blank");
  }

  limparCampos() {
    this._cmbProduto = [];
    this._cmbModulos = [];
    this.cmbTipoEmissao = '';
    this.cmbProduto = '';
    this.cmbModulo = '';
    this.dtDataDe = '';
    this.dtDataAte = '';
  }
}