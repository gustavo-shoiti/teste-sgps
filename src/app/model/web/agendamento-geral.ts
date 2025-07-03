import {AtividadeGeral} from './atividade-geral';

export class AgendamentoGeral {

  _explicitType: string = 'web.AgendamentoGeral';

  static PLANEJADO: string = "P";
  static REALIZADO: string = "R";
  static CONSIDERA_PRODUTIVIDADE: string = "S";
  static NAO_CONSIDERA_PRODUTIVIDADE: string = "N";

  id: number;
  fkIdTecnico: number;
  fkIdWebUsuario: number;
  ticket: number;
  tipo: string;
  descricao: string;
  tempo: number;
  fkIdControleVisita: number;
  fkIdProspeccao: number;
  nomeFantasiaCadCli: string;
  nomeFantasiaProspeccao: string;
  ultimaAlteracao: string;
  agendadoPor: string;
  consideraProdutividade: string;
  sprint: number;
  consideraIndicadores: boolean;
  dataInicio: string;
  dataFim: string | null;
  horaInicio: string;
  horaFim: string;
  intervaloInicio: string;
  intervaloFim: string;
  diasSemana : any[] | null;
  qtdeAgendamentosCriados: number;
  eDeslocamento:boolean;
  mensagemErro: string;
  cidadeEstado: string;
  fkIdWebEquipe: number;
  fkCodcliCadcli: number;
  codigoCliente: number;
  cliente: string;
  fkIdWebProjeto: number;
  nomeProjeto: string;
  atividadeGeral: AtividadeGeral | null;
  fkIdWebAtividadeGeral: number;
  nomeAtividadeGeral: string;
  tecnico: string;
  nomeUsuario: string;
  funcaoUsuario: string;
  linkFuncao: string;
  curriculoUsuario: string;
  horasSprint1: number;
  horasSprint2: number;
  horasSprint3: number;
  horasSprint4: number;
  horasTotal: number;
  tempoEmMinuto: number;
  textoTooltip: string;


  constructor(id?: number,
              fkIdTecnico?: number,
              fkIdWebUsuario?: number,
              ticket?: number,
              tipo?: string,
              descricao?: string,
              tempo?: number,
              fkIdControleVisita?: number,
              fkIdProspeccao?: number,
              nomeFantasiaCadCli?: string,
              nomeFantasiaProspeccao?: string,
              ultimaAlteracao?: string,
              agendadoPor?: string,
              consideraProdutividade?: string,
              sprint?: number,
              consideraIndicadores?: boolean,
              dataInicio?: string,
              dataFim?: string | null,
              horaInicio?: string,
              horaFim?: string,
              intervaloInicio?: string,
              intervaloFim?: string,
              diasSemana?: any[] | null,
              qtdeAgendamentosCriados?: number,
              eDeslocamento?: boolean,
              mensagemErro?: string,
              cidadeEstado?: string,
              fkIdWebEquipe?: number,
              fkCodcliCadcli?: number,
              codigoCliente?: number,
              cliente?: string,
              fkIdWebProjeto?: number,
              nomeProjeto?: string,
              atividadeGeral?: AtividadeGeral | null,
              fkIdWebAtividadeGeral?: number,
              nomeAtividadeGeral?: string,
              tecnico?: string,
              nomeUsuario?: string,
              funcaoUsuario?: string,
              linkFuncao?: string,
              curriculoUsuario?: string,
              horasSprint1?: number,
              horasSprint2?: number,
              horasSprint3?: number,
              horasSprint4?: number,
              horasTotal?: number,
              tempoEmMinuto?: number,
              textoTooltip?: string) {
    this.id = id || 0;
    this.fkIdTecnico = fkIdTecnico || 0;
    this.fkIdWebUsuario = fkIdWebUsuario || 0;
    this.ticket = ticket || 0;
    this.tipo = tipo || '';
    this.descricao = descricao || '';
    this.tempo = tempo || 0;
    this.fkIdControleVisita = fkIdControleVisita || 0;
    this.fkIdProspeccao = fkIdProspeccao || 0;
    this.nomeFantasiaCadCli = nomeFantasiaCadCli || '';
    this.nomeFantasiaProspeccao = nomeFantasiaProspeccao || '';
    this.ultimaAlteracao = ultimaAlteracao || '';
    this.agendadoPor = agendadoPor || '';
    this.consideraProdutividade = consideraProdutividade || '';
    this.sprint = sprint || 0;
    this.consideraIndicadores = consideraIndicadores || false;
    this.dataInicio = dataInicio || '';
    this.dataFim = dataFim || null || '';
    this.horaInicio = horaInicio || '';
    this.horaFim = horaFim || '';
    this.intervaloInicio = intervaloInicio || '';
    this.intervaloFim = intervaloFim || '';
    this.diasSemana = diasSemana || [] || null;
    this.qtdeAgendamentosCriados = qtdeAgendamentosCriados || 0;
    this.eDeslocamento = eDeslocamento || false;
    this.mensagemErro = mensagemErro || '';
    this.cidadeEstado = cidadeEstado || '';
    this.fkIdWebEquipe = fkIdWebEquipe || 0;
    this.fkCodcliCadcli = fkCodcliCadcli || 0;
    this.codigoCliente = codigoCliente || 0;
    this.cliente = cliente || '';
    this.fkIdWebProjeto = fkIdWebProjeto || 0;
    this.nomeProjeto = nomeProjeto || '';
    this.atividadeGeral = atividadeGeral || null;
    this.fkIdWebAtividadeGeral = fkIdWebAtividadeGeral || 0;
    this.nomeAtividadeGeral = nomeAtividadeGeral || '';
    this.tecnico = tecnico || '';
    this.nomeUsuario = nomeUsuario || '';
    this.funcaoUsuario = funcaoUsuario || '';
    this.linkFuncao = linkFuncao || '';
    this.curriculoUsuario = curriculoUsuario || '';
    this.horasSprint1 = horasSprint1 || 0;
    this.horasSprint2 = horasSprint2 || 0;
    this.horasSprint3 = horasSprint3 || 0;
    this.horasSprint4 = horasSprint4 || 0;
    this.horasTotal = horasTotal || 0;
    this.tempoEmMinuto = tempoEmMinuto || 0;
    this.textoTooltip = textoTooltip || '';

  }

}
