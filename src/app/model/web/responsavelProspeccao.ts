export class ResponsavelProspeccao {

  _explicitType: string = 'web.ResponsavelProspeccao';

  id: Number;
	fkIdWebProspeccao: Number;
	nome: String;
	cpf: String;
	rg: String;
	funcao: String;
	estadoCivil: String;

  constructor(id?: Number,
              fkIdWebProspeccao?: Number,
              nome?: String,
              cpf?: String,
              rg?: String,
              funcao?: String,
              estadoCivil?: String,
              ) {
    this.id= id || 0;
    this.fkIdWebProspeccao= fkIdWebProspeccao || 0;
    this.nome= nome || '';
    this.cpf= cpf || '';
    this.rg= rg || '';
    this.funcao= funcao || '';
    this.estadoCivil= estadoCivil || '';
  }
}
