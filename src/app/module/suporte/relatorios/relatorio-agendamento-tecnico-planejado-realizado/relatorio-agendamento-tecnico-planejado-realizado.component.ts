import { Component, ViewChild } from '@angular/core';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AlertService } from 'src/app/service/shared/alert.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Option } from 'src/app/model/shared/option';
import { AlertConst } from 'src/app/const/alert-const';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { OptionWithCheck } from 'src/app/model/shared/OptionWithCheck';
import { DepartamentoHandler } from 'src/app/handler/departamento-handler';
import { UsuarioHandler } from 'src/app/handler/usuario-handler';
import { converterOptionsParaOptionsWithCheck } from 'src/app/util/optionConverter-utils';
import { DateField } from 'src/app/util/date-field-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';
import { ParametroUtil } from 'src/app/util/parametro-util';
import { ParametroConst } from 'src/app/const/parametro-const';

@Component({
  selector: 'app-relatorio-agendamento-tecnico-planejado-realizado',
  templateUrl: './relatorio-agendamento-tecnico-planejado-realizado.component.html',
  styleUrls: ['./relatorio-agendamento-tecnico-planejado-realizado.component.scss']
})
export class RelatorioAgendamentoTecnicoPlanejadoRealizadoComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbUsuarios: OptionWithCheck[] = [];
  _cmbDepartamento: Option[] = [];
  cmbDepartamento: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';
  _cmbUsuariosFiltrados: OptionWithCheck[] = [];
  filtro: string = '';

  private departamentoHandler = new DepartamentoHandler();
  private usuarioHandler = new UsuarioHandler();

  constructor(
    private _alertService: AlertService,
    private _parametroServiceStorage: ParametroStorageService
  ) { }

  open() {
    this.modal.show();
    this.carregarDepartamentos();
  }

  closed() {
    this.modal.hide();
  }

  private async carregarDepartamentos() {
    this._cmbDepartamento = await this.departamentoHandler.listarDepartamentos('nome', 'id');
  }

  public async carregarUsuarios() {
    if (!this.cmbDepartamento) {
      this._cmbUsuarios = [];
      this._cmbUsuariosFiltrados = [];
      return;
    }

    const filtroDepartamento = new Array(new Filtro(FiltroConst.USUARIO_ID_DEPARTAMENTO, this.cmbDepartamento), new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N"));
    const usuarios = await this.usuarioHandler.listarUsuarios(filtroDepartamento, 'nome', 'id');
    this._cmbUsuarios = converterOptionsParaOptionsWithCheck(usuarios, false);
    this.filtrar();
  }

  filtrar() {
    this._cmbUsuariosFiltrados = this._cmbUsuarios.filter(r => (r.label ?? '').toLowerCase().indexOf(this.filtro.toLowerCase()) >= 0);
  }


  checkUsuario(id: any) {
    this._cmbUsuarios.forEach(obj => obj.alternarStatusCheckPorId(id));
  }

  gerarRelatorio() {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);

    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }

    if (!this.cmbDepartamento) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Selecione um departamento");
      return;
    }

    const usuariosSelecionados = this._cmbUsuarios.filter(obj => obj.obterSelecionado() !== undefined).map(obj => obj.value);
    const tecnicosSelecionadosFormatado = usuariosSelecionados ? usuariosSelecionados.toString() : '0';

    const parametrosAgendamento = ParametroUtil.findObjetosPorNomesParametros(
      this._parametroServiceStorage,
      ParametroConst.PARAMETRO_AGENDAMENTO_ATENDIMENTO,
      ParametroConst.PARAMETRO_AGENDAMENTO_CAFE,
      ParametroConst.PARAMETRO_AGENDAMENTO_CAFE_PROGRAMADO
    );

    console.log(parametrosAgendamento);

    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioAgendamentoTecnicoPlanejadoPorRealizado.php",
      ['departamento', this.cmbDepartamento],
      ['tecnicos', tecnicosSelecionadosFormatado],
      ['dataDe', datas.dataDeFormatada],
      ['dataAte', datas.dataAteFormatada],
      ['idAgendamentoAtendimento', parametrosAgendamento.get("idAgendamentoAtendimento")!.valorParametro],
      ['idAgendamentoCafe', parametrosAgendamento.get("idAgendamentoCafe")!.valorParametro],
      ['idAgendamentoCafeProgramado', parametrosAgendamento.get("idAgendamentoCafeProgramado")!.valorParametro]
    );

    window.open(urlRelatorio, "_blank");
  }
}
