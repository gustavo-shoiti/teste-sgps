import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { DepartamentoHandler } from 'src/app/handler/departamento-handler';
import { TecnicoHandler } from 'src/app/handler/tecnico-handler';
import { Filtro } from 'src/app/model/filtro/filtro';
import { OptionWithCheck } from 'src/app/model/shared/OptionWithCheck';
import { Option } from 'src/app/model/shared/option';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { DateField } from 'src/app/util/date-field-util';
import { converterOptionsParaOptionsWithCheck } from 'src/app/util/optionConverter-utils';
import { StringUtil } from 'src/app/util/string-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-suporte-produtividade-tecnicos',
  templateUrl: './relatorio-suporte-produtividade-tecnicos.component.html',
  styleUrls: ['./relatorio-suporte-produtividade-tecnicos.component.scss']
})
export class RelatorioSuporteProdutividadeTecnicosComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;


  _cmbDepartamento: Option[] = [];
  cmbDepartamento: Option = new Option('', '');
  _cmbUsuarios: OptionWithCheck[] = [];
  dtDataAte: string = '';
  dtDataDe: string = '';
  cmbTecnico: string = '';
  ckbMostrarAgendamentoDetalhado: boolean = false;
  marcarTodos: boolean = true;
  private departamentoHandler = new DepartamentoHandler();
  private tecnicoHandler = new TecnicoHandler();


  constructor(private _alertService: AlertService) {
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
    filtro.push(
      new Filtro(FiltroConst.TABVEN_DEPARTAMENTO_NOME, this.cmbDepartamento.label), 
      new Filtro(FiltroConst.TABVEN_DATA_SITUACAO, "null")
    );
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
    
    if (!this.cmbDepartamento.value) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Preencha o campo de departamento");
      return;
    }

    const [cmbDepartamntoId] = StringUtil.atribuirStringVaziaSeNulo(this.cmbDepartamento.value);

    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "A data inicial deve ser maior que a final");
      return;
    }

    const usuariosSelecionados = this._cmbUsuarios.filter((obj: OptionWithCheck) => obj.obterSelecionado() !== undefined);
    const usuariosSelecionadosFormatados = usuariosSelecionados.length > 0 ? usuariosSelecionados.map((obj: OptionWithCheck) => obj.value).toString() : "";

    const urlRelatorio = gerarUrlRelatorio(
      'relatorio/RelatorioProdutividadeTecnicos.php',
      ['departamento', cmbDepartamntoId.toString()],
      ['dataDe', datas.dataDeFormatada],
      ['dataAte', datas.dataAteFormatada],
      ['usuarioSelecionado', usuariosSelecionadosFormatados]
      );
    window.open(urlRelatorio, "_blank");
  }
}

