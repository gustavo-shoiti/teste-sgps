export class Adiope {

  _explicitType: string = 'sgps.Adiope';

  operadora: string;
  codscope: number;
  codsitef: number;
  conciliad: number;
  codsg: number;
  codcartdig: number;
  sr_recno: number;

  constructor(operadora?: string,
              codscope?: number,
              codsitef?: number,
              conciliad?: number,
              codsg?: number,
              codcartdig?: number,
              sr_recno?: number) {
    this.operadora = operadora || '';
    this.codscope = codscope || 0;
    this.codsitef = codsitef || 0;
    this.conciliad = conciliad || 0;
    this.codsg = codsg || 0;
    this.codcartdig = codcartdig || 0;
    this.sr_recno = sr_recno || 0;
  }

}
