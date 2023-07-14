export class PesquisaUsoSistema {

  _explicitType: string = 'web.PesquisaUsoSistema';
  
  id: number;
	fkIdUsoSisCabecalho: number;
	fkIdGrupoPesquisa: number;
	arrayQuestao: Array<any>;
	arrayResposta: Array<any>;
	arrayInteresse: Array<any>;
	arrayObservacao: Array<any>;
	
	questao: string;
	resposta: string;
	interesse: string;
	observacao: string;

  constructor (
              id?: number,
              fkIdUsoSisCabecalho?: number,
              fkIdGrupoPesquisa?: number,
              arrayQuestao?: Array<any>,
              arrayResposta?: Array<any>,
              arrayInteresse?: Array<any>,
              arrayObservacao?: Array<any>,
              questao?: string,
              resposta?: string,
              interesse?: string,
              observacao?: string
  ) {
    this.id = id || 0;
    this.fkIdUsoSisCabecalho = fkIdUsoSisCabecalho || 0;
    this.fkIdGrupoPesquisa = fkIdGrupoPesquisa || 0;
    this.arrayQuestao = arrayQuestao || [];
    this.arrayResposta = arrayResposta || [];
    this.arrayInteresse = arrayInteresse || [];
    this.arrayObservacao = arrayObservacao || [];
    this.questao = questao || '';
    this.resposta = resposta || '';
    this.interesse = interesse || '';
    this.observacao = observacao || '';
  }
}
