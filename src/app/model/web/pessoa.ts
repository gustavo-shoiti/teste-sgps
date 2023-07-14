export class Pessoa {

  _explicitType: string = 'web.Pessoa'

  id: number;
  fkcodclicadcli: number;
  nomefanCadcli: string;
  nome: string;
  email: string;
  cargo: string;
  fkIdUsuario: number;
  fkIdVendedor: number;
  departamento: string;
  presenca: string;

  constructor(id?: number,
              fkcodclicadcli?: number,
              nomefanCadcli?: string,
              nome?: string,
              email?: string,
              cargo?: string,
              fkIdUsuario?: number,
              fkIdVendedor?: number,
              departamento?: string,
              presenca?: string) {
    this.id = id || 0;
    this.fkcodclicadcli = fkcodclicadcli || 0;
    this.nomefanCadcli = nomefanCadcli || '';
    this.nome = nome || '';
    this.email = email || '';
    this.cargo = cargo || '';
    this.fkIdUsuario = fkIdUsuario || 0;
    this.fkIdVendedor = fkIdVendedor || 0;
    this.departamento = departamento || '';
    this.presenca = presenca || '';
  }

}
