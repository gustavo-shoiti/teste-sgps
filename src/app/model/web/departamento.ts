export class Departamento {

  _explicitType: string = 'web.Departamento';
  id: number;
  nome: string;
  dataInativacao: string;
  ativo: string;
  substituiAgendamento: string;

  constructor(id?: number,
              nome?: string,
              dataInativacao?: string,
              ativo?: string,
              substituiAgendamento?: string) {
    this.id = id || 0;
    this.nome = nome || '';
    this.dataInativacao = dataInativacao || '';
    this.ativo = ativo || '';
    this.substituiAgendamento = substituiAgendamento || '';
  }
}
