import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { environment } from 'src/environments/environment';
import { RelatorioSuporteService, WithCheck } from '../shared/relatorio-suporte.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { Option } from 'src/app/model/shared/option';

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
  _cmbDepartamento: HTMLOptionElement[] = [];
  cmbDepartamento: string = '';
  _cmbUsuarios: WithCheck<Option>[] = [];
  dtDataDe: string = '';
  dtDataAte: string = '';
  filtro: string = '';
  ordemServicoTxt: string = '';
  _cmbUsuariosFiltrados: WithCheck<Option>[] = [];

  constructor(
    private _relatorioSuporteService: RelatorioSuporteService,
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
    this._cmbDepartamento = await this._relatorioSuporteService.listarDepartamentos('nome', 'id');
  }

  public async carregarUsuarios() {
    if (!this.cmbDepartamento) {
      this._cmbUsuarios = [];
      this._cmbUsuariosFiltrados = [];
      return;
    }
    const filtroDepartamento = new Array(new Filtro(FiltroConst.USUARIO_ID_DEPARTAMENTO, this.cmbDepartamento), new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N"));
    const usuarios = await this._relatorioSuporteService.listarUsuarios(filtroDepartamento, 'nome', 'id');
    this._cmbUsuarios = this._relatorioSuporteService.atribuirAtributoCheck(usuarios, false);
    this.filtrar();
  }

  checkUsuario(id: any) {
    this._relatorioSuporteService.alternarStatusCheckUsuario(id, this._cmbUsuarios);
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

    const link: String = `/relatorio/RelatorioTempoPreenchimentoOS.php?ordemServico=${this.ordemServicoTxt}&departamento=&tecnicos=0&dataDe=&dataAte=`;
    return link;
  }

  relatorioPorDepartamento() {
    const datas = this._relatorioSuporteService.obterDatasDoInput(this.dtDataDe, this.dtDataAte);

    if (datas === null || !this.cmbDepartamento) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Preencha os campos de data e selecione um departamento");
      return;
    }

    if (!this._relatorioSuporteService.verificarDiferencaDatas(datas.dataDe, datas.dataAte)) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, "Data inicial deve ser menor que a final");
      return;
    }
    const tecnicos = this._relatorioSuporteService.obterDadosSelecionadosFormatados(this._cmbUsuarios);
    const tecnicosSelecionados = tecnicos ? tecnicos : '0';
    
    const link: String = `/relatorio/RelatorioTempoPreenchimentoOS.php?ordemServico=&departamento=${this.cmbDepartamento}&tecnicos=${tecnicosSelecionados}&dataDe=${datas.dataDeFormatada}&dataAte=${datas.dataAteFormatada}`;
    return link;
  }

  gerarRelatorio() {
    
    const link = this.cmbFiltro == 'departamento' ? this.relatorioPorDepartamento() : this.relatorioPorOrdemServico();
    
    if (link) {
    const relatorioS = environment.urlHost + link;
    window.open(relatorioS, "_blank");
    }
  }

}
