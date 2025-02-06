export class Tabven {

  _explicitType: string = 'sgps.Tabven';

  codigo: number;
  nome: string;
  perccomis: number;
  funcao: string;
  codsuperv: number;
  pperccomis: number;
  cgccpf: string;
  senha: string;
  tipo: string;
  rg: string;
  endereco: string;
  fone: string;
  email: string;
  obs: string;
  bairro: string;
  cep: string;
  fax: string;
  codmunic: number;
  classe: number;
  percomoutr: number;
  codfil: number;
  altpreco: string;
  atendcli: string;
  cbtaxaserv: string;
  perdescon: number;
  setor: number;
  codpdv: string;
  inativado: string;
  dataInativacao: string;
  fkIdUsuario: number;
  fkIdDepartamento: number;
  especialidade: string;
  check: boolean;
  valorparametro: string;
  nomeatividade: string;

  constructor(codigo?: number,
              nome?: string,
              perccomis?: number,
              funcao?: string,
              codsuperv?: number,
              pperccomis?: number,
              cgccpf?: string,
              senha?: string,
              tipo?: string,
              rg?: string,
              endereco?: string,
              fone?: string,
              email?: string,
              obs?: string,
              bairro?: string,
              cep?: string,
              fax?: string,
              codmunic?: number,
              classe?: number,
              percomoutr?: number,
              codfil?: number,
              altpreco?: string,
              atendcli?: string,
              cbtaxaserv?: string,
              perdescon?: number,
              setor?: number,
              codpdv?: string,
              inativado?: string,
              dataInativacao?: string,
              fkIdUsuario?: number,
              fkIdDepartamento?: number,
              especialidade?: string,
              check?: boolean,
              valorparametro?: string,
              nomeatividade?: string) {
    this.codigo = codigo || 0;
    this.nome = nome || '';
    this.perccomis = perccomis || 0;
    this.funcao = funcao || '';
    this.codsuperv = codsuperv || 0;
    this.pperccomis = pperccomis || 0;
    this.cgccpf = cgccpf || '';
    this.senha = senha || '';
    this.tipo = tipo || '';
    this.rg = rg || '';
    this.endereco = endereco || '';
    this.fone = fone || '';
    this.email = email || '';
    this.obs = obs || '';
    this.bairro = bairro || '';
    this.cep = cep || '';
    this.fax = fax || '';
    this.codmunic = codmunic || 0;
    this.classe = classe || 0;
    this.percomoutr = percomoutr || 0;
    this.codfil = codfil || 0;
    this.altpreco = altpreco || '';
    this.atendcli = atendcli || '';
    this.cbtaxaserv = cbtaxaserv || '';
    this.perdescon = perdescon || 0;
    this.setor = setor || 0;
    this.codpdv = codpdv || '';
    this.inativado = inativado || '';
    this.dataInativacao = dataInativacao || '';
    this.fkIdUsuario = fkIdUsuario || 0;
    this.fkIdDepartamento = fkIdDepartamento || 0;
    this.especialidade = especialidade || '';
    this.check = check || false;
    this.valorparametro = valorparametro || '';
    this.nomeatividade = nomeatividade || '';
  }
}
