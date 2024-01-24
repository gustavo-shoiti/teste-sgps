import { Filtro } from 'src/app/model/filtro/filtro';
import { RelatorioSuporteService } from './../shared/relatorio-suporte.service';
import { Component } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';

@Component({
  selector: 'app-relatorio-acompanhamento-agendamentos',
  templateUrl: './relatorio-acompanhamento-agendamentos.component.html',
  styleUrls: ['./relatorio-acompanhamento-agendamentos.component.scss']
})
export class RelatorioAcompanhamentoAgendamentosComponent {
  
  visible: boolean = false;
  _cmbDepartamento: any[] = [];
  cmbDepartamento: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';
  constructor(
    private _relatorioSuporteService: RelatorioSuporteService
  ) {

  }

  open() {
    this.visible = true;
    this.carregarDepartamentos();
  }

  onClose() {
    this.visible = false;
  }

  async carregarDepartamentos() {
    this._cmbDepartamento = await this._relatorioSuporteService.listarDepartamentos('nome', 'id');
  }

  listar() {
    const filtro = new Array(new Filtro(FiltroConst.ACOMPANHA_AGENDAM_DEPARTAMENTO, this.cmbDepartamento));
  }




  


  

  
}
