export class TreinamentoData {
  _explicitType: string = 'web.TreinamentoData';

  id: Number;
  fkIdTreinamento: Number;
  data: String;
  horaInicial: String;
  horaFinal: String;
  duracao: String;
  enviouEmail: String;

  constructor(id?: Number,
    fkIdTreinamento?: Number,
    data?: String,
    horaInicial?: String,
    horaFinal?: String,
    duracao?: String,
    enviouEmail?: String) {

    this.id = id || 0;
    this.fkIdTreinamento = fkIdTreinamento || 0;
    this.data = data || '';
    this.horaInicial = horaInicial || '';
    this.horaFinal = horaFinal || '';
    this.duracao = duracao || '';
    this.enviouEmail = enviouEmail || '';
  }

  static getInstance(): TreinamentoData {
    let treinamentoData = new TreinamentoData();

    return treinamentoData;
  }
}
