import { Component, Input } from '@angular/core';

interface ColumnHeaders {
  name: string;
  value: string;
}

@Component({
  selector: 'app-sg-listagem',
  templateUrl: './sg-listagem.component.html',
  styleUrls: ['./sg-listagem.component.scss']
})
export class SgListagemComponent {
  @Input() columnHeaders = new Array<ColumnHeaders>() ;
  @Input() data: { [key: string]: any }[] = [];
  @Input() height: string = "40";
  @Input() opcoes: boolean =  false;

  ordenacao = "";
  colunm = "";

  constructor(){
    // this.columnHeaders.push(
    //   { name: `Nome`, value: `nome` },
    //   { name: `Idade`, value: `idade` },
    //   { name: `Cidade`, value: `cidade` }
    // );

    // this.data.push({ nome: 'João', idade: 25, cidade: 'São Paulo' },
    // { nome: 'Maria', idade: 30, cidade: 'Rio de Janeiro' },
    // { nome: 'Carlos', idade: 22, cidade: 'Belo Horizonte' });


    console.log(this.data);
    console.log(this.columnHeaders);
  }

  getResult(){
    let arrayResult = new Array();
    return arrayResult;
  }

  sortedItems(colunm: string) {

    if (colunm == this.colunm ) {
      if(this.ordenacao == "DESC"){
        this.data.sort((a, b) => (a[colunm] < b[colunm]) ? -1 : 1);
        this.ordenacao = "ASC";
        return
      }
      this.data.sort((a, b) => (a[colunm] > b[colunm]) ? -1 : 1);
      this.ordenacao = "DESC";
      return;
    }

    this.colunm = colunm;
    this.ordenacao = "ASC";
    this.data.sort((a, b) => (a[colunm] < b[colunm]) ? -1 : 1);




  }

}
