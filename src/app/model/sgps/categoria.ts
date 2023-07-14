export class Categoria{
    _explicitType: String = 'sgps.Categoria';

    codgrupo: number;
    codigo: number;
    descricao: string;
    id: number;
    sr_recno: number;
    tempo: number;

  constructor(codgrupo?: number,
              codigo?: number,
              descricao?: string,
              id?: number,
              sr_recno?: number,
              tempo?: number) {
    this.codgrupo = codgrupo || 0;
    this.codigo = codigo || 0;
    this.descricao = descricao || '';
    this.id = id || 0;
    this.sr_recno = sr_recno || 0;
    this.tempo = tempo || 0;
  }
}