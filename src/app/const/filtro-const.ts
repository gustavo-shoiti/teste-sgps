
export class FiltroConst {

  public static INPUT_TODOS = 'todos';
  public static INPUT_TEXT = "text";
  public static INPUT_NGSELECT = "ngselect";

	public static SEPARADOR_VALORES_FILTRO: string = "#$%";

	/* FILTROS PARA ENTIDADE CODFIL */
	public static CODFIL_NOMEFANTASIA: string = "00100";
	public static CODFIL_CNPJ: string = "00101";

	/* FILTROS PARA ENTIDADE STATUS PROSPECCAO */
	public static STATUS_PROSPECCAO_NOME: string = "00200";

	/* FILTROS PARA ENTIDADE PROSPECCAO */
	public static PROSPECCAO_NOME_FANTASIA: string = "00300";
	public static PROSPECCAO_ID: string = "00301";
	public static PROSPECCAO_NOME_STATUS: string = "00302";
	public static PROSPECCAO_NOME_USUARIO: string = "00303";
	public static PROSPECCAO_CONTATO: string = "00304";
	public static PROSPECCAO_ENDERECO: string = "00305";
	public static PROSPECCAO_NUMERO: string = "00306";
	public static PROSPECCAO_COMPLEMENTO: string = "00307";
	public static PROSPECCAO_CEP: string = "00308";
	public static PROSPECCAO_NOME_CIDADE: string = "00309";
	public static PROSPECCAO_NOME_ESTADO: string = "00310";
	public static PROSPECCAO_TELEFONE: string = "00311";
	public static PROSPECCAO_CELULAR: string = "00312";
	public static PROSPECCAO_EMAIL: string = "00313";
	public static PROSPECCAO_MODULO: string = "00314";
	public static PROSPECCAO_NUMERO_LOJAS: string = "00315";
	public static PROSPECCAO_NUMERO_PDV: string = "00316";
	public static PROSPECCAO_VALOR_SISTEMA: string = "00317";
	public static PROSPECCAO_NFE: string = "00318";
	public static PROSPECCAO_INDICADO_POR: string = "00319";
	public static PROSPECCAO_NIVEL_INTERESSE: string = "00320";
	public static PROSPECCAO_SOLICITA_AGENDAMENTO: string = "00321";
	public static PROSPECCAO_USUARIO_LOGADO: string = "00323";
	public static PROSPECCAO_DATA_DE: string = "00324";
	public static PROSPECCAO_DATA_ATE: string = "00325";
	public static PROSPECCAO_TEF: string = "00326";
	public static PROSPECCAO_ORIGEM_PROSPECCAO: string = "00327";
	public static PROSPECCAO_NOME_RESPONSAVEL: string = "00328";
	public static QUAL_DOR_DO_CLIENTE: string = "00329";

	/* FILTROS PARA ENTIDADE AGENDAMENTO */
	public static AGENDAMENTO_FK_ID_PROSPECCAO: string = "00400";
	public static AGENDAMENTO_EMPRESA: string = "00401";
	public static AGENDAMENTO_NOME_USUARIO: string = "00402";
	public static AGENDAMENTO_CONTATO: string = "00403";
	public static AGENDAMENTO_TELEFONE: string = "00404";
	public static AGENDAMENTO_EMAIL: string = "00405";
	public static AGENDAMENTO_LOCAL: string = "00406";
	public static AGENDAMENTO_INDICADO_POR: string = "00407";
	public static AGENDAMENTO_NOME_CIDADE: string = "00408";
	public static AGENDAMENTO_NOME_ESTADO: string = "00409";
	public static AGENDAMENTO_NIVEL_INTERESSE: string = "00410";
	public static AGENDAMENTO_ATENDIDO: string = "00411";
	public static AGENDAMENTO_USUARIO_LOGADO: string = "00412";
	public static AGENDAMENTO_DATA_DE: string = "00413";
	public static AGENDAMENTO_DATA_ATE: string = "00414";

	/* FILTROS PARA ENTIDADE PESQUISA */
	public static PESQUISA_DATAPESQUISA_DE: string = "00500";
	public static PESQUISA_DATAPESQUISA_ATE: string = "00501";
	public static PESQUISA_ID: string = "00502";
	public static PESQUISA_CADCLI_NOMEFAN10: string = "00503";
	public static PESQUISA_CADCLI_CGCCPF10: string = "00504";
	public static PESQUISA_CADCLI_CODCLI10: string = "00505";
	public static PESQUISA_OBSERVACAO: string = "00506";
	public static PESQUISA_TIPO_PESQUISA: string = "00507";
	public static PESQUISA_FKCODORDSUPTEC: string = "00508";
	public static PESQUISA_SATISFACAO_CLIENTE_DATA_PESQUISA: string = "00509";
	public static PESQUISA_TECNICO: string = "00510";
	public static PESQUISA_TIPCLI_DESCTIPO: string = "00511";
	public static PESQUISA_FKCODTPTIPCLI: string = "00512";

	/* FILTROS PARA ENTIDADE ARQUIVOS */
	public static ARQUIVOS_FK_ID_PROSPECCAO: string = "00600";

	/* FILTROS PARA ENTIDADE COMENTARIOS */
	public static COMENTARIO_FK_ID_PROSPECCAO: string = "00700";

	/* FILTROS PARA ENTIDADE PROSPECCAO HISTORICO */
	public static HISTORICO_PROSPECCAO_FK_ID_PROSPECCAO: string = "00800";

	/* FILTROS PARA ENTIDADE AGENDAMENTO TECNICO */
	public static AGENDAMENTO_TECNICO_FK_ID_TECNICO: string = "00900";
	public static AGENDAMENTO_TECNICO_NOME_TECNICO: string = "00901";
	public static AGENDAMENTO_TECNICO_DATA_DE: string = "00902";
	public static AGENDAMENTO_TECNICO_DATA_ATE: string = "00903";
	public static AGENDAMENTO_TECNICO_INTERVALO: string = "00904";
	public static AGENDAMENTO_TECNICO_STATUS: string = "00905";
	public static AGENDAMENTO_TECNICO_FK_ID_DEPARTAMENTO: string = "00906";
	public static AGENDAMENTO_TECNICO_ID_TIPO_AGENDAMENTO: string = "00907";
	public static AGENDAMENTO_TECNICO_INTERVALO_SIMPLES: string = "00908";
	public static AGENDAMENTO_TECNICO_TIPO_AGENDAMENTO_TIPO: string = "00909";
	public static AGENDAMENTO_TECNICO_CLIENTE: string = "00910";
	public static AGENDAMENTO_TECNICO_TIPO: string = "00911";
	public static AGENDAMENTO_TECNICO_FK_ID_PROSPECCAO: string = "00912";

	/* FILTROS PARA ENTIDADE FUNCAO */
	public static FUNCAO_ID: string = "01000";
	public static FUNCAO_NOME: string = "01001";

	/* FILTROS PARA ENTIDADE ESTACAO */
	public static ESTACAO_ID: string = "01100";
	public static ESTACAO_RAMAL: string = "01101";
	public static ESTACAO_ESTACAO: string = "01102";
	public static ESTACAO_ESTACAO_IS: string = "01103";

	/* FILTROS PARA ENTIDADE CIDADE */
	public static CIDADE_UF: string = "01200";

	/* FILTROS PARA ENTIDADE USUÁRIO */
	public static USUARIO_NOME_TECNICO: string = "01300";
	public static USUARIO_CODIGO_TECNICO: string = "01301";
	public static USUARIO_NOME_USUARIO: string = "01302";
	public static USUARIO_CODIGO_USUARIO: string = "01303";
	public static USUARIO_LOGIN_USUARIO: string = "01304";
	public static USUARIO_DEPARTAMENTO: string = "01305";
	public static USUARIO_EQUIPE: string = "01306";
	public static USUARIO_BLOQUEADO: string = "01307";
	public static USUARIO_CONSIDERA_MONITOR_AGENDAMENTO: string = "01308";
	public static USUARIO_RAMAL: string = "01309";
	public static USUARIO_DEPARTAMENTO_CODIGO: string = "01310";
	public static USUARIO_EQUIPE_GERENTE_DIRETOR: string = "01311";
	public static USUARIO_EQUIPE_PADRAO: string = "01312";
	public static USUARIO_ID_DEPARTAMENTO: string = "01313";
	public static USUARIO_CODIGO_FUNCAO: string = "01314";
	public static USUARIO_TEM_USUARIO_TRELLO: string = "01315";
	public static USUARIO_EMAIL: string = "01316";
	public static USUARIO_CURRICULO: string = "01317";
	public static USUARIO_FERIAS: string = "01318";


	/* FILTROS PARA ENTIDADE DEPARTAMENTO */
	public static DEPARTAMENTO_CODIGO: string = "01400";
	public static DEPARTAMENTO_NOME: string = "01401";

	/* FILTROS PARA ENTIDADE CONTROLE DE VISITA */
	public static CONTROLE_VISITA_FKIDUSUARIO_LOGADO: string = "01500";
	public static CONTROLE_VISITA_NOME_FANTASIA: string = "01501";
	public static CONTROLE_VISITA_CNPJ: string = "01502";
	public static CONTROLE_VISITA_EMAIL: string = "01503";
	public static CONTROLE_VISITA_ID: string = "01504";
	public static CONTROLE_VISITA_CONTATO: string = "01505";
	public static CONTROLE_VISITA_ASSUNTO: string = "01506";
	public static CONTROLE_VISITA_DESCRICAO: string = "01507";
	public static CONTROLE_VISITA_NOME_TIPO: string = "01508";
	public static CONTROLE_VISITA_NOME_USUARIO: string = "01509";
	public static CONTROLE_VISITA_DATA_DE: string = "01510";
	public static CONTROLE_VISITA_DATA_ATE: string = "01511";
	public static CONTROLE_VISITA_CODIGO_CLIENTE: string = "01512";
	public static CONTROLE_VISITA_ID_PESQUISA: string = "01513";
	public static CONTROLE_VISITA_PESQUISA_SATISFACAO: string = "01514";

	/* FILTROS PARA ENTIDADE MONITOR DE OPERAÇÕES */
	public static MONITOR_OPERACOES_USUARIO_LOGADO: string = "01600";
	public static MONITOR_OPERACOES_DEPARTAMENTO: string = "01601";
	public static MONITOR_OPERACOES_ID_DEPARTAMENTO: string = "01602";
	public static MONITOR_OPERACOES_USUARIO_RETORNO: string = "01603";
	public static MONITOR_OPERACOES_USUARIO_ESPECIALIDADE: string = "01604";

	/* FILTROS PARA ENTIDADE EQUIPE */
	public static EQUIPE_DESCRICAO: string = "01700";
	public static EQUIPE_STATUS: string = "01701";
	public static EQUIPE_SEM_PROJETO: string = "01702";
	public static EQUIPE_INFORMAR_ALTERACAO_DE_OUTRA_EQUIPE: string = "01703";

	/* FILTROS PARA ENTIDADE TIPO DE VISITA */
	public static TIPO_VISITA_NOME: string = "01800";
	public static TIPO_VISITA_ID: string = "01801";

	/* FILTROS PARA ENTIDADE CLIENTE PESQUISA */
	public static CLIENTE_PESQUISA_NOME_FANTASIA: string = "01900";
	public static CLIENTE_PESQUISA_RAZAO_SOCIAL: string = "01901";
	public static CLIENTE_PESQUISA_CNPJ_CPF: string = "01902";
	public static CLIENTE_PESQUISA_TELEFONE: string = "01903";
	public static CLIENTE_PESQUISA_EMAIL: string = "01904";
	public static CLIENTE_PESQUISA_CODIGO: string = "01905";
	public static CLIENTE_PESQUISA_CODIGO_SGS: string = "01906";
	public static CLIENTE_PESQUISA_ENDERECO: string = "01907";
	public static CLIENTE_PESQUISA_SITUACAO: string = "01908";
	public static CLIENTE_PESQUISA_PARCEIRO1: string = "01909";
	public static CLIENTE_PESQUISA_PARCEIRO2: string = "01910";
	public static CLIENTE_PESQUISA_ROTA: string = "01911";
	public static CLIENTE_PESQUISA_NOME_RESPONSAVEL: string = "01912";
	public static CLIENTE_PESQUISA_CIDADE: string = "01913";
	public static CLIENTE_PESQUISA_ESTADO: string = "01914";
	public static CLIENTE_PESQUISA_LIBERACAO: string = "01915";
	public static CLIENTE_PESQUISA_NOME_FANTASIA_FONETIZADO: string = "01916";
	public static CLIENTE_PESQUISA_CLASSIFICACAO: string = "01917";
	public static CLIENTE_PESQUISA_SITUACAO_DIFERENTE: string = "01918";
	public static CLIENTE_PESQUISA_TIPO_ESTABELECIMENTO: string = "01919";
	public static CLIENTE_PESQUISA_INSTALACAO_DE: string = "01920";
	public static CLIENTE_PESQUISA_INSTALACAO_ATE: string = "01921";


	/* FILTROS PARA ENTIDADE ORDEM SERVIÇO */
	public static ORDEM_SERVICO_CODIGO_TECNICO: string = "02000";
	public static ORDEM_SERVICO_NOME_TECNICO: string = "02001";
	public static ORDEM_SERVICO_NOME_FANTASIA: string = "02002";
	public static ORDEM_SERVICO_CNPJ_CLIENTE: string = "02003";
	public static ORDEM_SERVICO_CODIGO: string = "02004";
	public static ORDEM_SERVICO_NOME_CONTATO: string = "02005";
	public static ORDEM_SERVICO_NOME_SITUACAO: string = "02006";
	public static ORDEM_SERVICO_USUARIO_LOGADO: string = "02007";
	public static ORDEM_SERVICO_DATA_DE: string = "02008";
	public static ORDEM_SERVICO_DATA_ATE: string = "02009";
	public static ORDEM_SERVICO_DATA_FINAL_DE: string = "02032";
	public static ORDEM_SERVICO_DATA_FINAL_ATE: string = "02033";
	public static ORDEM_SERVICO_STATUS: string = "02010";
	public static ORDEM_SERVICO_RAZAO_SOCIAL: string = "02011";
	public static ORDEM_SERVICO_CODIGO_CLIENTE: string = "02012";
	public static ORDEM_SERVICO_PRODUTO: string = "02013";
	public static ORDEM_SERVICO_MODULO: string = "02014";
	public static ORDEM_SERVICO_CATEGORIA: string = "02015";
	public static ORDEM_SERVICO_CHECKLIST: string = "02016";
	public static ORDEM_SERVICO_CODIGO_TECNICO_FINAL_POR_DEPARTAMENTO: string = "02017";
	public static ORDEM_SERVICO_PRODUTO_CODIGO: string = "02018";
	public static ORDEM_SERVICO_CATEGORIA_CODIGO: string = "02019";
	public static ORDEM_SERVICO_COM_PREVISAO: string = "02020";
	public static ORDEM_SERVICO_SEM_PREVISAO: string = "02021";
	public static ORDEM_SERVICO_TODAS_PREVISAO: string = "02022";
	public static ORDEM_SERVICO_PRIMEIRO_TECNICO: string = "02023";
	public static ORDEM_SERVICO_PRIMEIRO_TECNICO_DATA_DE: string = "02024";
	public static ORDEM_SERVICO_PRIMEIRO_TECNICO_DATA_ATE: string = "02025";
	public static ORDEM_SERVICO_MODULO_CODIGO: string = "02026";
	public static ORDEM_SERVICO_TECNICO_RESPONSAVEL: string = "02027";
	public static ORDEM_SERVICO_IN_CODIGO_TECNICOS: string = "02028";
	public static ORDEM_SERVICO_MUNICIPIO: string = "02029";
	public static ORDEM_SERVICO_IN_CODIGO: string = "02030";
	public static ORDEM_SERVICO_DESCRICAO: string = "02031";
	public static ORDEM_SERVICO_CODIGO_SITUACAO: string = "02034";
	public static ORDEM_SERVICO_CODIGO_SGSCLI: string = "02035";
	public static ORDEM_SERVICO_ULTIMO_ATENDIMENTO: string = "02036";
	public static ORDEM_SERVICO_VINCULADA_RJK: string = "02037";
	public static ORDEM_SERVICO_PARCEIRO: string = "02038";
	public static ORDEM_SERVICO_CLASSIFICACAO_CLIENTE: string = "02039";
	public static ORDEM_SERVICO_VERSAO: string = "02040";
	public static ORDEM_SERVICO_CODIGO_VARIAS: string = "02041";
	public static ORDEM_SERVICO_SLA: string = "02042";
	public static ORDEM_SERVICO_CONSULTA: string = "02043";
	public static ORDEM_SERVICO_DEPENDENTE: string = "02044";
	public static ORDEM_SERVICO_PREVISAO_DATA_PREVISAO: string = "02045";
	public static ORDEM_SERVICO_DATA_DE_PREVISAO_INTERNO: string = "02046";
	public static ORDEM_SERVICO_DATA_ATE_PREVISAO_INTERNO: string = "02047";
	public static ORDEM_SERVICO_DATA_DE_PREVISAO_CLIENTE: string = "02048";
	public static ORDEM_SERVICO_DATA_ATE_PREVISAO_CLIENTE: string = "02049";
	public static ORDEM_SERVICO_CODORDCONT: string = "02050";
	public static ORDEM_SERVICO_DEPARTAMENTO: string = "02051";
	public static ORDEM_SERVICO_OS_COM_TESTE: string = "02052";
	public static ORDEM_SERVICO_SOLUCAO: string = "02053";
	public static ORDEM_SERVICO_DETALHES_ATENDIMENTO: string = "02054";

	/* FILTROS PARA ENTIDADE TICKET HISTORICO */
	public static TICKET_HISTORICO_CODIGO_ORDEM_SERVICO: string = "02100";
	public static TICKET_HISTORICO_TIPO_IN: string = "02101";
	public static TICKET_HISTORICO_FK_ID_VENDEDOR: string = "02102";
	public static TICKET_HISTORICO_DATA_FIM_NULL: string = "02103";
	public static TICKET_HISTORICO_CODIGO_CLIENTE: string = "02104";
	public static TICKET_HISTORICO_ATENDIMENTOS_HOJE: string = "02105";
	public static TICKET_HISTORICO_TIPO_OR: string = "02106";

	/* FILTROS PARA ENTIDADE PRODUTO MODULO */
	public static PRODUTO_MODULO_CODIGO_PRODUTO: string = "02200";
	public static PRODUTO_MODULO_NOME_MODULO: string = "02201";
	public static PRODUTO_MODULO_NOME_PRODUTO: string = "02202";

	/* FILTROS PARA ENTIDADE TICKET */
	public static TICKET_ID: string = "02300";
	public static TICKET_MILESTONE: string = "02301";
	public static TICKET_MILESTONE_LIKE: string = "02321";
	public static TICKET_SPRINT: string = "02302";
	public static TICKET_VERSAO: string = "02303";
	public static TICKET_TIPO: string = "02304";
	public static TICKET_PONTOS: string = "02305";
	public static TICKET_STATUS: string = "02306";
	public static TICKET_PRODUTO: string = "02307";
	public static TICKET_USUARIO: string = "02308";
	public static TICKET_SUMMARY_LIKE: string = "02309";
	public static TICKET_TIPOIN: string = "02311";
	public static TICKET_SPRINT_VALIDA: string = "02312";
	public static TICKET_REVISAR_MANUAL: string = "02313";
	public static TICKET_INTERVALO_CHANGE_TIME: string = "02314";
	public static TICKET_STATUS_DIF_CLOSED: string = "02315";
	public static TICKET_INTERVALO_INICIO: string = "02316";
	public static TICKET_INTERVALO_FIM: string = "02317";
	public static TICKET_MILESTONE_EQUIPE: string = "02318";
	public static TICKET_TESTADO: string = "02319";
	public static TICKET_NAO_TESTADO: string = "02320";

	/* FILTROS PARA ENTIDADE ORDEM SERVICO ANEXO */
	public static ORDEM_SERVICO_ANEXO_ID_ORDEM_SERVICO: string = "02400";

	/* FILTROS PARA ENTIDADE PRODUTO */
	public static PRODUTO_ID: string = "02500";
	public static PRODUTO_NOME: string = "02501";
	public static PRODUTO_EQUIPE: string = "02502";
	public static PRODUTO_PREVISAO_IMPLANTACAO: string = "02503";

	/* FILTROS PARA ENTIDADE EQUIPE */
	public static USUARIO_EQUIPE_ID_EQUIPE: string = "02600";
	public static USUARIO_EQUIPE_ID_USUARIO: string = "02601";
	public static USUARIO_EQUIPE_MILESTONE: string = "02602";
	public static USUARIO_EQUIPE_CONSIDERA_INDICADORES: string = "02603";

	/* FILTROS PARA ENTIDADE VERSAO ATIVA*/
	public static VERSAO_ATIVA_ID_PROJETO: string = "02700";

	/* FILTROS PARA ENTIDADE MILESTONE*/
	public static MILESTONE_NAME: string = "02800";
	public static MILESTONE_COMPLETED: string = "02801";
	public static MILESTONE_DUE: string = "02802";
	public static MILESTONE_EQUIPE: string = "02803";
	public static MILESTONE_DUE_MAIOR: String = "02804";

	/* FILTROS PARA ENTIDADE REVISION*/
	public static REVISION_MESSAGE: string = "02900";

	/* FILTROS PARA ENTIDADE ENUM*/
	public static ENUM_TYPE: string = "03000";

	/* FILTROS PARA ENTIDADE AREA CMMI */
	public static AREA_CMMI_NIVEL: string = "03100";
	public static AREA_CMMI_SIGLA: string = "03101";

	/* FILTROS PARA ENTIDADE PROJETO */
	public static PROJETO_ID_EQUIPE: string = "03200";
	public static PROJETO_DATA_DE: string = "03201";
	public static PROJETO_DATA_ATE: string = "03202";
	public static PROJETO_ID_EQUIPES: string = "03203";
	public static PROJETO_MILESTONE_ATIVO: string = "03204";
	public static PROJETO_DATA_INICIO_PROJETO: string = "03205";

	/* FILTROS PARA ENTIDADE ATIVIDADE APONTAMENTO */
	public static ATIVIDADE_APONTAMENTO_SIGLA: string = "03300";
	public static ATIVIDADE_APONTAMENTO_ID_AREA_CMMI: string = "03301";
	public static ATIVIDADE_APONTAMENTO_STATUS: string = "03302";
	public static ATIVIDADE_APONTAMENTO_ID_PROJETO: string = "03303";
	public static ATIVIDADE_APONTAMENTO_ID_DEPARTAMENTO: string = "03304";

	/* FILTROS PARA ENTIDADE APONTAMENTO */
	public static APONTAMENTO_ID_PROJETO: string = "03400";
	public static APONTAMENTO_ID_USUARIO: string = "03401";
	public static APONTAMENTO_DIA_DE: string = "03402";
	public static APONTAMENTO_DIA_ATE: string = "03403";
	public static APONTAMENTO_TIPO: string = "03404";
	public static APONTAMENTO_SPRINT: string = "03405";
	public static APONTAMENTO_CONSIDERA_PRODUTIVIDADE: string = "03406";
	public static APONTAMENTO_ATIVIDADE: string = "03407";
	public static APONTAMENTO_TICKET: string = "03408";
	public static APONTAMENTO_EQUIPE: string = "03409";
	public static APONTAMENTO_HORARIO_ENTRADA: string = "03410";
	public static APONTAMENTO_HORARIO_SAIDA: string = "03411";
	public static APONTAMENTO_CONSIDERA_INDICADORES: string = "03412";

	/* FILTROS PARA ENTIDADE LOG */
	public static LOG_TIPO_OPERACAO: string = "03500";
	public static LOG_DATA_DE: string = "03501";
	public static LOG_DATA_ATE: string = "03502";
	public static LOG_USUARIO_LOGIN: string = "03503";
	public static LOG_NUMERO_OS: string = "03504";
	public static LOG_NOME_ANEXO: string = "03505";
	public static LOG_AGENDAMENTO: string = "03506";
	public static LOG_TIPO: string = "03507";
	public static LOG_SENHA: string = "03508"; 

	/* FILTROS PARA ENTIDADE TABTRE */
	public static TABTRE_DATA_DE: string = "03700";
	public static TABTRE_DATA_ATE: string = "03701";
	public static TABTRE_COD_CLI: string = "03702";

	/* FILTROS PARA ENTIDADE VERSAO */
	public static ATUALIZACAO_SISTEMA_DATA_ATUALIZACAO_DE: string = "03800";
	public static ATUALIZACAO_SISTEMA_DATA_ATUALIZACAO_ATE: string = "03801";
	public static ATUALIZACAO_SISTEMA_COD_CLI: string = "03802";
	public static ATUALIZACAO_SISTEMA_NOME_FANTASIA: string = "03803";
	public static ATUALIZACAO_SISTEMA_RAZAO_SOCIAL: string = "03804";
	public static ATUALIZACAO_SISTEMA_CNPJ_CPF: string = "03805";
	public static ATUALIZACAO_SISTEMA_EMPRESA: string = "03806";
	public static ATUALIZACAO_SISTEMA_DATA_COMPILACAO_DE: string = "03807";
	public static ATUALIZACAO_SISTEMA_DATA_COMPILACAO_ATE: string = "03808";
	public static ATUALIZACAO_SISTEMA_DATA_VERSAO_DE: string = "03809";
	public static ATUALIZACAO_SISTEMA_DATA_VERSAO_ATE: string = "03810";
	public static ATUALIZACAO_SISTEMA_DISTRIBUICAO_LINUX: string = "03811";
	public static ATUALIZACAO_SISTEMA_DISTRIBUICAO_LINUX_PDV: string = "03812";
	public static ATUALIZACAO_SISTEMA_PARCEIRO: string = "03813";
	public static ATUALIZACAO_SISTEMA_DATA_ULTIMA_ATUALIZACAO_ESTOQUE_DE: string = "03814";
	public static ATUALIZACAO_SISTEMA_DATA_ULTIMA_ATUALIZACAO_ESTOQUE_ATE: string = "03815";
	public static ATUALIZACAO_SISTEMA_DATA_ULTIMO_ENVIO_VENDAS_SCANTECH_DE: string = "03816";
	public static ATUALIZACAO_SISTEMA_DATA_ULTIMO_ENVIO_VENDAS_SCANTECH_ATE: string = " 03817";
	public static ATUALIZACAO_SISTEMA_DATA_ULTIMA_GERACAO_VENDA_DE: string = "03818";
	public static ATUALIZACAO_SISTEMA_DATA_ULTIMA_GERACAO_VENDA_ATE: string = "03819";
	public static ATUALIZACAO_SISTEMA_DATA_ULTIMO_BACKUP_DE: string = "03820";
	public static ATUALIZACAO_SISTEMA_DATA_ULTIMO_BACKUP_ATE: string = "03821";
	public static ATUALIZACAO_SISTEMA_DATA_ULTIMO_ENVIO_SGBI_DE: string = "03822";
	public static ATUALIZACAO_SISTEMA_DATA_ULTIMO_ENVIO_SGBI_ATE: string = "03823";
	public static ATUALIZACAO_SISTEMA_TECNICO_RESPONSAVEL: string = "03824";
	public static ATUALIZACAO_SISTEMA_CLIENTE_ATIVO: string = "03825";

	/* FILTROS PARA TIPO DE AGENDAMENTO TECNICO */
	public static TIPO_AGENDAMENTO_TECNICO_CODIGO: string = "03900";
	public static TIPO_AGENDAMENTO_TECNICO_DESCRICAO: string = "03901";
	public static TIPO_AGENDAMENTO_TECNICO_FKIDDEPARTAMENTO: string = "03902";
	public static TIPO_AGENDAMENTO_TECNICO_DATA_INATIVACAO_NULL: string = "03903";
	public static TIPO_AGENDAMENTO_TECNICO_ID_CAFE_PROGRAMADO: string = "03904";
	public static TIPO_AGENDAMENTO_TIPO: string = "03905";
	public static TIPO_AGENDAMENTO_TECNICO_NOMEDEPARTAMENTO: string = "03906";

	/* FILTROS PARA ENTIDADE FERIADO */
	public static FERIADO_ID: string = "04000";
	public static FERIADO_DESCRICAO: string = "04001";

	/* FILTROS PARA ENTIDADE MONITOR DE AGENDAMENTO */
	public static MONITOR_AGENDAMENTO_DATA_DE: string = "04100";
	public static MONITOR_AGENDAMENTO_DATA_ATE: string = "04101";
	public static MONITOR_AGENDAMENTO_DATA_ORDENACAO: string = "04102";
	public static MONITOR_AGENDAMENTO_CRESCENTE_DECRESCENTE: string = "04103";
	public static MONITOR_AGENDAMENTO_AGENDAMENTO_SUPORTE: string = "04104";
	public static MONITOR_AGENDAMENTO_FK_ID_DEPARTAMENTO: string = "04105";
	public static MONITOR_AGENDAMENTO_TECNICO: string = "04106";

	/* FILTROS PARA ENTIDADE PESSOA */
	public static PESSOA_ID: string = "04200";
	public static PESSOA_NOME: string = "04201";
	public static PESSOA_CODCLI: string = "04202";

	/* FILTROS PARA ENTIDADE INSTITUICAO TREINAMENTO */
	public static INSTITUICAO_TREINAMENTO_ID: string = "04300";
	public static INSTITUICAO_TREINAMENTO_NOME: string = "04301";

	/* FILTROS PARA ENTIDADE TREINAMENTO */
	public static TREINAMENTO_ID: string = "04400";
	public static TREINAMENTO_COD_CLI: string = "04401";
	public static TREINAMENTO_DATA_DE: string = "04402";
	public static TREINAMENTO_DATA_ATE: string = "04403";
	public static TREINAMENTO_PARTICIPANTE: string = "04404";
	public static TREINAMENTO_NOME_FANTASIA: string = "04405";
	public static TREINAMENTO_CNPJ: string = "04406";
	public static TREINAMENTO_MODULO: string = "04407";
	public static TREINAMENTO_PRODUTO: string = "04408";
	public static TREINAMENTO_INSTRUTOR: string = "04409";
	public static TREINAMENTO_DEPARTAMENTO: string = "04410";
	public static TREINAMENTO_INSTITUICAO: string = "04411";

	/* FILTROS PARA ENTIDADE TREINAMENTO PARTICIPANTE */
	public static TREINAMENTO_PARTICIPANTE_FKIDTREINAMENTO: string = "04500";

	/* FILTROS PARA ENTIDADE TREINAMENTO DATA */
	public static TREINAMENTO_DATA_FKIDTREINAMENTO: string = "04600";

	/* FILTROS PARA ENTIDADE TREINAMENTO MODULO */
	public static TREINAMENTO_MODULO_FKIDTREINAMENTO: string = "04700";

	/* FILTROS PARA ENTIDADE USUARIO_IMPRESSORA */
	public static USUARIO_IMPRESSORA_ID_IMPRESSORA: string = "04800";
	public static USUARIO_IMPRESSORA_ID_USUARIO: string = "04801";

	/* FILTROS PARA ENTIDADE USUARIO FILTRO*/
	public static USUARIO_FILTRO_ID_USUARIO: string = "04900";

	/* FILTROS PARA ENTIDADE ORDPREV */
	public static ORDPREV_CODORD: string = "05000";
	public static ORDPREV_TECNICO: string = "05001";
	public static ORDPREV_JUSTIFICAT: string = "05002";

	/* FILTROS PARA ENTIDADE ACOMPANHAMENTO DE AGENDAMENTO */
	public static ACOMPANHA_AGENDAM_DATA_INI: string = "05100";
	public static ACOMPANHA_AGENDAM_DATA_FIM: string = "05101";
	public static ACOMPANHA_AGENDAM_DEPARTAMENTO: string = "05102";
	public static ACOMPANHA_AGENDAM_FKIDTECNICO: string = "05103";
	public static ACOMPANHA_AGENDAM_NOMETECNICO: string = "05104";

	/* FILTROS PARA ENTIDADE ESPECIALIDADE TECNICO */
	public static ESPECIALIDADE_TECNICO_CODIGO: string = "05200";
	public static ESPECIALIDADE_TECNICO_DESCRICAO: string = "05201";

	/* FILTROS PARA ENTIDADE RANK DE ATENDIMENTO */
	public static RANK_ATEND_DATA_INI: string = "05300";
	public static RANK_ATEND_DATA_FIM: string = "05301";
	public static RANK_ATEND_CLIENTE: string = "05302";
	public static RANK_ATEND_PRODUTO: string = "05303";
	public static RANK_ATEND_MODULO: string = "05304";
	public static RANK_ATEND_CATEGORIA: string = "05305";
	public static RANK_ATEND_OS_ATENDIMENTO: string = "05306";
	public static RANK_ATEND_CLASSIFICACAO: string = "05307";

	/* FILTROS PARA ENTIDADE CHECKLIST DE PRODUTO */
	public static CHECKLIST_PRODUTO_DESCRICAO: string = "05400";
	public static CHECKLIST_PRODUTO_FKIDCHECKLIST: string = "05401";
	public static CHECKLIST_PRODUTO_FKNAMEVERSION: string = "05402";

	/* FILTROS PARA ENTIDADE ATIVACAO TOTALCROSS */
	public static ATIVACAO_TOTALCROSS_CODIGO_SGSCLI: string = "05500";
	public static ATIVACAO_TOTALCROSS_RAZAO_SOCIAL: string = "05501";
	public static ATIVACAO_TOTALCROSS_MARCA: string = "05502";
	public static ATIVACAO_TOTALCROSS_MODELO: string = "05503";
	public static ATIVACAO_TOTALCROSS_IMEI: string = "05504";
	public static ATIVACAO_TOTALCROSS_SERIAL: string = "05505";
	public static ATIVACAO_TOTALCROSS_RESPONSAVEL: string = "05506";

	/* FILTROS PARA ENTIDADE TAABVEN */
	public static TABVEN_DEPARTAMENTO_ID: string = "05600";
	public static TABVEN_DATA_SITUACAO: string = "05601";
	public static TABVEN_DEPARTAMENTO_NOME: string = "05602";

	/* FILTROS PARA ENTIDADE RELEASE NOTES */
	public static RELEASE_NOTES_MILESTONE: string = "05700";
	public static RELEASE_NOTES_VERSAO_DE: string = "05701";
	public static RELEASE_NOTES_PRODUTO: string = "05702";
	public static RELEASE_NOTES_VERSAO_ATE: string = "05703";
	public static TIPO_PRODUTO: string = "05704";
	public static TIPO_PROJETO: string = "05705";

	/* FILTROS PARA ENTIDADE TABMUN */
	public static TABMUN_CLIENTE_ATIVO: string = "05800";

	/* FILTROS PARA ENTIDADE component */
	public static COMPONENT_NAME: string = "05900";

	/* FILTROS PARA ENTIDADE SALA */
	public static SALA_DESCRICAO: string = "06000";
	public static SALA_ATIVA: string = "06001";

	/* FILTROS PARA ENTIDADE PROBLEMA */
	public static PROBLEMA_PRODUTO: string = "06100";
	public static PROBLEMA_MODULO: string = "06101";
	public static PROBLEMA_CATEGORIA: string = "06102";
	public static PROBLEMA_DESCRICAO_SOLUCAO: string = "06103";
	public static PROBLEMA_TECNICO: string = "06104";

	/* FILTROS PARA ENTIDADE DADOS CLIENTE SGBI*/
	public static DADOS_CLIENTE_EXCLUIR_USUARIO: string = "06200";
	public static DADOS_CLIENTE_DATA_INICIO: string = "06201";
	public static DADOS_CLIENTE_DATA_FIM: string = "06202";
	public static DADOS_CLIENTE_CLIENTE: string = "06203";
	public static DADOS_CLIENTE_USUARIO: string = "06204";

	/* FILTROS PARA ENTIDADE CADVEI */
	public static CADVEI_SITUACAO: string = "06300";

	/* FILTROS PARA ENTIDADE CONTRATO */
	public static CONTRATO_NOME_FANTASIA: string = "06400";
	public static CONTRATO_RAZAO_SOCIAL: string = "06401";
	public static CONTRATO_CODCLI_CADCLI: string = "06402";
	public static CONTRATO_CODCLI_SGSCLI: string = "06403";
	public static CONTRATO_CNPJ: string = "06404";
	public static CONTRATO_DATA_DE: string = "06405";
	public static CONTRATO_DATA_ATE: string = "06406";

	/* FILTROS PARA ENTIDADE USUARIO ACAO */
	public static USUARIO_ACAO_ACAO: string = "06500";
	public static USUARIO_ACAO_COMPLEMENTO_ACAO: string = "06501";

	/* FILTROS PARA TIPO DE AGENDAMENTO VEICULO*/
	public static TIPO_AGENDAMENTO_VEICULO_CODIGO: string = "06600";
	public static TIPO_AGENDAMENTO_VEICULO_DESCRICAO: string = "06601";
	public static TIPO_AGENDAMENTO_VEICULO_DATA_INATIVACAO: string = "06602";

	/* FILTROS PARA ENTIDADE AGENDAMENTO VEICULO */
	public static AGENDAMENTO_VEICULO_FK_ID_VEICULO: string = "06700";
	public static AGENDAMENTO_VEICULO_INTERVALO: string = "06701";

	/* FILTROS PARA ENTIDADE ROTA*/
	public static ROTA_FK_ID_USUARIO: string = "06800";

	/* FILTROS PARA ENTIDADE ROTA CIDADE*/
	public static ROTA_CIDADE_FK_ID_ROTA: string = "06900";

	/* FILTROS PARA ENTIDADE ORDEM SERVICO NOTIFICACAO */
	public static ORDEM_SERVICO_NOTIFICACAO_ID_ORDEM_SERVICO: string = "07000";

	/* FILTROS PARA ENTIDADE USUARIO PERMISSAO */
	public static USUARIO_PERMISSAO_FK_ID_USUARIO: string = "07100";
	public static USUARIO_PERMISSAO_ABA: string = "07101";

	/* FILTROS PARA ENTIDADE USUARIO ACESSO RAPIDO */
	public static USUARIO_ACESSO_RAPIDO_ID_USUARIO: string = "07200";
	public static USUARIO_ACESSO_RAPIDO_ABA: string = "07201";

	/* FILTROS PARA ENTIDADE MONITOR DE TREINAMENTO */
	public static MONITOR_TREINAMENTO_DATA_DE: string = "07300";
	public static MONITOR_TREINAMENTO_DATA_ATE: string = "07301";

	/* FILTROS PARA ENTIDADE NODE_CHANGE*/
	public static NODE_CHANGE_TICKET: string = "07400";

	/* FILTROS PARA ENTIDADE MONITOR DE VEICULOS */
	public static MONITOR_VEICULO_DATA_DE: string = "07500";
	public static MONITOR_VEICULO_DATA_ATE: string = "07501";

	/* FILTRO PARA ENTIDADE NOTIFICACAO */
	public static NOTIFICACAO_USUARIO_DESTINO: string = "07600";
	public static NOTIFICACAO_DATA_LEITURA_IS: string = "07601";
	public static NOTIFICACAO_TELA_ACAO: string = "07602";
	public static NOTIFICACAO_PARAMETRO_MENSAGEM: string = "07603";

	/* FILTRO PARA ENTIDADE CLIENTE SEM PESQUISA */
	public static CLIENTE_SEM_PESQUISA_ATIVO: string = "07700";
	public static CLIENTE_SEM_PESQUISA_SEM_ALGUMA_PESQUISA: string = "07701";
	public static CLIENTE_SEM_PESQUISA_FANTASIA: string = "07702";
	public static CLIENTE_SEM_PESQUISA_CNPJ: string = "07703";
	public static CLIENTE_SEM_PESQUISA_CADCLI: string = "07704";
	public static CLIENTE_SEM_PESQUISA_SGSCLI: string = "07705";
	public static CLIENTE_SEM_PESQUISA_HAVING_SEM_PESQUISA: string = "07706";
	public static CLIENTE_SEM_PESQUISA_HAVING_SEM_SATISFACAO_CLIENTE: string = "07707";
	public static CLIENTE_SEM_PESQUISA_HAVING_SEM_CONTROLE_VISITA: string = "07708";
	public static CLIENTE_SEM_PESQUISA_HAVING_SEM_ATENDIMENTO_TELEFONICO: string = "07709";

	/* FILTRO PARA ENTIDADE VALIDACAO VENDA */
	public static CHECKLIST_VALIDACAOVENDA_NOMEFANTASIA: string = "07800";
	public static CHECKLIST_VALIDACAOVENDA_PRODUTO: string = "07801";
	public static CHECKLIST_VALIDACAOVENDA_TEF: string = "07802";
	public static CHECKLIST_VALIDACAOVENDA_NFE: string = "07803";
	public static CHECKLIST_VALIDACAOVENDA_RECEBEUFICHA: string = "07804";
	public static CHECKLIST_VALIDACAOVENDA_CONSULTOR: string = "07805";
	public static CHECKLIST_VALIDACAOVENDA_CONFIRMAIMP: string = "07806";
	public static CHECKLIST_VALIDACAOVENDA_DATADE: string = "07807";
	public static CHECKLIST_VALIDACAOVENDA_DATAATE: string = "07808";

	/* FILTROS PARA ENTIDADE VALIDACAO VENDA ANEXO */
	public static CHECKLIST_VALIDACAO_VENDA_ANEXO_ID_VALIDACAO_VENDA: string = "07900";

	/* FILTROS PARA ENTIDADE CATEGORIA */
	public static CATEGORIA_CODIGO: string = "08000";
	public static CATEGORIA_DESCRICAO: string = "08001";
	public static CATEGORIA_TEMPO_RESPOSTA: string = "08002";
	public static CATEGORIA_GRUPO: string = "08003";
	public static CATEGORIA_PRIORIZACAO: string = "08004";

	/*FILTROS PARA ENTIDADE FINALIZACAO IMPLANTACAO ANEXO*/
	public static FINALIZACAO_IMPLANTACAO_ANEXO_ID: string = "08100";

	/*FILTROS PARA ENTIDADE MOTIVO INATIVACAO ANEXO*/
	public static MOTIVO_INATIVACAO_ANEXO_ID: string = "08101";

	/*FILTROS PARA A ENTIDADE DE ATA REVIEW*/
	public static ATA_ACAO_CORRETIVA_IDPROJETO: string = "08200";
	public static ATA_ACAO_CORRETIVA_IDEQUIPE: string = "08201";
	public static ATA_ANALISE_RISCO_IDPROJETO: string = "08202";
	public static ATA_ANALISE_RISCO_IDEQUIPE: string = "08203";

	/* FILTROS PARA ENTIDADE TELEFONE PARCEIRO */
	public static TELEFONE_PARCEIROS_PARCEIRO: string = "08300";
	public static TELEFONE_PARCEIROS_TECNICO: string = "08301";
	public static TELEFONE_PARCEIROS_CIDADE: string = "08302";
	public static TELEFONE_PARCEIROS_UF: string = "08303";
	public static TELEFONE_PARCEIROS_IDPARCEIRO: string = "08304";

	/* FILTROS PARA ENTIDADE STATUS IMPLANTACAO */
	public static STATUS_IMPLANTACAO_DESCRICAO: string = "08400";

	/* FILTROS PARA ENTIDADE CONTROLE IMPLANTACAO */
	public static CONTROLE_IMPLANTACAO_ID: string = "08500";
	public static CONTROLE_IMPLANTACAO_OS: string = "08501";
	public static CONTROLE_IMPLANTACAO_NOME_FANTASIA: string = "08502";
	public static CONTROLE_IMPLANTACAO_CODIGO_CADCLI: string = "08503";
	public static CONTROLE_IMPLANTACAO_CODIGO_SGSCLI: string = "08504";
	public static CONTROLE_IMPLANTACAO_CONTATO: string = "08505";
	public static CONTROLE_IMPLANTACAO_DATA_CADASTRO: string = "08506";
	public static CONTROLE_IMPLANTACAO_DATA_CADASTRO_DE: string = "08507";
	public static CONTROLE_IMPLANTACAO_DATA_CADASTRO_ATE: string = "08508";
	public static CONTROLE_IMPLANTACAO_CIDADE: string = "08509";
	public static CONTROLE_IMPLANTACAO_ESTADO: string = "08510";
	public static CONTROLE_IMPLANTACAO_PRODUTO: string = "08511";
	public static CONTROLE_IMPLANTACAO_TECNICO_IMPLANTACAO: string = "08512";
	public static CONTROLE_IMPLANTACAO_STATUS_IMPLANTACAO: string = "08513";
	public static CONTROLE_IMPLANTACAO_DATA_ALTERACAO: string = "08514";
	public static CONTROLE_IMPLANTACAO_DATA_ALTERACAO_DE: string = "08515";
	public static CONTROLE_IMPLANTACAO_DATA_ALTERACAO_ATE: string = "08516";
	public static CONTROLE_IMPLANTACAO_DATA_INICIO: string = "08517";
	public static CONTROLE_IMPLANTACAO_DATA_INICIO_DE: string = "08518";
	public static CONTROLE_IMPLANTACAO_DATA_INICIO_ATE: string = "08519";
	public static CONTROLE_IMPLANTACAO_PREVISAO_IMPLANTACAO: string = "08520";
	public static CONTROLE_IMPLANTACAO_PREVISAO_IMPLANTACAO_DE: string = "08521";
	public static CONTROLE_IMPLANTACAO_PREVISAO_IMPLANTACAO_ATE: string = "08522";
	public static CONTROLE_IMPLANTACAO_DATA_FINAL: string = "08523";
	public static CONTROLE_IMPLANTACAO_DATA_FINAL_DE: string = "08524";
	public static CONTROLE_IMPLANTACAO_DATA_FINAL_ATE: string = "08525";
	public static CONTROLE_IMPLANTACAO_PROXIMA_ATUALIZACAO: string = "08526";
	public static CONTROLE_IMPLANTACAO_PROXIMA_ATUALIZACAO_DE: string = "08527";
	public static CONTROLE_IMPLANTACAO_PROXIMA_ATUALIZACAO_ATE: string = "08528";
	public static CONTROLE_IMPLANTACAO_OBSERVACAO: string = "08529";
	public static CONTROLE_IMPLANTACAO_STATUS: string = "08530";
	public static CONTROLE_IMPLANTACAO_TECNICO_PARAMETRO: string = "08531";

	/* FILTROS PARA ENTIDADE PRODUTO SITE */
	public static PRODUTO_SITE_DESCRICAO: string = "08600";

	/* FILTROS PARA ENTIDADE MODULO SITE */
	public static MODULO_SITE_DESCRICAO: string = "08700";

	/* FILTROS PARA ENTIDADE SUBMODULO SITE */
	public static SUBMODULO_SITE_DESCRICAO: string = "08800";
	public static SUBMODULO_SITE_MODULO: string = "08801";

	/* FILTROS PARA ENTIDADE PROSPECCAO FINANCEIRO NEGOCIACAO */
	public static PROSPECCAO_FINANCEIRO_NEGOCIACAO_ID_MODULO: string = "08900";
	public static PROSPECCAO_FINANCEIRO_NEGOCIACAO_ID_PROSPECCAO: string = "08901";

	/* FILTROS PARA ENTIDADE LEAD PRIMEIRAS OBJECOES */
	public static LEAD_PRIMEIRA_OBJECAO_DESCRICAO: string = "09000";

	/* FILTROS PARA ENTIDADE LEAD RESULTADO LIGACAO */
	public static LEAD_RESULTADO_LIGACAO_DESCRICAO: string = "09100";

	/* FILTROS PARA ENTIDADE LEAD NAO INTERESSADO*/
	public static LEAD_NAO_INTERESSADO_DESCRICAO: string = "09200";

	/* FILTROS PARA ENTIDADE AGENDA PROCESSO*/
	public static AGENDA_PROCESSO_DATA_INICIO: string = "09300";
	public static AGENDA_PROCESSO_TODAS_PERIODICIDADES: string = "09301";
	public static AGENDA_PROCESSO_NOME_PROCESSO: string = "09302";
	public static AGENDA_PROCESSO_DATA_CRICAO_DE: string = "09303";
	public static AGENDA_PROCESSO_DATA_CRICAO_ATE: string = "09304";
	public static AGENDA_PROCESSO_USUARIO: string = "09305";
	public static AGENDA_PROCESSO_SITUACAO: string = "09306";
	public static AGENDA_PROCESSO_PERIODICIDADE: string = "09307";
	public static AGENDA_PROCESSO_EMAIL_DESTINO: string = "09308";

	/* FILTROS PARA ENTIDADE LEAD */
	public static LEAD_NUMERO: string = "09400";
	public static LEAD_AGENTE: string = "09401";
	public static LEAD_NOME_FANTASIA: string = "09402";
	public static LEAD_CONTATO: string = "09403";
	public static LEAD_SEGMENTO: string = "09404";
	public static LEAD_ESTADO: string = "09405";
	public static LEAD_CIDADE: string = "09406";
	public static LEAD_SISTEMA_ATUAL: string = "09407";
	public static LEAD_SOFTWARE: string = "09408";
	public static LEAD_CONTATO_CONCLUIDO: string = "09409";
	public static LEAD_PRIMEIRAS_OBJECOES: string = "09410";
	public static LEAD_RESULTADO_LIGACAO: string = "09411";
	public static LEAD_DATA_DE: string = "09412";
	public static LEAD_DATA_ATE: string = "09413";

	/* FILTROS PARA ENTIDADE HISTORICO OS */
	public static HISTORICO_OS_TIPO: string = "10000";
	public static HISTORICO_OS_DATA_DE: string = "10001";
	public static HISTORICO_OS_DATA_ATE: string = "10002";
	public static HISTORICO_OS_ANO: string = "10003";
	public static HISTORICO_OS_MES: string = "10004";

	/* FILTROS PARA ENTIDADE PRODUTO SITE */
	public static DESCONTO_ESTADO_SITE_NOME_ESTADO: string = "10101";

	/* FILTROS PARA ENTIDADE PROBLEMA SOLUCAO HISTORICO */
	public static PROBLEMA_SOLUCAO_HISTORICO_ID_PROBLEMA_SOLUCAO: string = "10200";

	/* FILTROS PARA ENTIDADE NFE SITE */
	public static NFE_SITE_DESCRICAO: string = "10300";

	/* FILTROS PARA ENTIDADE TEF SITE */
	public static TEF_SITE_DESCRICAO: string = "10400";

	/* FILTROS PARA CRITERIO PESQUISA */
	public static CRITERIO_PESQUISA_CODIGO_CLASSIFICACAO: string = "10500";

	/* FILTROS PARA ENTIDADE INFORMACOES CLIENTES */
	public static INFORMACOES_CLIENTES_SGSCLI: string = "10600";
	public static INFORMACOES_CLIENTES_CADCLI: string = "10601";
	public static INFORMACOES_CLIENTES_NOME_FANTASIA: string = "10602";
	public static INFORMACOES_CLIENTES_TIPO: string = "10603";
	public static INFORMACOES_CLIENTES_ESTADO: string = "10604";
	public static INFORMACOES_CLIENTES_CIDADE: string = "10605";
	public static INFORMACOES_CLIENTES_CATEGORIA: string = "10606";
	public static INFORMACOES_CLIENTES_TECNICO_RESPONSAVEL: string = "10607";
	public static INFORMACOES_CLIENTES_ULTIMA_PESQUISA: string = "10608";
	public static INFORMACOES_CLIENTES_ULTIMA_PESQUISA_DATA_DE: string = "10609";
	public static INFORMACOES_CLIENTES_ULTIMA_PESQUISA_DATA_ATE: string = "10610";
	public static INFORMACOES_CLIENTES_ULTIMA_VISITA: string = "10611";
	public static INFORMACOES_CLIENTES_ULTIMA_VISITA_DATA_DE: string = "10612";
	public static INFORMACOES_CLIENTES_ULTIMA_VISITA_DATA_ATE: string = "10613";
	public static INFORMACOES_CLIENTES_DATA_OS_VELHA: string = "10614";
	public static INFORMACOES_CLIENTES_DATA_OS_VELHA_DATA_DE: string = "10615";
	public static INFORMACOES_CLIENTES_DATA_OS_VELHA_DATA_ATE: string = "10616";

	/* FILTROS PARA ENTIDADE PRODUTOSG */
	public static PRODUTOSG_CNPJ: string = "10700";
	public static PRODUTOSG_CODIGO_PRODUTO: string = "10701";

	/* FILTROS PARA ENTIDADE IMPLANTACAO_HISTORICO */
	public static IMPLANTACAO_HISTORICO_ID_IMPLANTACAO: string = "10800";

	/* FILTROS PARA ENTIDADE PROSPECCAO PESQUISA */
	public static PROSPECCAO_PESQUISA_ID: string = "10900";
	public static PROSPECCAO_PESQUISA_FK_ID_USUARIO: string = "10901";

	/* FILTROS PARA ENTIDADE CLEANCODE */
	public static CLEANCODE_ID_PRODUTO: string = "12000";
	public static CLEANCODE_NOME_STATUS: string = "12001";
	public static CLEANCODE_ID_USUARIO_CRIACAO: string = "12035";
	public static CLEANCODE_ID_USUARIO_ULTIMA_MODIFICACAO: string = "12036";
	public static CLEANCODE_DATA_CRIACAO: string = "12037";
	public static CLEANCODE_DATA_ULTIMA_MODIFICACAO: string = "12038";
	public static CLEANCODE_DESCRICAO: string = "12039";
	public static CLEANCODE_COMBO_VALOR_FIXO: string = "12040";
	public static CLEANCODE_COMBO_VALOR_DEPENDENCIA: string = "12041";

	/* FILTROS PARA ENTIDADE USO SISTEMA */
	public static USO_SISTEMA_CODIGO: string = "11000";
	public static USO_SISTEMA_RAZAO_SOCIAL: string = "11001";
	public static USO_SISTEMA_NOME_FANTASIA: string = "11002";
	public static USO_SISTEMA_CPF_CNPJ: string = "11003";
	public static USO_SISTEMA_RESPONSAVEL: string = "11004";
	public static USO_SISTEMA_PARCEIRO: string = "11005";
	public static USO_SISTEMA_CONTATO: string = "11006";
	public static USO_SISTEMA_TEM_CONSULTORIA: string = "11007";
	public static USO_SISTEMA_CONSULTORIA: string = "11008";
	public static USO_SISTEMA_REGIME_FISCAL: string = "11009";
	public static USO_SISTEMA_QUESTAO: string = "11010";
	public static USO_SISTEMA_RESPOSTA: string = "11011";
	public static USO_SISTEMA_DATA_DE: string = "11012";
	public static USO_SISTEMA_DATA_ATE: string = "11013";
	public static USO_SISTEMA_GRUPO_PESQUISA: string = "11014";

	/* FILTROS PARA ENTIDADE EQUIPAMENTO */
	public static EQUIPAMENTO_CODIGO: string = "12100";
	public static EQUIPAMENTO_NOME: string = "12101";

	/* FILTROS PARA ENTIDADE CADASTRO_EQUIPAMENTO */
	public static CADASTRO_EQUIPAMENTO_CODIGO: string = "12200";
	public static CADASTRO_EQUIPAMENTO_TIPO: string = "12201";
	public static CADASTRO_EQUIPAMENTO_MODELO: string = "12202";
	public static CADASTRO_EQUIPAMENTO_MARCA: string = "12203";
	public static CADASTRO_EQUIPAMENTO_DESCRICAO: string = "12204";

	/* FILTROS PARA ENTIDADE AGENDAMENTO RAPIDO */
	public static AGENDAMENTO_RAPIDO_USUARIO: string = "12300";
	public static AGENDAMENTO_RAPIDO_DEPARTAMENTO: string = "12301";
	public static AGENDAMENTO_RAPIDO_TIPO_NOME: string = "12302";

	/* FILTROS PARA ENTIDADE ENVIO MULTIPLOS EMAILS ANEXO */
	public static EMAIL_ANEXO_ID_ENVIO: string = "12400";

	/* FILTROS PARA ENTIDADE PRIORIZACAO */
	public static PRIORIZACAO_ID: string = "12500";
	public static PRIORIZACAO_DESCRICAO: string = "12501";
	public static PRIORIZACAO_CATEGORIA: string = "12502";
	public static PRIORIZACAO_DESCRICAO_NORMALIZADO: string = "12503";
	public static PRIORIZACAO_CATEGORIA_NORMALIZADO: string = "12504";

	/* FILTROS PARA ENTIDADE ENVIO MULTIPLOS EMAILS */
	public static EMAIL_ASSUNTO: string = "12600";
	public static EMAIL_DESCRICAO: string = "12601";
	public static EMAIL_DE: string = "12602";
	public static EMAIL_ATE: string = "12603";
	public static EMAIL_CODIGO_CLIENTE: string = "12604";
	public static EMAIL_CODIGO_SGSCLI: string = "12605";

	/* FILTROS PARA CADASTRO REDE */
	public static REDE_CODIGO: string = "12700";
	public static REDE_DESCRICAO: string = "12701";
	public static REDE_ID: string = "12702";
	public static REDE_ID_CLIENTE: string = "12703";

	/* FILTROS PARA PARAMETRO DEPARTAMENTO */
	public static PARAMETRO_DEPARTAMENTO_FK_ID_DEPARTAMENTO: string = "12800";
	public static PARAMETRO_DEPARTAMENTO_PADRAO: string = "12801";

	/* FILTROS PARA TIPO PRAZO PREVISAO OS */
	public static TIPO_PRAZO_INTERNO: string = "13000";
	public static TIPO_PRAZO_ENTREGA_CLIENTE: string = "13001";

	/* FILTROS PARA SITUACAO */
	public static SITUACAO_ATIVA: string = "13200";
	public static SITUACAO_INATIVA: String = "13200";

	/* FILTROS PARA ENTIDADE EQUIPE QUALIDADE */
	public static EQUIPE_QUALIDADE_DESCRICAO: string = "14000";
	public static EQUIPE_QUALIDADE_SITUACAO: string = "14001";
	public static EQUIPE_QUALIDADE_ID: string = "14002";

	/* FILTROS PARA ENTIDADE PROJETO EQUIPE QUALIDADE */
	public static PROJETO_EQUIPE_QUALIDADE_MILESTONE: string = "14100";
	public static PROJETO_EQUIPE_QUALIDADE_DATA_DE: string = "14101";
	public static PROJETO_EQUIPE_QUALIDADE_DATA_ATE: string = "14102";

	/* FILTROS PARA TIPO DE SERVIÇO */
	public static TIPO_SERVICO_CODIGO: string = "14103";

	/* FILTROS PARA PARCEIROS */
	public static PARCEIRO_ATIVO: string = "14104";

	/* FILTROS PARA ATIVIDADE GERAL */
	public static ATIVIDADE_GERAL_ATIVO: string = "14500";

	/* FILTROS PARA SUPTEC */
	public static SUPTEC_PRIORIDADE: string = "15000";

	/* FILTROS PARA AGRUPAMENTO DE AGENDAMENTO */
	public static AGRUPAMENTO_AGENDAMENTO_CODIGO: string = "15500";
	public static AGRUPAMENTO_AGENDAMENTO_NOME: string = "15501";

	/* FILTROS PARA MOTIVO OS NAO ACEITA */
	public static MOTIVO_OS_NAO_ACEITA_CODIGO: string = "16000";
	public static MOTIVO_OS_NAO_ACEITA_DESCRICAO: string = "16001";

	/* FILTROS PARA COMPILACAO HARBOUR */
	public static COMPILACAO_TIMESTAMP: string = "17000";
	public static COMPILACAO_ID: string = "17001";
	public static COMPILACAO_COMMAND: string = "17002";
	public static COMPILACAO_OUTPUTTYPE: string = "17003";
	public static COMPILACAO_STATE: string = "17004";
	public static COMPILACAO_RESULT: string = "17005";
	public static COMPILACAO_OUTPUT: string = "17006";
	public static COMPILACAO_PRIORITY: string = "17007";
	public static COMPILACAO_OUTPUTFILE: string = "17008";
	public static COMPILACAO_REVISION: string = "17009";
	public static COMPILACAO_SUBPATH: string = "17010";
	public static COMPILACAO_IDVERSION: string = "17011";
	public static COMPILACAO_NAME: string = "17012";
	public static COMPILACAO_OPERATINGSYSTEM: string = "17013";
	public static COMPILACAO_COMPILER: string = "17014";

	public static COMPILACAO_TIMESTAMP_REGEXP: string = "17015";
	public static COMPILACAO_ID_REGEXP: string = "17016";
	public static COMPILACAO_COMMAND_REGEXP: string = "17017";
	public static COMPILACAO_OUTPUTTYPE_REGEXP: string = "17018";
	public static COMPILACAO_STATE_REGEXP: string = "17019";
	public static COMPILACAO_RESULT_REGEXP: string = "17020";
	public static COMPILACAO_OUTPUT_REGEXP: string = "17021";
	public static COMPILACAO_PRIORITY_REGEXP: string = "17022";
	public static COMPILACAO_OUTPUTFILE_REGEXP: string = "17023";
	public static COMPILACAO_REVISION_REGEXP: string = "17024";
	public static COMPILACAO_SUBPATH_REGEXP: string = "17025";
	public static COMPILACAO_IDVERSION_REGEXP: string = "17026";
	public static COMPILACAO_NAME_REGEXP: string = "17027";
	public static COMPILACAO_OPERATINGSYSTEM_REGEXP: string = "17028";
	public static COMPILACAO_COMPILER_REGEXP: string = "17029";

	/* FILTROS PARA ENTIDADE CONSULTA_SGDFE */
	public static CONSUMO_INDEVIDO_DFE_CODIGO: string = "19000";
	public static CONSUMO_INDEVIDO_DFE_DESCRICAO: string = "19001";

	/* FILTROS PARA ENTIDADE FUSO_HORARIO_POR_UF */
	public static FUSO_HORARIO_POR_UF_CODIGO: string = "20000";
	public static FUSO_HORARIO_POR_UF_ANO: string = "20001";

	/* FILTROS PARA ENTIDADE QUESTIONARIO_ALTERACAO_OUTRA_EQUIPE */
	public static QUESTIONARIO_ALTERACAO_OUTRA_EQUIPE_ID: string = "21000";
	public static QUESTIONARIO_ALTERACAO_OUTRA_EQUIPE_IDS: string = "21001";
	public static QUESTIONARIO_ALTERACAO_OUTRA_EQUIPE_TICKET: string = "21002";
	public static QUESTIONARIO_ALTERACAO_OUTRA_EQUIPE_VISUALIZADO: string = "21003";
	public static QUESTIONARIO_ALTERACAO_OUTRA_EQUIPE_EXISTE: string = "21004";
	public static QUESTIONARIO_ALTERACAO_OUTRA_EQUIPE_IMPLEMENTACAO: string = "21005";
	public static QUESTIONARIO_ALTERACAO_OUTRA_EQUIPE_OBSERVACAO: string = "21006";

	/* FILTROS PARA ENTIDADE NOTAS TÉCNICAS */
	public static NOTAS_TECNICAS_TITULO: string = "21100";
	public static NOTAS_TECNICAS_DESCRICAO: string = "21101";
	public static NOTAS_TECNICAS_ESTADO: string = "21102";
	public static NOTAS_TECNICAS_DATA_INICIAL: string = "21103";
	public static NOTAS_TECNICAS_ID: string = "21104";

	/* FILTROS PARA ENTIDADE ORIGEM_PROSPECCAO */
	public static ORIGEM_PROSPECCAO_CODIGO: string = "21200";
	public static ORIGEM_PROSPECCAO_DESCRICAO: string = "21201";

	/* FILTROS PARA ENTIDADE ACAO_PROSPECCAO */
	public static ACAO_COMERCIAL_CODIGO: string = "21400";
	public static ACAO_COMERCIAL_DESCRICAO: string = "21401";

	public static VINCULO_EMPRESA_PARCEIRA_FKIDPRODUTORJK: string = "21500";
	public static VINCULO_EMPRESA_PARCEIRA_FKIDPRODUTOSG: string = "21501";
	public static VINCULO_EMPRESA_PARCEIRA_FKIDMODULOSG: string = "21502";

	/* FILTROS PARA ENTIDADE CERTIFICADO ITAU */
	public static CERTIFICADO_ITAU_STATUS_DIFERENT_DE: string = "21600";

	/* FILTROS PARA ENTIDADE TIPO ATENDIMENTO */
	public static TIPO_ATENDIMENTO_CODIGO: string = "21700";
	public static TIPO_ATENDIMENTO_DESCRICAO: string = "21701";

	/* FILTRO PARA ENTIDADE TIPO LISTAGEM MONITOR DA QUALIDADE */
	public static AGENDAMENTO_TECNICO_FK_ID_TECNICO_QUALIDADE: string = "21800";

}
