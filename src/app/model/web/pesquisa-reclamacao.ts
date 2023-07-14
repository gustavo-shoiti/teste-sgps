import { OrdemServico } from './ordem-servico';

export class PesquisaReclamacao {

  _explicitType: string = 'web.PesquisaReclamacao';

  id: Number;
  dataPesquisa: String;
  fkIdUsuario: Number;
  fkCodordSuptec: Number;
  contato: String;
  resposta1: String;
  resposta2: String;
  resposta3: String;
  resposta4: String;
  resposta5: String;
  resposta6: String;
  resposta7: String;
  nota: Number;

  constructor(
              id?: number,
              dataPesquisa?: String,
              fkIdUsuario?: number,
              fkCodordSuptec?: number,
              contato?: String,
              resposta1?: String,
              resposta2?: String,
              resposta3?: String,
              resposta4?: String,
              resposta5?: String,
              resposta6?: String,
              resposta7?: String,
              nota?: number,) {
      this.id = id || 0;
      this.dataPesquisa = dataPesquisa || '';
      this.fkIdUsuario = fkIdUsuario || 0;
      this.fkCodordSuptec = fkCodordSuptec || 0;
      this.contato = contato || '';
      this.resposta1 = resposta1 || '';
      this.resposta2 = resposta2 || '';
      this.resposta3 = resposta3 || '';
      this.resposta4 = resposta4 || '';
      this.resposta5 = resposta5 || '';
      this.resposta6 = resposta6 || '';
      this.resposta7 = resposta7 || '';
      this.nota = nota || 0;
  }
}
