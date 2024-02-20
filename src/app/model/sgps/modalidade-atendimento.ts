export class ModalidadeAtendimento {

  _explicitType: string = 'sgps.ModalidadeAtendimento';

  codigo: number;
  descricao: string;
  atendimento: string;
  observacao: string;


  constructor(codigo?: number,
              descricao?: string,
              atendimento?: string,
              observacao?: string,
              ) {
    this.codigo = codigo || 0;
    this.descricao = descricao || '';
    this.atendimento = atendimento || '';
    this.observacao = observacao || '';
  }
}
