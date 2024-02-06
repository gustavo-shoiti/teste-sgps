import { Component, ViewChild } from '@angular/core';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AlertService } from 'src/app/service/shared/alert.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { DepartamentoHandler } from 'src/app/handler/departamento-handler';
import { ParametroHandler } from 'src/app/handler/parametro-handler';
import { OptionWithCheck } from 'src/app/model/shared/OptionWithCheck';
import { Option } from 'src/app/model/shared/option';
import { DateField } from 'src/app/util/date-field-util';
import { AlertConst } from 'src/app/const/alert-const';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';


@Component({
  selector: 'app-relatorio-atendimento-grupo-categoria',
  templateUrl: './relatorio-atendimento-grupo-categoria.component.html',
  styleUrls: ['./relatorio-atendimento-grupo-categoria.component.scss']
})
export class RelatorioAtendimentoGrupoCategoriaComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbOrdecao = [
    { value: 'tecnico asc', label: 'Tecnico' },
    { value: 'codord desc', label: 'N° de O.S' },
    { value: 'atendimento desc', label: 'Atendimento' },
    { value: 'telefone desc', label: 'Telefone' },
    { value: 'webChat desc', label: 'Webchat' },
    { value: 'suporteRemoto desc', label: 'Suporte Remoto' },
    { value: 'retorno desc', label: 'Retorno' },
    { value: 'retornoProgramado desc', label: 'Retorno Programado' }
  ];

  cmbOrdenacao = { value: '', label: '' };
  dtDataDe: string = '';
  dtDataAte: string = '';
  _cmbUsuario: OptionWithCheck[] = [];
  _cmbDepartamento: Option[] = [];
  cmbDepartamento: Option = new Option("", "");
  _parametroDepartamento: Option[] = [];
  idAgendamentos: string = '';

  private departamentoHandler = new DepartamentoHandler();
  private parametroHandler = new ParametroHandler();
  constructor(
    private _alertService: AlertService,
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

  public async carregarParametros() {
    const filtro = new Array(new Filtro(FiltroConst.PARAMETRO_DEPARTAMENTO_FK_ID_DEPARTAMENTO, this.cmbDepartamento.value));
    this._parametroDepartamento = await this.parametroHandler.listarParametros(filtro);
  }

  public async cmbDepartamentoChange() {
    if (!this.cmbDepartamento) {
      return;
    }
    await this.carregarParametros();

    const agendamentos = this._parametroDepartamento.filter(
      item => (
        item.label == "idAgendamentoAtendimento" ||
        item.label == "idAgendamentoAjudaSuporte" ||
        item.label == "idAgendamentoAtualizacao"
      ))
      .map(item => item.value);

    if (!agendamentos.length) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O departamento ${this.cmbDepartamento.label} não possui parâmetros`);
      return;
    }
    this.idAgendamentos = agendamentos.join(",");
    console.log(this.idAgendamentos);
  }

  gerarRelatorio() {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte)

    if (!this.idAgendamentos) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `O departamento ${this.cmbDepartamento.label} não possui parâmetros`);
      return;
    }

    if (!this.cmbOrdenacao) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `Selecione uma ordenação`);
      return;
    }
    
    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "A data inicial deve ser maior que a final");
      return;
    }

    const urlRelatorio = gerarUrlRelatorio(
      "relatorio/RelatorioAtendimentoPorGrupoDeCategoria.php",
      ['departamento', this.cmbDepartamento.value],
      ['ordenacaoValue', this.cmbOrdenacao.value],
      ['ordenacaoTexto', this.cmbOrdenacao.label],
      ['dataDe', datas.dataDeFormatada],
      ['dataAte', datas.dataAteFormatada],
      ['idAgendamentoAtendimento', this.idAgendamentos]
    );

    window.open(urlRelatorio, "_blank");
  }
}
