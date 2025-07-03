export class AgrupamentoAgendamento {

  _explicitType: string = 'web.AgrupamentoAgendamento';
  id: number | undefined;
  nome: string | undefined;

  constructor(id?: number,
              nome?: string) {
    this.id = id;
    this.nome = nome;
  }
}
