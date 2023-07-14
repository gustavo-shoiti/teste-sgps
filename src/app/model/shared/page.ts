export class Page {

  pagina: number;
  limit: number;
  totalPagina: number;
  numIni: number;
  numFim: number;
  numReg: number;

  constructor(pagina?: number,
              limit?: number,
              totalPagina?: number,
              numIni?: number,
              numFim?: number,
              numReg?: number) {
      this.pagina = pagina || 0;
      this.limit = limit || 0;
      this.totalPagina = totalPagina || 0;
      this.numIni = numIni || 0;
      this.numFim = numFim || 0;
      this.numReg = numReg || 0;
  }
}
