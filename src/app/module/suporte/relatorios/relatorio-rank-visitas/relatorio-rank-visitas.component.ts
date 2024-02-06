import { Component, ViewChild } from '@angular/core';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AlertService } from 'src/app/service/shared/alert.service';
import { TipoVisita } from 'src/app/model/sgps/tipo-visita';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Option } from 'src/app/model/shared/option';
import { OptionWithCheck } from 'src/app/model/shared/OptionWithCheck';
import { TipoVisitaHandler } from 'src/app/handler/tipo-visita';
import { DepartamentoHandler } from 'src/app/handler/departamento-handler';
import { UsuarioHandler } from 'src/app/handler/usuario-handler';
import { converterOptionsParaOptionsWithCheck } from 'src/app/util/optionConverter-utils';
import { DateField } from 'src/app/util/date-field-util';
import { StringUtil } from 'src/app/util/string-util';
import { AlertConst } from 'src/app/const/alert-const';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-rank-visitas',
  templateUrl: './relatorio-rank-visitas.component.html',
  styleUrls: ['./relatorio-rank-visitas.component.scss']
})
export class RelatorioRankVisitasComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbUsuarios: OptionWithCheck[] = [];
  _cmbDepartamento: Option[] = [];
  _cmbTipoVisita: Option[] = [];
  dtDataDe: string = '';
  dtDataAte: string = '';
  cmbDepartamento: string = '';
  cmbTecnico: string = '';
  marcarTodos: boolean = false;
  cmbTipoVisita: string = '';
  ckbMostrarAgendamentoDetalhado: string = '';


  private tipoVisitaHandler = new TipoVisitaHandler();
  private departamentoHandler = new DepartamentoHandler();
  private usuarioHandler = new UsuarioHandler();

  constructor(
    private _alertService: AlertService,
  ) { }

  open() {
    this.modal.show();
    this.carregarDepartamentos()
    this.carregarTipoVisitas();
  }

  closed() {
    this.modal.hide();
  }

  private async carregarTipoVisitas() {
    this._cmbTipoVisita = await this.tipoVisitaHandler.listarTipoVisitas();
    const tipoVisitaTodos = new TipoVisita();
    const tipoVisitaTodosOption = new Option(tipoVisitaTodos.nomeTipo, tipoVisitaTodos.idTipo.toString());
    tipoVisitaTodosOption.label = "Todos";
    this._cmbTipoVisita.unshift(tipoVisitaTodosOption);
  }

  private async carregarDepartamentos() {
    this._cmbDepartamento = await this.departamentoHandler.listarDepartamentos('nome', 'id');
  }

  public async carregarUsuarios() {
    if (!this.cmbDepartamento) {
      this._cmbUsuarios = [];
      return;
    }
    const filtroDepartamento = new Array(new Filtro(FiltroConst.USUARIO_ID_DEPARTAMENTO, this.cmbDepartamento), new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N"));
    const usuarios = await this.usuarioHandler.listarUsuarios(filtroDepartamento, 'nome', 'id');
    this._cmbUsuarios = converterOptionsParaOptionsWithCheck(usuarios, false);
    this.marcarTodos = false;
  }

  checkUsuarios(id: any) {
    this._cmbUsuarios.forEach(obj => obj.alternarStatusCheckPorId(id));

    //Garente a atualização do ngModel do select para null. 
    setTimeout(() => {
      this.cmbTecnico = '';
    });
  }

  checkTodosUsuarios() {
    this._cmbUsuarios.forEach((obj: OptionWithCheck) => obj.alterarStatusCheckParaTodos(this.marcarTodos));
  }
  gerarRelatorio() {

    const [cmbDepartamento, tipoVisita] = StringUtil.atribuirStringVaziaSeNulo(this.cmbDepartamento, this.cmbTipoVisita);


    const dataDe = this.dtDataDe ? this.dtDataDe : "1901-01-01";
    const dataAte = this.dtDataAte ? this.dtDataAte : "2099-12-31";

    console.log(dataDe);

    if (!this.verificaDiaMenor(dataDe, dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "A data inicial deve ser maior que a final");
      return;
    }

    const usuariosSelecionados = this._cmbUsuarios.filter((obj: OptionWithCheck) => obj.obterSelecionado() !== undefined);
    const usuariosSelecionadosFormatados = usuariosSelecionados.length > 0 ? usuariosSelecionados.map((obj: OptionWithCheck) => obj.value).toString() : "0";

    const urlRelatorio = gerarUrlRelatorio(
      "/relatorio/RelatorioRankVisitas.php",
      ['departamento', cmbDepartamento],
      ['dataDe', dataDe],
      ['dataAte', dataAte],
      ['tipoVisita', tipoVisita],
      ['tecnicos', usuariosSelecionadosFormatados]
    );

    window.open(urlRelatorio, "_blank");
  }

  private verificaDiaMenor(dataString: string, data: string): boolean {
    const data1: Date = new Date(dataString);
    const data2: Date = new Date(data);

    // Comparação de datas
    if (data1 < data2) {
        return true;  // dataString é menor que data
    } else {
        return false; // dataString não é menor que data
    }
}
}
