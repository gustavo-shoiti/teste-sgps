import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { environment } from 'src/environments/environment';
import { RelatorioSuporteService } from '../shared/relatorio-suporte.service';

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
  _cmbDepartamento: HTMLOptionElement[] = [];
  dtDataDe: string = '';
  dtDataAte: string = '';
  cmbDepartamento: string = '';
  cmbStatus: string = '';

  constructor(
    private _relatorioSuporteService: RelatorioSuporteService,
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
    this._cmbDepartamento = await this._relatorioSuporteService.listarDepartamentos('nome', 'id');
  }

  gerarRelatorio() {
    const datas = this._relatorioSuporteService.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const departamento = this._relatorioSuporteService.atribuirStringVaziaSeNulo(this.cmbDepartamento);

    if (datas === null || !this.cmbStatus) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "A data de inicio deve ser menor que a data final e você deve selecionar um status");
      return;
    }

    if (!this._relatorioSuporteService.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    const link: String = `/relatorio/RelatorioTecnicoNaoDisponivel.php?dataDe=${datas.dataDe}&dtAte=${datas.dataAte}&status=${this.cmbStatus}&departamento=${departamento}`;
    const relatorioS = environment.urlHost + link;
    window.open(relatorioS, "_blank");
  }
}
