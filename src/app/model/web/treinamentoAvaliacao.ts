export class TreinamentoAvaliacao {

  _explicitType: string = 'web.TreinamentoAvaliacao';

  id: Number;
  fkIdTreinamento: Number;
  fkIdParticipante: Number;
  avaliacaoAntesTreinamento: String;
  antesTreinamento: String;
  avaliacaoDepoisTreinamento: String;
  depoisTreinamento: String;
  conhecimentoInstrutor: String;
  didaticaInstrutor: String;
  apostila: String;
  manual: String;
  video: String;
  ambienteTreinamento: String;
  recadoConsideracao: String;
  fkIdUsuario: Number;

  constructor(
    id?: Number,
    fkIdTreinamento?: Number,
    fkIdParticipante?: Number,
    avaliacaoAntesTreinamento?: String,
    antesTreinamento?: String,
    avaliacaoDepoisTreinamento?: String,
    depoisTreinamento?: String,
    conhecimentoInstrutor?: String,
    didaticaInstrutor?: String,
    apostila?: String,
    manual?: String,
    video?: String,
    ambienteTreinamento?: String,
    recadoConsideracao?: String,
    fkIdUsuario?: Number
  ) {
    this.id = id || 0;
    this.fkIdTreinamento = fkIdTreinamento || 0;
    this.fkIdParticipante = fkIdParticipante || 0;
    this.avaliacaoAntesTreinamento = avaliacaoAntesTreinamento || '';
    this.antesTreinamento = antesTreinamento || '';
    this.avaliacaoDepoisTreinamento = avaliacaoDepoisTreinamento || '';
    this.depoisTreinamento = depoisTreinamento || '';
    this.conhecimentoInstrutor = conhecimentoInstrutor || '';
    this.didaticaInstrutor = didaticaInstrutor || '';
    this.apostila = apostila || '';
    this.manual = manual || '';
    this.video = video || '';
    this.ambienteTreinamento = ambienteTreinamento || '';
    this.recadoConsideracao = recadoConsideracao || '';
    this.fkIdUsuario = fkIdUsuario || 0;
  }

  static getInstance(): TreinamentoAvaliacao {
    let treinamentoAvaliacao = new TreinamentoAvaliacao();
    return treinamentoAvaliacao;
  }

  isNovo(): boolean {
    return this.id === 0;
  }

  getId(): Number {
    return this.id;
  }

  setId(id: Number): void {
    this.id = id;
  }

  getFkIdTreinamento(): Number {
    return this.fkIdTreinamento;
  }

  setFkIdTreinamento(fkIdTreinamento: Number): void {
    this.fkIdTreinamento = fkIdTreinamento;
  }

  getFkIdParticipante(): Number {
    return this.fkIdParticipante;
  }

  setFkIdParticipante(fkIdParticipante: Number): void {
    this.fkIdParticipante = fkIdParticipante;
  }

  getAvaliacaoAntesTreinamento(): String {
    return this.avaliacaoAntesTreinamento;
  }

  setAvaliacaoAntesTreinamento(avaliacaoAntesTreinamento: String): void {
    this.avaliacaoAntesTreinamento = avaliacaoAntesTreinamento;
  }

  getAvaliacaoDepoisTreinamento(): String {
    return this.avaliacaoDepoisTreinamento;
  }

  setAvaliacaoDepoisTreinamento(avaliacaoDepoisTreinamento: String): void {
    this.avaliacaoDepoisTreinamento = avaliacaoDepoisTreinamento;
  }

  getAntesTreinamento(): String {
    return this.antesTreinamento;
  }

  setAntesTreinamento(antesTreinamento: String): void {
    this.antesTreinamento = antesTreinamento;
  }

  getDepoisTreinamento(): String {
    return this.depoisTreinamento;
  }

  setDepoisTreinamento(depoisTreinamento: String): void {
    this.depoisTreinamento = depoisTreinamento;
  }

  getConhecimentoInstrutor(): String {
    return this.conhecimentoInstrutor;
  }

  setConhecimentoInstrutor(conhecimentoInstrutor: String): void {
    this.conhecimentoInstrutor = conhecimentoInstrutor;
  }

  getDidaticaInstrutor(): String {
    return this.didaticaInstrutor;
  }

  setDidaticaInstrutor(didaticaInstrutor: String): void {
    this.didaticaInstrutor = didaticaInstrutor;
  }

  getApostila(): String {
    return this.apostila;
  }

  setApostila(apostila: String): void {
    this.apostila = apostila;
  }

  getManual(): String {
    return this.manual;
  }

  setManual(manual: String): void {
    this.manual = manual;
  }

  getVideo(): String {
    return this.video;
  }

  setVideo(video: String): void {
    this.video = video;
  }

  getAmbienteTreinamento(): String {
    return this.ambienteTreinamento;
  }

  setAmbienteTreinamento(ambienteTreinamento: String): void {
    this.ambienteTreinamento = ambienteTreinamento;
  }

  getRecadoConsideracao(): String {
    return this.recadoConsideracao;
  }

  setRecadoConsideracao(recadoConsideracao: String): void {
    this.recadoConsideracao = recadoConsideracao;
  }

  getFkIdUsuario(): Number {
    return this.fkIdUsuario;
  }

  setFkIdUsuario(fkIdUsuario: Number): void {
    this.fkIdUsuario = fkIdUsuario;
  }

}