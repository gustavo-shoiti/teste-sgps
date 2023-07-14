export class Permissao {

  _explicitType: string = 'web.Permissao';

  static GERAL = 'geral';
  static ORDEM_DE_SERVICO = 'ordemServico';
  static GERACAO_DE_SENHA = 'geracaoSenha';
  static COMERCIAL = 'comercial';
  static SUPORTE = 'suporte';
  static DESENVOLVIMENTO = 'desenvolvimento';
  static QUALIDADE = 'qualidade';
  static SISTEMA = 'sistema';

  id: number;
  rotina: string;
  descricao: string;
  aba: string;
  checkListar: string;
  checkInserir: string;
  checkAlterar: string;
  checkExcluir: string;
  checkListarOutros: string;
  checkAlterarOutros: string;
  checkExcluirOutros: string;
  checkAcessoRapidoListar: string;
  checkAcessoRapidoCadastrar: string;

  constructor(id?: number,
              rotina?: string,
              descricao?: string,
              aba?: string,
              checkListar?: string,
              checkInserir?: string,
              checkAlterar?: string,
              checkExcluir?: string,
              checkListarOutros?: string,
              checkAlterarOutros?: string,
              checkExcluirOutros?: string,
              checkAcessoRapidoListar?: string,
              checkAcessoRapidoCadastrar?: string) {
    this.id = id || 0;
    this.rotina = rotina || '';
    this.descricao = descricao || '';
    this.aba = aba || '';
    this.checkListar = checkListar || '';
    this.checkInserir = checkInserir || ''
    this.checkAlterar = checkAlterar || ''
    this.checkExcluir = checkExcluir || ''
    this.checkListarOutros = checkListarOutros || ''
    this.checkAlterarOutros = checkAlterarOutros || ''
    this.checkExcluirOutros = checkExcluirOutros || ''
    this.checkAcessoRapidoListar = checkAcessoRapidoListar || ''
    this.checkAcessoRapidoCadastrar = checkAcessoRapidoCadastrar || ''
  }
}
