import { Component } from '@angular/core';

@Component({
  selector: 'app-agendamentos-rapidos',
  templateUrl: './agendamentos-rapidos.component.html',
  styleUrls: ['./agendamentos-rapidos.component.scss']
})
export class AgendamentosRapidosComponent {

  rows = [{codigo:123, atividade: "teste", letra: "A"}];
  filtros = [];

  visible = false;
  filtro = "";
  texto = "";

  open(){
    this.visible = true
  }

  onClose(){
    this.visible = false;
  }

  alterar(row: any){

  }

  excluir(row: any){

  }

}
