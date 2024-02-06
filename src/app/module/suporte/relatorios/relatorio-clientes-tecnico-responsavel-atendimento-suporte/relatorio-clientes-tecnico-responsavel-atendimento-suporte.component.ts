import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { CategoriaProdutoHandler } from 'src/app/handler/categoria-produto-handler';
import { TecnicoHandler } from 'src/app/handler/tecnico-handler';
import { Option } from 'src/app/model/shared/option';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { DateField } from 'src/app/util/date-field-util';
import { StringUtil } from 'src/app/util/string-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-clientes-tecnico-responsavel-atendimento-suporte',
  templateUrl: './relatorio-clientes-tecnico-responsavel-atendimento-suporte.component.html',
  styleUrls: ['./relatorio-clientes-tecnico-responsavel-atendimento-suporte.component.scss']
})
export class RelatorioClientesTecnicoResponsavelAtendimentoSuporteComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbProduto: Option[] = [];
  cmbSituacao: string = '';
  cmbProduto: string = '';
  _cmbSituacao: any[] = [{ value: "aberta", label: "Aberta" }, { value: "fechada", label: "Fechada" }, { value: "programacao", label: "Programação" }];
  dtDataDe: string = '';
  dtDataAte: string = '';
  _cmbTecnicoResponsavel: Option[] = [];
  cmbTecnicoResponsavel: string = '';

  private produtoHandler = new CategoriaProdutoHandler();
  private tecnicoHandler = new TecnicoHandler();

  constructor(private _alertService: AlertService) {}

  open() {
    this.modal.show();
    this.carregarProduto();
    this.carregarTecnico();
  }

  closed() {
    this.modal.hide();
  }

  private async carregarProduto() {
    this._cmbProduto = await this.produtoHandler.listarProdutos();
  }

  private async carregarTecnico() {
    this._cmbTecnicoResponsavel = await this.tecnicoHandler.listarTecnicosCliente([]);
  }

  gerarRelatorio() {
    let datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const [cmbProduto, cmbSituacao, cmbTecnico] = StringUtil.atribuirStringVaziaSeNulo(this.cmbProduto, this.cmbSituacao, this.cmbTecnicoResponsavel);

    if (!datas) {
      // Se datas for nulo, definir os valores padrão
      datas = {
        dataDe: new Date(),
        dataAte: new Date(),
        dataDeFormatada:  "01/01/1901",
        dataAteFormatada: "31/12/2099"
      };
    } else if (!DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioOSClienteDistribuidor.php",
      ["produto", cmbProduto],
      ["situacao", cmbSituacao],
      ["dataDe", datas.dataDeFormatada],
      ["dataAte", datas.dataAteFormatada],
    );

    window.open(urlRelatorio, "_blank");

  }

}
