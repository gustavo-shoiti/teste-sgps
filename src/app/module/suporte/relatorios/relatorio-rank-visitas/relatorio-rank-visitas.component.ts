import { Component, ViewChild } from '@angular/core';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { RelatorioSuporteService, WithCheck } from '../shared/relatorio-suporte.service';
import { AlertService } from 'src/app/service/shared/alert.service';
import { TipoVisita } from 'src/app/model/sgps/tipo-visita';
import { Filtro } from 'src/app/model/filtro/filtro';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Option } from 'src/app/model/shared/option';

@Component({
  selector: 'app-relatorio-rank-visitas',
  templateUrl: './relatorio-rank-visitas.component.html',
  styleUrls: ['./relatorio-rank-visitas.component.scss']
})
export class RelatorioRankVisitasComponent {
  @ViewChild('modal') modal!: ModalBasicComponent;

  _cmbUsuarios: WithCheck<Option>[] = [];
  _cmbDepartamento: Option[] = [];
  _cmbTipoVisita: Option[] = [];
  dtDataDe: string = '';
  dtDataAte: string = '';
  cmbDepartamento: string = '';
  cmbTecnico: string = '';
  marcarTodos: boolean = false;
  cmbTipoVisita: string = '';

  constructor(
    private _relatorioSuporteService: RelatorioSuporteService,
    private _alertService: AlertService,
  ) {}

  open() {
    this.modal.show();
    this.carregarDepartamentos()
    this.carregarTipoVisitas();
  }

  closed() {
    this.modal.hide();
  }

  private async carregarTipoVisitas() {
    this._cmbTipoVisita = await this._relatorioSuporteService.listarTipoVisitas();
    const tipoVisitaTodos = new TipoVisita();
    const tipoVisitaTodosOption = new Option(tipoVisitaTodos.nomeTipo, tipoVisitaTodos.idTipo.toString());
    tipoVisitaTodosOption.label = "Todos";
    this._cmbTipoVisita.unshift(tipoVisitaTodosOption);
  }

  private async carregarDepartamentos() {
    this._cmbDepartamento = await this._relatorioSuporteService.listarDepartamentos('nome', 'id');
  }

  public async carregarUsuarios() {
    if (!this.cmbDepartamento) {
      this._cmbUsuarios = [];
      return;
    }
    const filtroDepartamento = new Array(new Filtro(FiltroConst.USUARIO_ID_DEPARTAMENTO, this.cmbDepartamento), new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N"));
    const usuarios = await this._relatorioSuporteService.listarUsuarios(filtroDepartamento, 'nome', 'id');
    this._cmbUsuarios = this._relatorioSuporteService.atribuirAtributoCheck(usuarios, false);
  }

  checkUsuarios(id: any) {
    this._relatorioSuporteService.alternarStatusCheckUsuario(id, this._cmbUsuarios);
    
    //Garente a atualização do ngModel do select para null. 
    setTimeout(() => {
      this.cmbTecnico = '';
    });
  }

  checkTodosUsuarios() {
    this._relatorioSuporteService.alternarTodosStatusCheckUsuario(this.marcarTodos, this._cmbUsuarios);
  }

  gerarRelatorio() {
    const selecionados = this._relatorioSuporteService.obterDadosSelecionadosFormatados(this._cmbUsuarios)
    console.log('Departamento: ' +this.cmbDepartamento)
    console.log('Visita: ' + this.cmbTipoVisita)
    console.log('Tecnico: ' + this.cmbTecnico)
    console.log('Selecionados: ' + selecionados)
  }
}