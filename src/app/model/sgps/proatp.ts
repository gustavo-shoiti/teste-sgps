export class Proatp {

  _explicitType: string = 'sgps.Proatp';

  codigo: number;
  id: number;
  descricao: string;
  previmplan: number;
  sr_recno: number;
  idEquipeProduto: number;
  selected: boolean;
  check: boolean;

  constructor(codigo?: number,
              id?: number,
              descricao?: string,
              previmplan?: number,
              sr_recno?: number,
              idEquipeProduto?: number,
              selected?: boolean,
              check?: boolean) {
    this.codigo = codigo || 0;
    this.id = id || 0;
    this.descricao = descricao || '';
    this.previmplan = previmplan || 0;
    this.sr_recno = sr_recno || 0;
    this.idEquipeProduto = idEquipeProduto || 0;
    this.selected = selected || false;
    this.check = check || false;
  }
}
