import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { Option } from 'src/app/model/shared/option';
import { DepartamentoHandler } from 'src/app/handler/departamento-handler';
import { StringUtil } from 'src/app/util/string-util';
import { DateField } from 'src/app/util/date-field-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-tecnico-nao-disponivel-retornos',
  templateUrl: './relatorio-tecnico-nao-disponivel-retornos.component.html',
  styleUrls: ['./relatorio-tecnico-nao-disponivel-retornos.component.scss']
})
export class RelatorioTecnicoNaoDisponivelRetornosComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbStatus = [
    { value: "T", label: "Todos" },
    { value: "A", label: "Abertos" },
    { value: "F", label: "Finalizados" }
  ];
  _cmbDepartamento: Option[] = [];
  dtDataDe: string = '';
  dtDataAte: string = '';
  cmbDepartamento: string = '';
  cmbStatus: string = '';

  private departamentoHandler = new DepartamentoHandler();

  constructor(
    private _alertService: AlertService
  ) { }

  open() {
    this.modal.show();
    this.listaDepartamento();
  }

  closed() {
    this.modal.hide();
  }

  private async listaDepartamento() {
    this._cmbDepartamento = await this.departamentoHandler.listarDepartamentos('nome', 'id');
  }

  gerarRelatorio() {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const departamento = StringUtil.atribuirStringVaziaSeNulo(this.cmbDepartamento);

    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "A data de inicio deve ser menor que a data final e você deve selecionar um status");
      return;
    }

    if (!this.cmbStatus) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Defina um status");
      return;
    }

    const urlRelatorio = gerarUrlRelatorio(
      "/relatorio/RelatorioTecnicoNaoDisponivel.php",
      ['dataDe', datas.dataDeFormatada],
      ['dataAte', datas.dataAteFormatada],
      ['status', this.cmbStatus],
      ['departamento', departamento.toString()]
    );

    window.open(urlRelatorio, "_blank");
  }
}
