export class AtualizacaoSistema {

  _explicitType: string = 'web.AtualizacaoSistema';

  public id: number = 0
  public empresa: number = 0
  public cnpj: string = '';
  public dataAtualizacao: string = '';
  public dataCompilacao: string = '';
  public versao: string = '';
  public dataVersao: string = '';
  public quantidade: number = 0
  public caminhoSistema: string = '';
  public versaoRetaguarda: string = '';
  public tipoNfe: string = '';
  public versaoNfe: string = '';
  public servidorNfe: string = '';
  public pafHomologada: string = '';
  public distribuicaoLinux: string = '';
  // Informações Cliente
  public codcli: number = 0
  public nomeFantasia: string = '';
  public razaoSocial: string = '';
  public parceiro: string = '';
  public tecnicoResponsavel: string = '';
  public compilador: string = '';
  public arquitetura: string = '';
  public servidorDfe: string = '';
  public ipServidorDfe: string = '';
  public versaoServidorDfe: string = '';
  public revisao: string = '';

  constructor() {}
}
