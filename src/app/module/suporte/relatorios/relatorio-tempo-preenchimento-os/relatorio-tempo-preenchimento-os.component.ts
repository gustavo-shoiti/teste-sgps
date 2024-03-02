import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { environment } from 'src/environments/environment';
import { AlertService } from 'src/app/service/shared/alert.service';
import { Option } from 'src/app/model/shared/option';
import { OptionWithCheck } from 'src/app/model/shared/OptionWithCheck';
import { DepartamentoHandler } from 'src/app/handler/departamento-handler';
import { UsuarioHandler } from 'src/app/handler/usuario-handler';
import { converterOptionsParaOptionsWithCheck } from 'src/app/util/optionConverter-utils';
import { DateField } from 'src/app/util/date-field-util';
import { gerarUrlRelatorio } from 'src/app/util/url-utils';

@Component({
  selector: 'app-relatorio-tempo-preenchimento-os',
  templateUrl: './relatorio-tempo-preenchimento-os.component.html',
  styleUrls: ['./relatorio-tempo-preenchimento-os.component.scss']
})
export class RelatorioTempoPreenchimentoOsComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbFiltro = [
    { label: "Departamento", value: 'departamento' },
    { label: "Ordem de Serviço", value: 'ordemServico' }
  ];
  cmbFiltro: string = 'departamento';
  _cmbDepartamento: Option[] = [];
  cmbDepartamento: string = '';
  _cmbUsuarios: OptionWithCheck[] = [];
  dtDataDe: string = '';
  dtDataAte: string = '';
  filtro: string = '';
  ordemServicoTxt: string = '';
  _cmbUsuariosFiltrados: OptionWithCheck[] = [];


  private departamentoHandler = new DepartamentoHandler();
  private usuarioHandler = new UsuarioHandler();
  
  constructor(
    private _alertService: AlertService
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

  checkUsuario(id: any) {
    this._cmbUsuarios.forEach(obj => obj.alternarStatusCheckPorId(id));
  }
  filtrar() {
    this._cmbUsuariosFiltrados = this._cmbUsuarios.filter(r => (r.label ?? '').toLowerCase().indexOf(this.filtro.toLowerCase()) >= 0);
  }

  relatorioPorOrdemServico() {
    this.cmbDepartamento = '';
    
    if (!this.ordemServicoTxt) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Preencha o campo de Ordem de Serviço.");
      return;
    }

    const link = gerarUrlRelatorio(
      "relatorio/RelatorioTempoPreenchimentoOS.php",
      ['ordemServico', this.ordemServicoTxt],
      ['departamento', this.cmbDepartamento],
    )
    return link;
  }

  relatorioPorDepartamento() {
    const datas = DateField.obterDatasDoInput(this.dtDataDe, this.dtDataAte);

    if (datas === null || !DateField.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "A data inicial deve ser menor que a final");
      return;
    }

    if (!this.cmbDepartamento) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Selecione um departamento");
      return;
    }

    
  const usuariosSelecionados = this._cmbUsuarios.filter(obj => obj.obterSelecionado() !== undefined).map(obj => obj.value);
  const tecnicosSelecionadosFormatado = usuariosSelecionados ? usuariosSelecionados.toString() : '0';
  
  const link = gerarUrlRelatorio(
    "relatorio/RelatorioTempoPreenchimentoOS.php",
    ['ordemServico', ''],
    ['departamento', this.cmbDepartamento],
    ['tecnicos', tecnicosSelecionadosFormatado],
    ['dataDe', datas.dataDeFormatada],
    ['dataAte', datas.dataAteFormatada],
  );
    return link;
  }

  gerarRelatorio() {
    
    const link = this.cmbFiltro == 'departamento' ? this.relatorioPorDepartamento() : this.relatorioPorOrdemServico();
    
    if (link) {
    window.open(link, "_blank");
    }
  }

}
