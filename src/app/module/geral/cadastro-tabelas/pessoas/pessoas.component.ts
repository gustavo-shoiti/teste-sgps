import { Component } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Filtro } from 'src/app/model/filtro/filtro';

@Component({
  selector: 'app-pessoas',
  templateUrl: './pessoas.component.html',
  styleUrls: ['./pessoas.component.scss']
})
export class PessoasComponent {
  visible = true;
  cadastro: boolean = false;
  cmbFiltroPessoa: string = '';
  txtFiltroDescricao: string = '';

  open() {
    this.visible = true;
  }

  closed() {
    this.visible = false;
  }

  mostrarCadastro() {
    this.cadastro = !this.cadastro;
  }

  listarPessoa() {
    const filtro = new Array(new Filtro(this.cmbFiltroPessoa, this.txtFiltroDescricao));
    
  
  }
} 
