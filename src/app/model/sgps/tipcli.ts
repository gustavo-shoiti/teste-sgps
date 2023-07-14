export class Tipcli {

  _explicitType: string = 'sgps.Tipcli';

  codtipo: number;
  desctipo: string;
  qtde: number;
  codcli: number;
  uf: string;
  codCidade: number;
  sr_recno: number;
  check: boolean;

  constructor(codtipo?: number,
              desctipo?: string,
              qtde?: number,
              codcli?: number,
              uf?: string,
              codCidade?: number,
              sr_recno?: number,
              check?: boolean) {
    this.codtipo = codtipo || 0;
    this.desctipo = desctipo || '';
    this.qtde = qtde || 0;
    this.codcli = codcli || 0;
    this.uf = uf || '';
    this.codCidade = codCidade || 0;
    this.sr_recno = sr_recno || 0;
    this.check = check || false;
  }
}
