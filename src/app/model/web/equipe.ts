import { Proatp } from '../sgps/proatp';
import { Projeto } from './projeto';
import { Parametro } from './parametro';

export class Equipe {

  _explicitType: string = 'web.Equipe';

  static POSSUI_PROJETO: string = "N";
  static SEM_PROJETO: string = "S";
  static EQUIPE_DESENVOLVIMENTO: string = "D";
  static EQUIPE_QUALIDADE: string = "Q";

  id: number;
  fkIdTicket: number;
  diretrizDev: string;
  medicaoAnalise: string;
  planoGerencia: string;
  descricao: string;
  status: string;
  descricaoStatus: string;
  criterioAceite: string;
  criterioSelecao: string;
  codTecnicoPreTeste: number;
  codTecnicoSizing: number;
  codTecnicoBacklog: number;
  codSituacaoPreTeste: number;
  fkIdWebProjeto: number;
  produtos: Proatp;
  projetoAtivo: Projeto;
  semProjeto: boolean;
  informarAlteracaoDeOutraEquipe: boolean;
  oQueFoiBom: string;
  assuntosGeraisEncerramentoProjeto: string;
  assuntosGeraisReuniaoMensal: string;
  fkIdWebDepartamento: number;
  fkCodSituacaoProjeto: number;
  fkCodSituacaoSprint: number;
  fkCodSituacaoDesenvolvimento: number;
  tipoEquipe: string;
  selected: boolean;
  selectedConsideraIndicadores: boolean;
  idEquipeTrello: string;
  parametros: Parametro[];

  constructor(id?: number, 
    fkIdTicket?: number, 
    diretrizDev?: string, 
    medicaoAnalise?: string, 
    planoGerencia?: string, 
    descricao?: string, 
    status?: string, 
    descricaoStatus?: string, 
    criterioAceite?: string, 
    criterioSelecao?: string, 
    codTecnicoPreTeste?: number, 
    codTecnicoSizing?: number, 
    codTecnicoBacklog?: number, 
    codSituacaoPreTeste?: number, 
    fkIdWebProjeto?: number, 
    produtos?: Proatp, 
    projetoAtivo?: Projeto, 
    semProjeto?: boolean, 
    informarAlteracaoDeOutraEquipe?: boolean, 
    oQueFoiBom?: string, 
    assuntosGeraisEncerramentoProjeto?: string, 
    assuntosGeraisReuniaoMensal?: string, 
    fkIdWebDepartamento?: number, 
    fkCodSituacaoProjeto?: number, 
    fkCodSituacaoSprint?: number, 
    fkCodSituacaoDesenvolvimento?: number, 
    tipoEquipe?: string, 
    selected?: boolean, 
    selectedConsideraIndicadores?: boolean, 
    idEquipeTrello?: string, 
    parametros?: Parametro[]) {
    this.id = id || 0;
    this.fkIdTicket = fkIdTicket || 0;
    this.diretrizDev = diretrizDev || '';
    this.medicaoAnalise = medicaoAnalise || '';
    this.planoGerencia = planoGerencia || '';
    this.descricao = descricao || '';
    this.status = status || '';
    this.descricaoStatus = descricaoStatus || '';
    this.criterioAceite = criterioAceite || '';
    this.criterioSelecao = criterioSelecao || '';
    this.codTecnicoPreTeste = codTecnicoPreTeste || 0;
    this.codTecnicoSizing = codTecnicoSizing || 0;
    this.codTecnicoBacklog = codTecnicoBacklog || 0;
    this.codSituacaoPreTeste = codSituacaoPreTeste || 0;
    this.fkIdWebProjeto = fkIdWebProjeto || 0;
    this.produtos = produtos || new Proatp();
    this.projetoAtivo = projetoAtivo || new Projeto();
    this.semProjeto = semProjeto || false;
    this.informarAlteracaoDeOutraEquipe = informarAlteracaoDeOutraEquipe || false;
    this.oQueFoiBom = oQueFoiBom || '';
    this.assuntosGeraisEncerramentoProjeto = assuntosGeraisEncerramentoProjeto || '';
    this.assuntosGeraisReuniaoMensal = assuntosGeraisReuniaoMensal || '';
    this.fkIdWebDepartamento = fkIdWebDepartamento || 0;
    this.fkCodSituacaoProjeto = fkCodSituacaoProjeto || 0;
    this.fkCodSituacaoSprint = fkCodSituacaoSprint || 0;
    this.fkCodSituacaoDesenvolvimento = fkCodSituacaoDesenvolvimento || 0;
    this.tipoEquipe = tipoEquipe || '';
    this.selected = selected || false;
    this.selectedConsideraIndicadores = selectedConsideraIndicadores || false;
    this.idEquipeTrello = idEquipeTrello || '';
    this.parametros = parametros || [];

  }

  Equipe(equipe: Object = new Object) {
    this.id = 0;
    this.fkIdWebProjeto = 0;
  }
}
