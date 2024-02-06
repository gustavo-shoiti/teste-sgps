import { TecnicoHandler } from './../../../../handler/tecnico-handler';
import { Component, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Option } from 'src/app/model/shared/option';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AlertService } from 'src/app/service/shared/alert.service';
import { DepartamentoHandler } from 'src/app/handler/departamento-handler';
import { OptionWithCheck } from 'src/app/model/shared/OptionWithCheck';
import { converterOptionsParaOptionsWithCheck } from 'src/app/util/optionConverter-utils';
import { DateField } from 'src/app/util/date-field-util';
import { StringUtil } from 'src/app/util/string-util';
import { AlertConst } from 'src/app/const/alert-const';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { Parametro } from 'src/app/model/web/parametro';
import { ParametroConst } from 'src/app/const/parametro-const';
import { ParametroUtil } from 'src/app/util/parametro-util';

@Component({
  selector: 'app-relatorio-agendamentos-realizados',
  templateUrl: './relatorio-agendamentos-realizados.component.html',
  styleUrls: ['./relatorio-agendamentos-realizados.component.scss']
})
export class RelatorioAgendamentosRealizadosComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbDepartamento: Option[] = [];
  cmbDepartamento: string = '';
  _cmbUsuarios: OptionWithCheck[] = [];
  dtDataAte: string = '';
  dtDataDe: string = '';
  cmbTecnico: string = '';
  ckbMostrarAgendamentoDetalhado: boolean = false;
  marcarTodos: boolean = true;
  usuario: Parametro[];
  private departamentoHandler = new DepartamentoHandler();
  private tecnicoHandler = new TecnicoHandler();

  constructor(private _alertService: AlertService,
    private _parametroStorageService: ParametroStorageService) {
    this.usuario = _parametroStorageService.get();
  }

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
      return;
    }
    this.marcarTodos = true;
    const filtro = new Array();
    filtro.push(new Filtro(FiltroConst.TABVEN_DEPARTAMENTO_ID, this.cmbDepartamento));
    filtro.push(new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, 'null'));
    const usuarios = await this.tecnicoHandler.listarTecnicosAtivo(filtro);
    this._cmbUsuarios = converterOptionsParaOptionsWithCheck(usuarios, true);
  }

  checkUsuarios(id: any) {
    this._cmbUsuarios.forEach((obj: OptionWithCheck) => obj.alternarStatusCheckPorId(id))

    //Garente a atualização do ngModel do select para null. 
    setTimeout(() => {
      this.cmbTecnico = '';
    });
  }

  checkTodosUsuarios() {
    this._cmbUsuarios.forEach((obj: OptionWithCheck) => obj.alterarStatusCheckParaTodos(this.marcarTodos));
  }

  gerarRelatorio() {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const cmbDepartamento = StringUtil.atribuirStringVaziaSeNulo(this.cmbDepartamento);

    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Preencha os campos de data");
      return;
    }

    const agendamentoDetalhado = this.ckbMostrarAgendamentoDetalhado ? 'S' : 'N';
    const usuariosSelecionados = this._cmbUsuarios.filter((obj: OptionWithCheck) => obj.obterSelecionado() !== undefined);
    const usuariosSelecionadosFormatados = usuariosSelecionados.map((obj: OptionWithCheck) => obj.value).toString()

    const parametroAgendamento = ParametroUtil.findObjetosPorNomesParametros(this._parametroStorageService,
      ParametroConst.PARAMETRO_AGENDAMENTO_ATENDIMENTO,
      ParametroConst.PARAMETRO_AGENDAMENTO_PLANTAO,
      ParametroConst.PARAMETRO_AGENDAMENTO_ATUALIZACAO,
      ParametroConst.PARAMETRO_AGENDAMENTO_AJUDA_SUPORTE
    );
    
    const idAgendamento = [
    parametroAgendamento.get("idAgendamentoAtendimento")!.valorParametro, 
    parametroAgendamento.get("idAgendamentoAjudaSuporte")!.valorParametro, 
    parametroAgendamento.get("idAgendamentoAtualizacao")!.valorParametro
    ];

    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioAgendamentoRealizadoTecnico.php",
      ['departamento', cmbDepartamento.toString()],
      ['dataDe', datas.dataDeFormatada],
      ['dataAte', datas.dataAteFormatada],
      ['visualizarAgendamentoDetalhado', agendamentoDetalhado],
      ['idAgendamentoSuporte', parametroAgendamento.get("idAgendamentoAtendimento")!.valorParametro],
      ['idAgendamentoPlantao', parametroAgendamento.get("idAgendamentoPlantao")!.valorParametro],
      ['idAgendamentoAtendimento', idAgendamento.toString()],
      ['usuarioSelecionado', usuariosSelecionadosFormatados]
    );
    
    window.open(urlRelatorio, "_blank");
  }
}
