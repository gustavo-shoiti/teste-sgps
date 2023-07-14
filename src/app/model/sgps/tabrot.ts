export class Tabrot {

  _explicitType: string = 'sgps.Tabrot';

  codrota: number;
  descrota: string;
  diasrota: string;
  sr_recno: number;

  constructor(codrota?: number,
              descrota?: string,
              diasrota?: string,
              sr_recno?: number) {
    this.codrota = codrota || 0;
    this.descrota = descrota || '';
    this.diasrota = diasrota || '';
    this.sr_recno = sr_recno || 0;
  }
}
