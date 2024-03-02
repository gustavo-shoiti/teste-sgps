import { TecnicoHandler } from './../../../../handler/tecnico-handler';
import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { DateField } from 'src/app/util/date-field-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';
import { Option } from 'src/app/model/shared/option';

@Component({
  selector: 'app-relatorio-comparativo-osvrx-desenvolvimento',
  templateUrl: './relatorio-comparativo-osvrx-desenvolvimento.component.html',
  styleUrls: ['./relatorio-comparativo-osvrx-desenvolvimento.component.scss']
})
export class RelatorioComparativoOsvrxDesenvolvimentoComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;
  
  dtDataAte: string = '';
  dtDataDe: string = '';
  _cmbTecnicos: Option[] = [];
  tecnicos: string = '';
  tecnicoDev: string = '';
  tecnicosSelecionados: string = '';
  
  private tecnicoHandler = new TecnicoHandler();

  constructor(
    private _alertService: AlertService
  )  {}

  open() {
    this.modal.show();
    this.carregarTecnicos();
  }

  closed() {
    this.modal.hide();
  }

  private async carregarTecnicos() {
    const filtro = new Array();
    filtro.push(new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, 'null'));
    const tecnicos = await this.tecnicoHandler.listarTecnicosAtivo(filtro);

    // Transformar os dados para o formato desejado: "código - nome"
    this._cmbTecnicos = tecnicos.map(item => ({
      label: `${item.value} - ${item.label}`,
      value: item.value
    }));
  }

  inserirTecnico() {
    if (this.tecnicos && this.tecnicosSelecionados) {
      const tecnicosArray = this.tecnicosSelecionados.split(',').map(t => t.trim());
      if (!tecnicosArray.includes(this.tecnicos)) {
        this.tecnicosSelecionados = this.tecnicosSelecionados + ',' + this.tecnicos;
      }
    } else {
      this.tecnicosSelecionados = this.tecnicos ?? '';
    }
  }
  
  gerarRelatorio() {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    
    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    if (!this.tecnicoDev) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Defina um Técnico de Desenvolvimento");
      return;
    }
     
    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioOrdemServicoVR.php",
      ['dataDe', datas.dataDeFormatada],
      ['dataAte', datas.dataAteFormatada],
      ['tecnicoVR', this.tecnicosSelecionados],
      ['tecnicoDev', this.tecnicoDev]
    );

    window.open(urlRelatorio, "_blank");
  }
}
