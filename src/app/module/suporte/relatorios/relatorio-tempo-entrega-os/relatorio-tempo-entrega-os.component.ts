import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { StringUtil } from 'src/app/util/string-util';
import { DateField } from 'src/app/util/date-field-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';
import { ListarSGPSService } from 'src/app/service/sgps/listar-sgps.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { ModuloService } from 'src/app/service/sgps/modulo.service';
import { NotificationConst } from 'src/app/const/notification-const';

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

  _cmbProduto: any[] = [];
  _cmbModulos: any[] = [];
  _cmbCategorias: any[] = [];
  
  constructor(
    private _alertService: AlertService,
    private _listarSgpsService: ListarSGPSService,
    private _notificationService: NotificationService,
    private _moduloService: ModuloService
  ) {}

  open() {
    this.modal.show();
    this.carregarProdutos();
    this.carregarCategorias();
  }

  closed() {
    this.modal.hide();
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

  private async carregarCategorias() {
    
    try {
      const categorias = await this._listarSgpsService.listar_categorias();
      this._cmbCategorias = categorias.data.body.DADOS.map((catedoria: any) => ({
        "label": catedoria.descricao, "value": catedoria.codigo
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

  cmbProdutoChange() {
    this.cmbModulo = '';
    this._cmbModulos = [];
    this.atualizaSelectModulosSeProdutoAlterado(this.cmbProduto);
  }

  changeCheck(check: any) {
    this.visualizaOSAcimaTempo = check.target.checked ? 'S' : 'N';
  }

  gerarRelatorio(extensao: string) {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const [cmbProduto, cmbModulo, cmbCategoria] = StringUtil.atribuirStringVaziaSeNulo(this.cmbProduto, this.cmbModulo, this.cmbCategoria);

    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    this.radioSelecionado = this.radioSelecionado === 'Abertas' ? 'A' : (this.radioSelecionado === 'Fechadas' ? 'F' : '');
    
    const urlRelatorio = gerarUrlRelatorio(
     "relatorio/RelatorioTempoEntregaOrdemServico.php",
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

  limparCampos() {
    this.dtDataDe = '';
    this.dtDataAte = '';
    this.cmbProduto = '';
    this.cmbModulo = '';
    this.cmbStatus = 'Todas';
    this.radioSelecionado = 'Abertas';
    this.visualizaOSAcimaTempo = '';
    this.cmbCategoria = '';
    this._cmbProduto = [];
    this._cmbModulos = [];
    this._cmbCategorias = [];
    this.visualizaOSAcimaTempo = '';
  }
}
