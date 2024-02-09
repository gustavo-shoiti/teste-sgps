import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { DepartamentoHandler } from 'src/app/handler/departamento-handler';
import { Option } from 'src/app/model/shared/option';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioAcaoStorageService } from 'src/app/storage/web/usuario-acao-storage.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { DateField } from 'src/app/util/date-field-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-resumo-geral',
  templateUrl: './relatorio-resumo-geral.component.html',
  styleUrls: ['./relatorio-resumo-geral.component.scss']
})
export class RelatorioResumoGeralComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbMes = [
    { value: "01", texto: 'Janeiro' },
    { value: "02", texto: 'Fevereiro' },
    { value: "03", texto: 'Março' },
    { value: "04", texto: 'Abril' },
    { value: "05", texto: 'Maio' },
    { value: "06", texto: 'Junho' },
    { value: "07", texto: 'Julho' },
    { value: "08", texto: 'Agosto' },
    { value: "09", texto: 'Setembro' },
    { value: "10", texto: 'Outubro' },
    { value: "11", texto: 'Novembro' },
    { value: "12", texto: 'Dezembro' }
  ];
  cmbAno: null | number = null;
  cmbMes = '';
  _cmbDepartamentos: Option[] = [];
  _cmbAno: number[] = [];
  cmbDepartamento = new Option('', '');

  private departamentoHandler = new DepartamentoHandler();

  constructor(private _alertService: AlertService, private _usuarioStorageService: UsuarioStorageService) {}

  open() {
    this._cmbAno = DateField.criarListaAnos(2010, new Date().getFullYear());
    this.modal.show();
    this.carregarDepartamentos();
  }

  closed() {
    this.modal.hide();
  }

  private async carregarDepartamentos() {
    this._cmbDepartamentos = await this.departamentoHandler.listarDepartamentos('nome', 'id');
  }

  public gerarRelatorio(extensao: string) {
    
    if (!this.cmbAno || !this.cmbMes) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Defina o mês e o ano");
      return;
    }

    const cmbDepartamento = this.cmbDepartamento ? this.cmbDepartamento.label.toLocaleUpperCase() : "DEPARTAMENTOS";

    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioResumoGeral.php",
      ["mes", this.cmbMes],
      ["ano", this.cmbAno.toString()],
      ["departamento", cmbDepartamento],
      ["extensao", extensao],
      ["iddepartamento", this._usuarioStorageService.get().departamento.id.toString()]
    );
      
    window.open(urlRelatorio, "_blank");
  }
} 
