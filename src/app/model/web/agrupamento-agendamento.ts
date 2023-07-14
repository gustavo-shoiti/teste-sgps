export class AgrupamentoAgendamento {

  _explicitType: string = 'web.AgrupamentoAgendamento';
  id: number;
  nome: string;

  constructor(id?: number,
              nome?: string) {
    this.id = id;
    this.nome = nome;
  }
}
