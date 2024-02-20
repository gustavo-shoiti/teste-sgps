import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { DateField } from 'src/app/util/date-field-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-participacao-resultados-equipe',
  templateUrl: './relatorio-participacao-resultados-equipe.component.html',
  styleUrls: ['./relatorio-participacao-resultados-equipe.component.scss']
})
export class RelatorioParticipacaoResultadosEquipeComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;
  
  _cmbAno: number[] = [];
  _cmbPeriodo = [{ label: "1", value: "1" }, { label: "2", value: "2" }];
  cmbPeriodo = '';
  cmbAno: null | number = null;

  constructor(private _alertService: AlertService) {}

  open() {
    this.modal.show();
    const anoFinal = new Date().getFullYear();
    const anoInicial = anoFinal - 3;
    this._cmbAno = DateField.criarListaAnos(anoInicial, anoFinal);
  }

  closed() {
    this.modal.hide();
  }

  gerarRelatorio() {
    if (!this.cmbAno || !this.cmbPeriodo) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Defina um ano e semestre");
      return;      
    }

    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioPPRSuporte.php",
      ["ano", this.cmbAno.toString()],
      ["semestre", this.cmbPeriodo]
    );

    window.open(urlRelatorio, "_blank");
  }
}
