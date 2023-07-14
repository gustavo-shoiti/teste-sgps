export class CadastroEquipamento {

  _explicitType: string = 'web.CadastroEquipamento';
  id: number;
  tipo: string;
  modelo: string;
  marca: string;
  descricao: string;
  status: string;
  idTipo: string;

  constructor(id?: number,
    tipo?: string,
    modelo?: string,
    marca?: string,
    descricao?: string,
    status?: string,
    idTipo?: string
  ) {
    this.id = id || 0;
    this.tipo = tipo || '';
    this.modelo = modelo || '';
    this.marca = marca || '';
    this.descricao = descricao || '';
    this.status = status || '';
    this.idTipo = idTipo || '';
  }
}
