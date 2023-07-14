export class Feriado {

  _explicitType: string = 'web.Feriado';

	id: number;
	data: string;
	descricao: string;
	repeteAnualmente: string;
	idData: number;

  constructor(id?: number,
              data?: string,
              descricao?: string,
              repeteAnualmente?: string,
              idData?: number) {
    this.id = id  || 0;
    this.data = data || '';
    this.descricao = descricao || '';
    this.repeteAnualmente = repeteAnualmente || '';
    this.idData = idData || 0;
  }
}
