import { Filtro } from 'src/app/model/filtro/filtro';
import { Component } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { DepartamentoHandler } from 'src/app/handler/departamento-handler';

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
  
  private departamentoHandler = new DepartamentoHandler();
  constructor(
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
    this._cmbDepartamento = await this.departamentoHandler.listarDepartamentos('nome', 'id');
  }

  listar() {
    const filtro = new Array(new Filtro(FiltroConst.ACOMPANHA_AGENDAM_DEPARTAMENTO, this.cmbDepartamento));
  }




  


  

  
}
