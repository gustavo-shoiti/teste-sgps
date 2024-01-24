import { Component, ViewChild } from '@angular/core';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { RelatorioSuporteService, WithCheck } from '../shared/relatorio-suporte.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Option } from 'src/app/model/shared/option';
import { environment } from 'src/environments/environment';
import { AlertConst } from 'src/app/const/alert-const';
import { ParametroStorageService } from 'src/app/storage/web/parametro-storage.service';
import { Parametro } from 'src/app/model/web/parametro';

@Component({
  selector: 'app-relatorio-agendamento-tecnico-planejado-realizado',
  templateUrl: './relatorio-agendamento-tecnico-planejado-realizado.component.html',
  styleUrls: ['./relatorio-agendamento-tecnico-planejado-realizado.component.scss']
})
export class RelatorioAgendamentoTecnicoPlanejadoRealizadoComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbUsuarios: WithCheck<Option>[] = [];
  _cmbDepartamento: HTMLOptionElement[] = [];
  cmbDepartamento: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';
  _cmbUsuariosFiltrados: WithCheck<Option>[] = [];
  filtro: string = '';
  

  constructor(
    private _relatorioSuporteService: RelatorioSuporteService,
    private _alertService: AlertService,
    private _parametroServiceStorage: ParametroStorageService
  ) {}

  open() {
    this.modal.show();
    this.carregarDepartamentos();
    // console.log(this._parametroServiceStorage.get())
    let parametro = this._parametroServiceStorage.get();
    let valorParam: Parametro = parametro.find((parametro) => parametro.nomeParametro == "idAgendamentoCafeProgramado") || new Parametro;
    console.log(valorParam);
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

  filtrar() {
    this._cmbUsuariosFiltrados = this._cmbUsuarios.filter(r => (r.label ?? '').toLowerCase().indexOf(this.filtro.toLowerCase()) >= 0);
  }

  gerarRelatorio() {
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

  //Verificar idAgendamento e plantao
  const link: String = `/relatorio/RelatorioAgendamentoTecnicoPlanejadoPorRealizado.php?departamento=${this.cmbDepartamento}&tecnicos=${tecnicosSelecionados}&dataDe=${datas.dataDeFormatada}&dataAte=${datas.dataAteFormatada}&idAgendamentoSuporte=${-1}&idAgendamentoPlantao=${-1}`;
  const relatorioS = environment.urlHost + link;
  window.open(relatorioS, "_blank");
  }

  checkUsuario(id: any) {
    this._relatorioSuporteService.alternarStatusCheckUsuario(id, this._cmbUsuarios);
  }
}
