export class VinculoEmpresaParceira {

  _explicitType: string = 'web.VinculoEmpresaParceira';

  id: number;
  fkIdProdutoRJK: number;
  fkIdProdutoSG: number;
  fkIdModuloSG: number;
  produtoRJK: string;
  produtoSG: string;
  moduloSG: string

  constructor(id?: number,
              fkIdProdutoRJK?: number,
              fkIdProdutoSG?: number,
              fkIdModuloSG?: number,
              produtoRJK?: string,
              produtoSG?: string,
              moduloSG?: string
              ) {
    this.id = id || 0;
    this.fkIdProdutoRJK = fkIdProdutoRJK || 0;
    this.fkIdProdutoSG = fkIdProdutoSG || 0;
    this.fkIdModuloSG = fkIdModuloSG || 0;
    this.produtoRJK = produtoRJK || '';
    this.produtoSG = produtoSG || '';
    this.moduloSG = moduloSG || '';
  }
}
