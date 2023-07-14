import { OrdemServico } from './ordem-servico';
export class Treinamento {

  _explicitType: string = 'web.Treinamento';

  static PLANEJADO: String = "P";
  static REALIZADO: String = "R";

  id: Number;
  fkIdInstituicao: Number;
  nomeInstituicao: String;
  fkIdSala: Number;
  fkCodcliCadcli: Number;
  nomeCliCadCli: String;
  descricao: String;
  fkIdInstrutor: Number;
  nomeInstrutor: String;
  cnpj: String;
  participantesTreinamento: String;
  moduloTreinamento: String;
  _datasTreinamento: String;
  ordemServico: OrdemServico;
  tipo: String;
  local: String;
  horaInicial: String;
  horaFinal: String;
  idParticipantesTreinamento: String;
  enviouEmail: String;
  idTreinamentoData: String;
  idUsuarioInstrutor: Number;

  participantes: Array<any> = new Array();
  instrutores: Array<any> = new Array();
  datas: Array<any> = new Array();
  modulos: Array<any> = new Array();

  constructor(id?: Number,
    fkIdInstituicao?: Number,
    nomeInstituicao?: String,
    fkIdSala?: Number,
    fkCodcliCadcli?: Number,
    nomeCliCadCli?: String,
    descricao?: String,
    fkIdInstrutor?: Number,
    nomeInstrutor?: String,
    cnpj?: String,
    participantesTreinamento?: String,
    moduloTreinamento?: String,
    _datasTreinamento?: String,
    ordemServico?: OrdemServico,
    tipo?: String,
    local?: String,
    horaInicial?: String,
    horaFinal?: String,
    idParticipantesTreinamento?: String,
    enviouEmail?: String,
    idTreinamentoData?: String,
    idUsuarioInstrutor?: Number,

    participantes?: Array<any>,
    instrutores?: Array<any>,
    datas?: Array<any>,
    modulos?: Array<any>) {

    this.id = id || 0;
    this.fkIdInstituicao = fkIdInstituicao || 0;
    this.nomeInstituicao = nomeInstituicao || '';
    this.fkIdSala = fkIdSala || 0;
    this.fkCodcliCadcli = fkCodcliCadcli || 0;
    this.nomeCliCadCli = nomeCliCadCli || '';
    this.descricao = descricao || '';
    this.fkIdInstrutor = fkIdInstrutor || 0;
    this.nomeInstrutor = nomeInstrutor || '';
    this.cnpj = cnpj || '';
    this.participantesTreinamento = participantesTreinamento || '';
    this.moduloTreinamento = moduloTreinamento || '';
    this._datasTreinamento = _datasTreinamento || '';
    this.ordemServico = ordemServico || new OrdemServico();
    this.tipo = tipo || '';
    this.local = local || '';
    this.horaInicial = horaInicial || '';
    this.horaFinal = horaFinal || '';
    this.idParticipantesTreinamento = idParticipantesTreinamento || '';
    this.enviouEmail = enviouEmail || '';
    this.idTreinamentoData = idTreinamentoData || '';
    this.idUsuarioInstrutor = idUsuarioInstrutor || 0;

    this.participantes = participantes || [];
    this.instrutores = instrutores || [];
    this.datas = datas || [];
    this.modulos = modulos || [];
  }

  static getInstance(): Treinamento {
    let treinamento = new Treinamento();

    return treinamento;
  }
}
