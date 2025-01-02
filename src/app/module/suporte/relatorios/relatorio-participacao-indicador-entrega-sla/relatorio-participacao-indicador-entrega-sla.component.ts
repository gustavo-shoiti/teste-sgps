import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { Option } from 'src/app/model/shared/option';
import { ClienteServidor } from 'src/app/model/web/cliente-servidor';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { DateField } from 'src/app/util/date-field-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-participacao-indicador-entrega-sla',
  templateUrl: './relatorio-participacao-indicador-entrega-sla.component.html',
  styleUrls: ['./relatorio-participacao-indicador-entrega-sla.component.scss']
})
export class RelatorioParticipacaoIndicadorEntregaSlaComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbfiltro = [
    { value: "01", label: 'Dia' },
    { value: "02", label: 'Mês' },
    { value: "03", label: 'Ano' }
  ];

  _cmbMes = [
    { value: "01", label: 'Janeiro' },
    { value: "02", label: 'Fevereiro' },
    { value: "03", label: 'Março' },
    { value: "04", label: 'Abril' },
    { value: "05", label: 'Maio' },
    { value: "06", label: 'Junho' },
    { value: "07", label: 'Julho' },
    { value: "08", label: 'Agosto' },
    { value: "09", label: 'Setembro' },
    { value: "10", label: 'Outubro' },
    { value: "11", label: 'Novembro' },
    { value: "12", label: 'Dezembro' }
  ];

  data = new Date();

  _cmbAno: number[] = [];
  cmbFiltro = new Option('', '');

  //Filtro por dia:
  dtDataDe = '';
  dtDataAte = DateField.dateToString(this.data, 'yyyy-mm-dd');

  //Filtro por mês:
  cmbMesInicial = '';
  cmbMesFinal = new Option(this.selecionaMes().label, this.selecionaMes().value);


  //Filtro por ano:
  dtAnoInicial = '';
  dtAnoFinal = this.data.getFullYear().toString();

  constructor(private _alertService: AlertService) { }

  open() {
    this.modal.show();
    const anoFinal = new Date().getFullYear();
    const anoIncial = anoFinal - 3;
    this._cmbAno = DateField.criarListaAnos(anoIncial, anoFinal);
  }

  closed() {
    this.modal.hide();
  }

  gerarRelatorioFiltroPorDia() {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);

    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, 'A data incial deve ser maior que a final');
      return;
    }

    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioIndicadorEntregaSLA.php",
      ["filtrarPor", this.cmbFiltro.label],
      ["dataDe", this.dtDataDe],
      ["dataAte", this.dtDataAte]
    );

    window.open(urlRelatorio, "_blank");
  }

  gerarRelatorioFiltroPorMes() {

    if (!this.validaMesAno()) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Mês/Ano Final deve ser posterior ao Mês/Ano Inicial")
      return;
    }
    
    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioIndicadorEntregaSLA.php",
      ["filtrarPor", this.cmbFiltro.label],
      ["mesDe", this.cmbMesInicial],
      ["mesAte", this.cmbMesFinal.value],
      ["anoDe", this.dtAnoInicial],
      ["anoAte", this.dtAnoFinal]
    );

    window.open(urlRelatorio, "_blank");
  }

  gerarRelatorioFiltroPorAno() {
    if (!this.dtAnoInicial && !this.dtAnoFinal) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Defina um ano inicial e final");
      return;
    }
    if (parseInt(this.dtAnoInicial) > parseInt(this.dtAnoFinal)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Ano Final deve ser posterior ao Ano Inicial");
      return;
    }

    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioIndicadorEntregaSLA.php",
      ["filtrarPor", this.cmbFiltro.label],
      ['anoDe', this.dtAnoInicial],
      ['anoAte', this.dtAnoFinal]
    );
    window.open(urlRelatorio, "_blank");
  }

  gerarRelatorio() {
    switch (this.cmbFiltro.value) {
      case '01':
        this.gerarRelatorioFiltroPorDia();
        break;
      case '02':
        this.gerarRelatorioFiltroPorMes();
        break;
      case '03':
        this.gerarRelatorioFiltroPorAno();
        break;
    }
  }

  private selecionaMes() {
    const resultadoFiltro = this._cmbMes.filter(obj => {
      return parseInt(obj.value, 10) === this.data.getMonth() + 1;
    });
    return resultadoFiltro[0];
  }

  private validaMesAno(): boolean {
    if (!this.validaCamposMesAno()) {
      return false; // Se os campos não forem válidos, retorne imediatamente false
    }
    const mesInicial = +this.cmbMesInicial;
    const mesFinal = +this.cmbMesFinal.value;
    const anoInicial = +this.dtAnoInicial;
    const anoFinal = +this.dtAnoFinal;
  
    // Criar objetos Date para comparar mês e ano
    const dataInicial = new Date(anoInicial, mesInicial - 1); 
    const dataFinal = new Date(anoFinal, mesFinal - 1); 

    // Comparar os meses e anos
    if (dataFinal >= dataInicial) {
      return true;
    } else {
      return false;
    }
  }
  

  private validaCamposMesAno(): boolean {
    // Verifica se todos os campos são verdadeiros (não nulos e não vazios)
    return !!this.cmbMesFinal && !!this.cmbMesInicial && !!this.dtAnoInicial && !!this.dtAnoFinal;
  }


}
