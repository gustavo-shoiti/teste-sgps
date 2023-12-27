import {Departamento} from './departamento';
import {Estacao} from './estacao';
import {UsuarioPermissao} from './usuario-permissao';
import {Impressora} from './impressora';
import {Tabven} from './tabven';
import {UsuarioEquipe} from './usuario-equipe';
import {AgendamentoGeral} from './agendamento-geral';
import {UsuarioFiltro} from './usuario-filtro';
import {Versao} from './versao';

export class Usuario {

  _explicitType: string = 'web.Usuario';

  id: number;
  nome: string;
  login: string;
  nomeUsuarioTrello: string;
  senha: string;
  dataUtlAlteracaoSenha: string;
  email: string;
  urlCurriculo: string;
  fkIdDepartamento: number;
  departamento: Departamento;
  fkIdEspecialidadeTecnico: number;
  especialidade: string;
  exibirAnotacoesLogin: string;
  bloqueado: string;
  fkIdEstacao: number;
  fkIdRamal: number;
  estacao: Estacao;
  fkIdVendedor: number;
  dataInativacao: string;
  fkIdWebFuncao: number;
  funcao: string;
  permissoes: UsuarioPermissao[];
  impressoras: Impressora[];
  tabven: Tabven;
  equipes: UsuarioEquipe[];
  equipeSelecionada: UsuarioEquipe;
  fkIdImpressoraPadrao: number;
  fkIdEquipePadrao: number;
  consideraMonitorAgendamento: string;
  consideraMonitorOperacoes: string;
  consideraLoginZeus: string;
  agendamentoAberto: AgendamentoGeral;
  filtros: UsuarioFiltro[];
  tempoMinimoAgendamento: number;
  check: boolean;
  checkSp1: boolean;
  checkSp2: boolean;
  nomeTecnico: string;
  novaSenha: string;
  permiteAlterar: string;
  versao: Versao;
  ip: string;
  token: string;
  atualizarMonitor: string;

  constructor(id?: number,
              nome?: string,
              login?: string,
              nomeUsuarioTrello?: string,
              senha?: string,
              dataUtlAlteracaoSenha?: string,
              email?: string,
              urlCurriculo?: string,
              fkIdDepartamento?: number,
              departamento?: Departamento,
              fkIdEspecialidadeTecnico?: number,
              especialidade?: string,
              exibirAnotacoesLogin?: string,
              bloqueado?: string,
              fkIdEstacao?: number,
              fkIdRamal?: number,
              estacao?: Estacao,
              fkIdVendedor?: number,
              dataInativacao?: string,
              fkIdWebFuncao?: number,
              funcao?: string,
              permissoes?: UsuarioPermissao[],
              impressoras?: Impressora[],
              tabven?: Tabven,
              equipes?: UsuarioEquipe[],
              equipeSelecionada?: UsuarioEquipe,
              fkIdImpressoraPadrao?: number,
              fkIdEquipePadrao?: number,
              consideraMonitorAgendamento?: string,
              consideraMonitorOperacoes?: string,
              consideraLoginZeus?: string,
              agendamentoAberto?: AgendamentoGeral,
              filtros?: UsuarioFiltro[],
              tempoMinimoAgendamento?: number,
              check?: boolean,
              checkSp1?: boolean,
              checkSp2?: boolean,
              nomeTecnico?: string,
              novaSenha?: string,
              permiteAlterar?: string,
              versao?: Versao,
              ip?: string,
              token?: string,
              atualizarMonitor?: string) {
    this.id = id || 0;
    this.nome = nome || '';
    this.login = login || '';
    this.nomeUsuarioTrello = nomeUsuarioTrello || '';
    this.senha = senha || '';
    this.dataUtlAlteracaoSenha = dataUtlAlteracaoSenha || '';
    this.email = email || '';
    this.urlCurriculo = urlCurriculo || '';
    this.fkIdDepartamento = fkIdDepartamento || 0;
    this.departamento = departamento || new Departamento();
    this.fkIdEspecialidadeTecnico = fkIdEspecialidadeTecnico || 0;;
    this.especialidade = especialidade || '';
    this.exibirAnotacoesLogin = exibirAnotacoesLogin || '';
    this.bloqueado = bloqueado || '';
    this.fkIdEstacao = fkIdEstacao || 0;
    this.fkIdRamal = fkIdRamal || 0;
    this.estacao = estacao || new Estacao();
    this.fkIdVendedor = fkIdVendedor || 0;
    this.dataInativacao = dataInativacao || '';
    this.fkIdWebFuncao = fkIdWebFuncao || 0;
    this.funcao = funcao || '';
    this.permissoes = permissoes || new Array<UsuarioPermissao>();
    this.impressoras = impressoras || new Array<Impressora>();
    this.tabven = tabven || new Tabven();
    this.equipes = equipes || new Array<UsuarioEquipe>();
    this.equipeSelecionada = equipeSelecionada || new UsuarioEquipe();
    this.fkIdImpressoraPadrao = fkIdImpressoraPadrao || 0;
    this.fkIdEquipePadrao = fkIdEquipePadrao || 0;
    this.consideraMonitorAgendamento = consideraMonitorAgendamento || '';
    this.consideraMonitorOperacoes = consideraMonitorOperacoes || '';
    this.consideraLoginZeus = consideraLoginZeus || '';
    this.agendamentoAberto = agendamentoAberto || new AgendamentoGeral();
    this.filtros = filtros || new Array<UsuarioFiltro>() || null;
    this.tempoMinimoAgendamento = tempoMinimoAgendamento || 0;
    this.check = check || false;
    this.checkSp1 = checkSp1 || false;
    this.checkSp2 = checkSp2 || false;
    this.nomeTecnico = nomeTecnico || '';
    this.novaSenha = novaSenha || '';
    this.permiteAlterar = permiteAlterar || '';
    this.versao = versao || new Versao() || '';
    this.ip = ip || '';
    this.token = token || '';
    this.atualizarMonitor = atualizarMonitor || '';
  }

  isBloqueado(): boolean {
    return this.bloqueado == 'S';
  }
}
