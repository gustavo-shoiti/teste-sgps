import { Cidade } from '../sgps/cidade';
import { Estado } from '../sgps/estado';
import { Arquivo } from './arquivo';
import { FinanceiroProspeccao } from './financeiro-prospeccao';
import { ProdutoSite } from './produto-site';
import { ResponsavelProspeccao } from './responsavelProspeccao';
import { StatusProspeccao } from './statusProspeccao';

export class Prospeccao {

  _explicitType: string = 'web.Prospeccao';

  id: number;
  dataProspeccao: String;
  proximoAgendamento: String;
  horaProximoAgendamento: String;
  nomeFantasia: String;
  razaoSocial: String;
  cnpj: String;
  ie: String;
  tipoEstabelecimento: String;
  contato: String;
  endereco: String;
  bairro: String;
  numero: String;
  complemento: String;
  cep: String;
  telefone: String;
  celular: String;
  email: String;
  numeroLojas: number;
  numeroPdv: number;
  valorSistema: String;
  valorImplantacao: String;
  indicadoPor: String;
  motivoStatus: String;
  nivelInteresse: String;
  fkIdUsuario: number;
  nomeUsuario: String;
  fkIdNfeSite: Number;
  certificadoNfe: String;
  fkIdTefSite: number;
  situacaoProspeccao: String;
  cor: String;
  pontoReferencia: String;
  fkIdLead: Number;
  descricaoNfe: String;
  descricaoTef: String;
  fkIdOrigemProspeccao: number;

  agendamentos: Array<any>;
  comentarios: Array<any>;
  arquivos: Array<any>;
  financeiroProspeccaoNegociacao: Array<any>;

  emailStatusEnvio: String;
  regimeFiscal: String;

  cidade: Cidade = new Cidade();
  estado: Estado = new Estado();
  statusProspeccao: StatusProspeccao = new StatusProspeccao();
  decisor: String;
  qualDordoCliente: String;

  responsavelProspeccao: ResponsavelProspeccao = new ResponsavelProspeccao();
  financeiroProspeccao: FinanceiroProspeccao = new FinanceiroProspeccao();
  produtoSite: ProdutoSite = new ProdutoSite();

  check: Boolean = true;


  constructor(id?: number,
              dataProspeccao?: String,
              proximoAgendamento?: String,
              horaProximoAgendamento?: String,
              nomeFantasia?: String,
              razaoSocial?: String,
              cnpj?: String,
              ie?: String,
              tipoEstabelecimento?: String,
              contato?: String,
              endereco?: String,
              bairro?: String,
              numero?: String,
              complemento?: String,
              cep?: String,
              telefone?: String,
              celular?: String,
              email?: String,
              numeroLojas?: number,
              numeroPdv?: number,
              valorSistema?: String,
              valorImplantacao?: String,
              indicadoPor?: String,
              motivoStatus?: String,
              nivelInteresse?: String,
              fkIdUsuario?: number,
              nomeUsuario?: String,
              fkIdNfeSite?: Number,
              certificadoNfe?: String,
              fkIdTefSite?: number,
              situacaoProspeccao?: String,
              cor?: String,
              pontoReferencia?: String,
              fkIdLead?: Number,
              descricaoNfe?: String,
              descricaoTef?: String,
              fkIdOrigemProspeccao?: number,

              agendamentos?: Array<any>,
              comentarios?: Array<any>,
              arquivos?: Array<any>,
              financeiroProspeccaoNegociacao?: Array<any>,

              emailStatusEnvio?: String,
              regimeFiscal?: String,

              cidade?: Cidade,
              estado?: Estado,
              statusProspeccao?: StatusProspeccao,
              decisor?: String,
              qualDordoCliente?: String,

              responsavelProspeccao?: ResponsavelProspeccao,
              financeiroProspeccao?: FinanceiroProspeccao,
              produtoSite?: ProdutoSite,

              check?: Boolean,
              ) {
  this.id = id || 0;
  this.dataProspeccao = dataProspeccao || '';
  this.proximoAgendamento = proximoAgendamento || '';
  this.horaProximoAgendamento = horaProximoAgendamento || '';
  this.nomeFantasia = nomeFantasia || '';
  this.razaoSocial = razaoSocial || '';
  this.cnpj = cnpj || '';
  this.ie = ie || '';
  this.tipoEstabelecimento = tipoEstabelecimento || '';
  this.contato = contato || '';
  this.endereco = endereco || '';
  this.bairro = bairro || '';
  this.numero = numero || '';
  this.complemento = complemento || '';
  this.cep = cep || '';
  this.telefone = telefone || '';
  this.celular = celular || '';
  this.email = email || '';
  this.numeroLojas = numeroLojas || 0;
  this.numeroPdv = numeroPdv || 0;
  this.valorSistema = valorSistema || '';
  this.valorImplantacao = valorImplantacao || '';
  this.indicadoPor = indicadoPor || '';
  this.motivoStatus = motivoStatus || '';
  this.nivelInteresse = nivelInteresse || '';
  this.fkIdUsuario = fkIdUsuario || 0;
  this.nomeUsuario = nomeUsuario || '';
  this.fkIdNfeSite = fkIdNfeSite || 0;
  this.certificadoNfe = certificadoNfe || '';
  this.fkIdTefSite = fkIdTefSite || 0;
  this.situacaoProspeccao = situacaoProspeccao || '';
  this.cor = cor || '';
  this.pontoReferencia = pontoReferencia || '';
  this.fkIdLead = fkIdLead || 0;
  this.descricaoNfe = descricaoNfe || '';
  this.descricaoTef = descricaoTef || '';
  this.fkIdOrigemProspeccao = fkIdOrigemProspeccao || 0;

  this.agendamentos = agendamentos || [];
  this.comentarios = comentarios || [];
  this.arquivos = arquivos || [];
  this.financeiroProspeccaoNegociacao = financeiroProspeccaoNegociacao || [];

  this.emailStatusEnvio = emailStatusEnvio || '';
  this.regimeFiscal = regimeFiscal || '';

  this.cidade = cidade || new Cidade();
  this.estado = estado || new Estado();
  this.statusProspeccao = statusProspeccao || new StatusProspeccao();
  this.decisor = decisor || '';
  this.qualDordoCliente = qualDordoCliente || '';

  this.responsavelProspeccao = responsavelProspeccao || new ResponsavelProspeccao();
  this.financeiroProspeccao = financeiroProspeccao || new FinanceiroProspeccao();
  this.produtoSite = produtoSite || new ProdutoSite();

  this.check = check || false;
  }
}
