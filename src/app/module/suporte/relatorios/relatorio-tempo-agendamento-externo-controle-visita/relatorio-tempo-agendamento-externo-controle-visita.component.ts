import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { DepartamentoHandler } from 'src/app/handler/departamento-handler';
import { TipoAgendamentoHandler } from 'src/app/handler/tipo-agendamento-handler';
import { TipoVisitaHandler } from 'src/app/handler/tipo-visita-handler';
import { UsuarioHandler } from 'src/app/handler/usuario-handler';
import { Filtro } from 'src/app/model/filtro/filtro';
import { OptionWithCheck } from 'src/app/model/shared/OptionWithCheck';
import { Option } from 'src/app/model/shared/option';
import { AtividadeGeral } from 'src/app/model/web/atividade-geral';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { DateField } from 'src/app/util/date-field-util';
import { converterOptionsParaOptionsWithCheck } from 'src/app/util/optionConverter-utils';
import { StringUtil } from 'src/app/util/string-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-tempo-agendamento-externo-controle-visita',
  templateUrl: './relatorio-tempo-agendamento-externo-controle-visita.component.html',
  styleUrls: ['./relatorio-tempo-agendamento-externo-controle-visita.component.scss']
})
export class RelatorioTempoAgendamentoExternoControleVisitaComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbTipoAgendamento: Option[] = [];
  _cmbControleVisita: Option[] = [];
  _cmbDepartamento: Option[] = [];
  _cmbUsuarios: OptionWithCheck[] = [];
  cmbDepartamento = '';
  cmbTecnico = '';
  cmbControleVisita = '';
  cmbTipoAgendamento = '';
  dtDataDe = '';
  dtDataAte = '';

  private tipoAgendamentoHandler = new TipoAgendamentoHandler();
  private tipoVisitaHandler = new TipoVisitaHandler();
  private usuarioHandler = new UsuarioHandler();
  private departamentoHandler = new DepartamentoHandler();

  constructor(private _alertService: AlertService) {}

  open() {
    this.modal.show();
    this.carregarDepartamento();
    this.carregarTipoAgendamento();
    this.carregarUsuarios();
    this.carregarTipoControleVisita();
  }

  closed() {
    this.modal.hide();
  }

  private async carregarTipoAgendamento() {
    const filtro = new Array(new Filtro(FiltroConst.TIPO_AGENDAMENTO_TIPO, AtividadeGeral.EXTERNO));
    this._cmbTipoAgendamento = await this.tipoAgendamentoHandler.listarTipoAgendamento(filtro);
    this._cmbTipoAgendamento.unshift({label: 'Todos os Tipos', value: '0'});
  }

  private async carregarTipoControleVisita() {
    this._cmbControleVisita = await this.tipoVisitaHandler.listarTipoVisitas();
    this._cmbControleVisita.unshift({label: "Todos os Tipos", value: '0'});
  }

  public async carregarUsuarios() {
    const filtro = new Array(new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N"));
    
    if (this.cmbDepartamento) {
      filtro.push(new Filtro(FiltroConst.USUARIO_ID_DEPARTAMENTO, this.cmbDepartamento));
    }
    const usuarios = await this.usuarioHandler.listarUsuarios(filtro, 'nome', 'id');
    this._cmbUsuarios = converterOptionsParaOptionsWithCheck(usuarios, false);
  }

  private async carregarDepartamento() {
    this._cmbDepartamento = await this.departamentoHandler.listarDepartamentos('nome', 'id');
  }

  public checkUsuarios(id: string) {
    this._cmbUsuarios.forEach(obj => obj.alternarStatusCheckPorId(id));

    //Garente a atualização do ngModel do select para null.
    setTimeout(() => {
      this.cmbTecnico = '';
    });
  }

  public gerarRelatorio() {
    const cmbDepartamento = StringUtil.atribuirStringVaziaSeNulo(this.cmbDepartamento);

    const dataDe = this.dtDataDe ? this.dtDataDe : null;
    const dataAte = this.dtDataAte ? this.dtDataAte : null;


    if ((!this.cmbControleVisita || !this.cmbTipoAgendamento)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Define um tipo de agendamento e controle de visita");
      return;
    }

    if ((dataDe === null || dataAte === null)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "A data inicial deve ser maior que a final");
      return;
    }

    if (!DateField.verificaDataMenor(dataDe, dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "A data inicial deve ser maior que a final");
      return;
    }

    const usuariosSelecionados = this._cmbUsuarios.filter((obj: OptionWithCheck) => obj.obterSelecionado() !== undefined);
    const usuariosSelecionadosFormatados = usuariosSelecionados.length > 0 ? usuariosSelecionados.map((obj: OptionWithCheck) => obj.value).toString() : "0";


    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioAgendamentoPorControleVisita.php",
      ["tipoAgendamento", this.cmbTipoAgendamento],
      ["dataDe", dataDe],
      ["dataAte", dataAte],
      ["tipoVIsita", this.cmbControleVisita],
      ["tecnicos", usuariosSelecionadosFormatados],
      ["departamento", cmbDepartamento.toString()]
    );

    window.open(urlRelatorio, "_blank");
  }
}
