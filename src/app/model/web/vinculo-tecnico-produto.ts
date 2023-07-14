import { Equipe } from "./equipe";

export class VinculoTecnicoProduto {

  _explicitType: string = 'web.VinculoTecnicoProduto';

  id: number;
  codEquipe: number;
  codProduto: number;
  codTecnicoPreteste: number;
  codTecnicoSizing: number;
  codTecnicoBacklog: number;
  equipe: string;
  produto: string;
  tecnicoPreteste: string;
  tecnicoSizing: string;
  tecnicoBacklog: string;

  constructor(id?: number,
              codEquipe?: number,
              codProduto?: number,
              codTecnicoPreteste?: number,
              codTecnicoSizing?: number,
              codTecnicoBacklog?: number,
              equipe?: string,
              produto?: string,
              tecnicoPreteste?: string,
              tecnicoSizing?: string,
              tecnicoBacklog?: string){
    this.id = id || 0;
    this.codEquipe = codEquipe || 0;
    this.codProduto = codProduto || 0;
    this.codTecnicoPreteste = codTecnicoPreteste || 0;
    this.codTecnicoSizing = codTecnicoSizing || 0;
    this.codTecnicoBacklog = codTecnicoBacklog || 0;
    this.equipe = equipe || '';
    this.produto = produto || '';
    this.tecnicoPreteste = tecnicoPreteste || '';
    this.tecnicoSizing = tecnicoSizing || '';
    this.tecnicoBacklog = tecnicoBacklog || '';
              
  }
 vinculoTecnicoProduto(){
  this.id = 0;
}
}
