export class Lead {

  _explicitType: string = 'web.Lead';

  id: number;
  fkIdAgenteLead: number;
  fkIdProdutoSite: number;
  fkIdCidade: number;
  fkIdEstado: number;
  dataLead: string;
  nomeFantasia: string;
  contato: string;
  telefone: string;
  email: string;
  segmento: string;
  sistemaAtual: string;
  inicioChamada: string;
  duracaoChamada: string;
  contatoNaoConcluido: boolean;
  fkIdGridPrimeiraObjecao: number;
  fkIdGridResultadoLigacao: number;
  fkIdGridNaoInteressado: number;
  dataRetorno: string;
  horaInicioRetorno: string;
  horaFimRetorno: string;
  fkIdAgenteRetorno: number;
  fkIdTipoAgendamentoTecnicoRetorno: number;
  dataVisita: string;
  horaInicioVisita: string;
  horaFimVisita: string;
  cepVisita: number;
  enderecoVisita: string;
  numeroVisita: string;
  complementoVisita: string;
  fkIdEstadoVisita: number;
  fkIdCidadeVisita: number;
  fkIdAgenteVisita: number;
  pontoReferenciaVisita: string;
  fkIdTipoAgendamentoTecnicoVisita: number

  statusProspeccaoComercial: number;

  /*Atributos da tabela webUsuario*/
  nomeAgente: string;
  /*Atributos da tabela tabmun*/
  nomeCidade: string;
  nomeEstado: string;
  /*Atributos da tabela webProdutoSite*/
  descricaoProdutoSite: string;
  /*Atributos da tabela webLeadPrimeiraObjecao*/
  descricaoPrimeiraObjecao: string;
  /*Atributos da tabela webLeadResultadoLigacao*/
  descricaoResultadoLigacao: string;

  constructor (
    id?: number,
    fkIdAgenteLead?: number,
    fkIdProdutoSite?: number,
    fkIdCidade?: number,
    fkIdEstado?: number,
    dataLead?: string,
    nomeFantasia?: string,
    contato?: string,
    telefone?: string,
    email?: string,
    segmento?: string,
    sistemaAtual?: string,
    inicioChamada?: string,
    duracaoChamada?: string,
    contatoNaoConcluido?: boolean,
    fkIdGridPrimeiraObjecao?: number,
    fkIdGridResultadoLigacao?: number,
    fkIdGridNaoInteressado?: number,
    dataRetorno?: string,
    horaInicioRetorno?: string,
    horaFimRetorno?: string,
    fkIdAgenteRetorno?: number,
    fkIdTipoAgendamentoTecnicoRetorno?: number,
    dataVisita?: string,
    horaInicioVisita?: string,
    horaFimVisita?: string,
    cepVisita?: number,
    enderecoVisita?: string,
    numeroVisita?: string,
    complementoVisita?: string,
    fkIdEstadoVisita?: number,
    fkIdCidadeVisita?: number,
    fkIdAgenteVisita?: number,
    pontoReferenciaVisita?: string,
    fkIdTipoAgendamentoTecnicoVisita?: number,
    statusProspeccaoComercial?: number,
    nomeAgente?: string,
    nomeCidade?: string,
    nomeEstado?: string,
    descricaoProdutoSite?: string,
    descricaoPrimeiraObjecao?: string,
    descricaoResultadoLigacao?: string
  ) {
    this.id = id || 0;
    this.fkIdAgenteLead = fkIdAgenteLead || 0;
    this.fkIdProdutoSite = fkIdProdutoSite || 0;
    this.fkIdCidade = fkIdCidade || 0;
    this.fkIdEstado = fkIdEstado || 0;
    this.dataLead = dataLead || '';
    this.nomeFantasia = nomeFantasia || '';
    this.contato = contato || '';
    this.telefone = telefone || '';
    this.email = email || '';
    this.segmento = segmento || '';
    this.sistemaAtual = sistemaAtual || '';
    this.inicioChamada = inicioChamada || '';
    this.duracaoChamada = duracaoChamada || '';
    this.contatoNaoConcluido = contatoNaoConcluido || false;
    this.fkIdGridPrimeiraObjecao = fkIdGridPrimeiraObjecao || 0;
    this.fkIdGridResultadoLigacao = fkIdGridResultadoLigacao || 0;
    this.fkIdGridNaoInteressado = fkIdGridNaoInteressado || 0;
    this.dataRetorno = dataRetorno || '';
    this.horaInicioRetorno = horaInicioRetorno || '';
    this.horaFimRetorno = horaFimRetorno || '';
    this.fkIdAgenteRetorno = fkIdAgenteRetorno || 0;
    this.fkIdTipoAgendamentoTecnicoRetorno = fkIdTipoAgendamentoTecnicoRetorno || 0;
    this.dataVisita = dataVisita || '';
    this.horaInicioVisita = horaInicioVisita || '';
    this.horaFimVisita = horaFimVisita || '';
    this.cepVisita = cepVisita || 0;
    this.enderecoVisita = enderecoVisita || '';
    this.numeroVisita = numeroVisita || '';
    this.complementoVisita = complementoVisita || '';
    this.fkIdEstadoVisita = fkIdEstadoVisita || 0;
    this.fkIdCidadeVisita = fkIdCidadeVisita || 0;
    this.fkIdAgenteVisita = fkIdAgenteVisita || 0;
    this.pontoReferenciaVisita = pontoReferenciaVisita || '';
    this.fkIdTipoAgendamentoTecnicoVisita = fkIdTipoAgendamentoTecnicoVisita || 0;
    this.statusProspeccaoComercial = statusProspeccaoComercial || 0;
    this.nomeAgente = nomeAgente || '';
    this.nomeCidade = nomeCidade || '';
    this.nomeEstado = nomeEstado || '';
    this.descricaoProdutoSite = descricaoProdutoSite || '';
    this.descricaoPrimeiraObjecao = descricaoPrimeiraObjecao || '';
    this.descricaoResultadoLigacao = descricaoResultadoLigacao || '';
  }
}
