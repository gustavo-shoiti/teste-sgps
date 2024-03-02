import { ControleVisitaRespostas } from './controle-visita-respostas';
export class ControleVisita {

  _explicitType: string = 'web.ControleVisita';

  id: number;
  cpfCnpj: string;
  tipoVisita: number;
  dataCadastro: string;
  dataVisita: string;
  fkIdUsuario: number;
  contato: string;
  assunto: string;
  descricao: string;
  fkIdFilial: number;
  horarioDeslocamentoInicial: string;
  horarioInicio: string;
  horarioFinal: string;
  horarioDeslocamentoFinal: string;
  tarefas: string;
  pendencias: string;
  dataProximaVisita: string;
  email: string;
  fkIdOrdemServico: number;
  impresaoCheck: Boolean;
  //Campos da tabela tipovisita
  nomeTipoVisita: string;
  pesquisaSatisfacao: string;
  //Campos da tabela webUsuario
  nomeUsuario: string;
  //Campos da tabela webEmpresa
  nomeEmpresa: string;
  nomeResponsavel: string;
  //Campos da tabela cadcli
  codigoCliente: number;
  emailCliente: string;
  foneCliente: string;
  razaoSocialCliente: string;
  nomeFantasiaCliente: string;
  //Campos da tabela tipcli
  parceiro: string;
  codParceiro: number;
  //Campos da tabela webPesquisaControleVisita
  idPesquisa: number;

  intervaloInicio: string;
  intervaloFim: string;
  //Ultilizado para salvar um agendamentoTecnico quando salva um novo controle de visita
  agendamentoTecnico?: Array<any>;
  //Utilizado na aba checklist
  checklistPerguntas: Array<any>;
  checklistRespostas: ControleVisitaRespostas[];

  constructor(id?: number,
    cpfCnpj?: string,
    tipoVisita?: number,
    dataCadastro?: string,
    dataVisita?: string,
    fkIdUsuario?: number,
    contato?: string,
    assunto?: string,
    descricao?: string,
    fkIdFilial?: number,
    horarioDeslocamentoInicial?: string,
    horarioInicio?: string,
    horarioFinal?: string,
    horarioDeslocamentoFinal?: string,
    tarefas?: string,
    pendencias?: string,
    dataProximaVisita?: string,
    email?: string,
    fkIdOrdemServico?: number,
    impresaoCheck?: Boolean,
    nomeTipoVisita?: string,
    pesquisaSatisfacao?: string,
    nomeUsuario?: string,
    nomeEmpresa?: string,
    nomeResponsavel?: string,
    codigoCliente?: number,
    emailCliente?: string,
    foneCliente?: string,
    razaoSocialCliente?: string,
    nomeFantasiaCliente?: string,
    parceiro?: string,
    codParceiro?: number,
    idPesquisa?: number,
    intervaloInicio?: string,
    intervaloFim?: string,
    agendamentoTecnico?: Array<any>,
    checklistPerguntas?: Array<any>,
    checklistRespostas: ControleVisitaRespostas[] = []) {

    this.id = id || 0;
      this.cpfCnpj = cpfCnpj || '';
      this.tipoVisita = tipoVisita || 0;
      this.dataCadastro = dataCadastro || '';
      this.dataVisita = dataVisita || '';
      this.fkIdUsuario = fkIdUsuario || 0;
      this.contato = contato || '';
      this.assunto = assunto || '';
      this.descricao = descricao || '';
      this.fkIdFilial = fkIdFilial || 0;
      this.horarioDeslocamentoInicial = horarioDeslocamentoInicial || '';
      this.horarioInicio = horarioInicio || '';
      this.horarioFinal = horarioFinal || '';
      this.horarioDeslocamentoFinal = horarioDeslocamentoFinal || '';
      this.tarefas = tarefas || '';
      this.pendencias = pendencias || '';
      this.dataProximaVisita = dataProximaVisita || '';
      this.email = email || '';
      this.fkIdOrdemServico = fkIdOrdemServico || 0;
      this.impresaoCheck = impresaoCheck || false;
      this.nomeTipoVisita = nomeTipoVisita || '';
      this.pesquisaSatisfacao = pesquisaSatisfacao || '';
      this.nomeUsuario = nomeUsuario || '';
      this.nomeEmpresa = nomeEmpresa || '';
      this.nomeResponsavel = nomeResponsavel || '';
      this.codigoCliente = codigoCliente || 0;
      this.emailCliente = emailCliente || '';
      this.foneCliente = foneCliente || '';
      this.razaoSocialCliente = razaoSocialCliente || '';
      this.nomeFantasiaCliente = nomeFantasiaCliente || '';
      this.parceiro = parceiro || '';
      this.codParceiro = codParceiro || 0;
      this.idPesquisa = idPesquisa || 0;
      this.intervaloInicio = intervaloInicio || '';
      this.intervaloFim = intervaloFim || '';
      this.agendamentoTecnico = agendamentoTecnico || [];
      this.checklistPerguntas = checklistPerguntas || [];
      this.checklistRespostas = checklistRespostas || [];
  }

  static getInstance(): ControleVisita {
    let controleVisita = new ControleVisita();

    return controleVisita;
  }

}
