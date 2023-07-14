export class UsuarioFiltro {

  _explicitType: string = 'web.UsuarioFiltro';

  static SEPARADOR_VALORES: string = '|#|';

  static TELA_LISTAGEM_ORDEM_SERVICO = 'TelaListagemOrdemServico';
  static TELA_CADASTRO_ORDEM_SERVICO = 'TelaCadastroOrdemServico';
  static TELA_LISTAGEM_ORDEM_SERVICO_PREVISAO = 'TelaListagemOrdemServicoPrevisao';
  static TELA_LISTAGEM_PESQUISA = 'TelaListagemPesquisa';
  static TELA_LISTAGEM_ACOMPANHAMENTO_AGENDAMENTO = 'TelaListagemAcompanhamentoAgendamento';
  static TELA_LISTAGEM_ACOMPANHAMENTO_AGENDAMENTO_TECNICO = 'TelaListagemAcompanhamentoAgendamentoTecnico';
  static TELA_LISTAGEM_AGENDAMENTO = 'TelaListagemAgendamento';
  static TELA_LISTAGEM_AGENDAMENTO_TECNICO = 'TelaListagemAgendamentoTecnico';
  static TELA_LISTAGEM_CONTROLE_VISITA = 'TelaListagemControleVisita';
  static TELA_LISTAGEM_EQUIPE = 'TelaListagemEquipe';
  static TELA_LISTAGEM_LOG_OPERACOES = 'TelaListagemLogOperacoes';
  static TELA_LISTAGEM_PROJETO = 'TelaListagemProjeto';
  static TELA_LISTAGEM_PROSPECCAO = 'TelaListagemProspeccao';
  static TELA_LISTAGEM_RANK_ATENDIMENTO = 'TelaListagemRankAtendimento';
  static TELA_LISTAGEM_RELESE_NOTES = 'TelaListagemReleseNotes';
  static TELA_LISTAGEM_TICKET = 'TelaListagemTicket';
  static TELA_LISTAGEM_TREINAMENTO = 'TelaListagemTreinamento';
  static TELA_LISTAGEM_USUARIO = 'TelaListagemUsuario';
  static TELA_ORDEM_SERVICO_INFORMACOES_TRAC = 'TelaOrdemServicoInformacoesTrac';
  static TELA_LISTAGEM_CLIENTE = 'TelaListagemCliente';
  static TELA_LISTAGEM_CONTROLE_IMPLANTACAO = 'TelaListagemControleImplantacao';
  static TELA_LISTAGEM_LEAD = 'TelaListagemLead';
  static TELA_LISTAGEM_INFORMACOES_CLIENTES = 'InformacoesClientes';
  static TELA_LISTAGEM_INCREMENTO = 'TelaListagemIncremento';
  static TELA_LISTAGEM_CADASTRO_CLEANCODE = 'TelaCadastroListagemCleancode';
  static TELA_LISTAGEM_LEVANTAMENTO_USO = 'TelaListagemLevantamentoUso';
  static TELA_LISTAGEM_HISTORICO_OS = 'TelaListagemHistoricoOS';
  static TELA_CADASTRO_LISTAGEM_TICKET_REVISAR_MANUAL = 'TelaCadastroListagemTicketRevisarManual';
  static TELA_LISTAGEM_EQUIPE_QUALIDADE = 'TelaListagemEquipeQualidade';
  static TELA_LISTAGEM_PROJETO_EQUIPE_QUALIDADE = 'TelaListagemProjetoEquipeQualidade';
  static TELA_LISTAGEM_ATUALIZACAO_SISTEMA = 'TelaListagemAtualizacaoSistema';
  static TELA_COMPILACAO_HARBOUR = 'TelaCompilacaoHarbour';
  static TELA_CADASTRO_LISTAGEM_ALTERACAO_OUTRA_EQUIPE = 'TelaCadastroListagemAlteracaoOutraEquipe';

  static FILTRAR_POR = 'FiltrarPor';
  static FILTRAR_POR_1 = 'FiltrarPor1';
  static TIPO_DE_ATENDIMENTO = 'TipoDeAtendimento';
  static TIPO_PESQUISA = 'TipoPesquisa';
  static STATUS = 'Status';
  static ATENDIDO = 'Atendido';
  static TIPO_OPERACAO = 'TipoDeOperacao';
  static PROSPECCAO = 'Prospeccao';
  static EQUIPE = 'Equipe';
  static MILLESTONE = 'Millestone';
  static VERSAO = 'Versao';
  static VERSAO_DE = 'VersaoDe';
  static VERSAO_ATE = 'VersaoAte';
  static SPRINT = 'Sprint';
  static PRODUTO = 'Produto';
  static TIPO_ORDEM_SERVICO = 'TipoOrdemServico';
  static FILTRAR_POR_2 = 'FiltrarPor2';
  static FILTRAR_POR_3 = 'FiltrarPor3';
  static DATA_PREVISAO = 'DataPrevisao';
  static SITUACAO = 'Situacao';
  static VISUALIZADO = 'Visualizado';

  id: number;
  fkIdWebUsuario: number;
  nomeTela: string;
  nomeFiltro: string;
  valorFiltro: string;
  valorSelecionado: string;

  constructor(id?: number,
              fkIdWebUsuario?: number,
              nomeTela?: string,
              nomeFiltro?: string,
              valorFiltro?: string,
              valorSelecionado?: string) {
    this.id = id || 0;
    this.fkIdWebUsuario = fkIdWebUsuario || 0;
    this.nomeTela = nomeTela || '';
    this.nomeFiltro = nomeFiltro || '';
    this.valorFiltro = valorFiltro || '';
    this.valorSelecionado = valorSelecionado || '';
  }
}
