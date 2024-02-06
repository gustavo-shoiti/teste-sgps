import { Component, ViewChild } from '@angular/core';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Option } from 'src/app/model/shared/option';
import { AlertService } from 'src/app/service/shared/alert.service';
import { AlertConst } from 'src/app/const/alert-const';
import { OptionWithCheck } from 'src/app/model/shared/OptionWithCheck';
import { DepartamentoHandler } from 'src/app/handler/departamento-handler';
import { UsuarioHandler } from 'src/app/handler/usuario-handler';
import { converterOptionsParaOptionsWithCheck } from 'src/app/util/optionConverter-utils';
import { DateField } from 'src/app/util/date-field-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';
import { ParametroUtil } from 'src/app/util/parametro-util';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { ParametroConst } from 'src/app/const/parametro-const';

@Component({
  selector: 'app-relatorio-realizados-tecnico-detalhado',
  templateUrl: './relatorio-realizados-tecnico-detalhado.component.html',
  styleUrls: ['./relatorio-realizados-tecnico-detalhado.component.scss']
})
export class RelatorioRealizadosTecnicoDetalhadoComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbDepartamento: Option[] = [];
  cmbDepartamento: string = '';
  _cmbUsuarios: OptionWithCheck[] = [];
  cmbUsuario: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';
  filtro: string = '';
  _cmbUsuariosFiltrados: OptionWithCheck[] = []; 

  private departamentoHandler = new DepartamentoHandler();
  private usuarioHandler = new UsuarioHandler();
  constructor(
    private _alertService: AlertService,
    private _paramStorageService: ParametroStorageService
  ) {}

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

  checkUsuario(id: any) {
    this._cmbUsuarios.forEach(obj => obj.alternarStatusCheckPorId(id));
  }

  filtrar() {
    this._cmbUsuariosFiltrados = this._cmbUsuarios.filter(r => (r.label ?? '').toLowerCase().indexOf(this.filtro.toLowerCase()) >= 0);
  }

  gerarRelatorio() {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);

    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "A data inicial deve ser maior que a final");
      return;
    }

    if (!this.cmbDepartamento) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Defina um departamento");
      return;
  }

  const usuariosSelecionados = this._cmbUsuarios.filter(obj => obj.obterSelecionado() !== undefined).map(obj => obj.value);
  const tecnicosSelecionadosFormatado = usuariosSelecionados ? usuariosSelecionados.toString() : '0';
  
  const parametrosAgendamento = ParametroUtil.findObjetosPorNomesParametros(
    this._paramStorageService,
    ParametroConst.PARAMETRO_AGENDAMENTO_PLANTAO,
    ParametroConst.PARAMETRO_AGENDAMENTO_ATENDIMENTO,
  );

  const urlRelatorio = gerarUrlRelatorio(
    "relatorio/RelatorioAgendamentoRealizadoTecnico.php",
    ['departamento', this.cmbDepartamento],
    ['tecnicos', tecnicosSelecionadosFormatado],
    ['dataDe', datas.dataDeFormatada],
    ['dataAte', datas.dataAteFormatada],
    ['idAgendamentoSuporte', parametrosAgendamento.get('idAgendamentoAtendimento')!.valorParametro],
    ['idAgendamentoPlantao', parametrosAgendamento.get('idAgendamentoPlantao')!.valorParametro]
  );
  
  window.open(urlRelatorio, "_blank");
  }
}
