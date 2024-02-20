import { Parametro } from './../model/web/parametro';
import { ParametroConst } from '../const/parametro-const';
import { ParametroStorageService } from '../storage/web/parametro-storage.service';

export class ParametroUtil {

  static getList(): Array<Parametro> {
    let params = new Array<Parametro>();
    params.push(new Parametro(0, ParametroConst.GRUPO_MONITOR_OPERACAO, ParametroConst.PARAMETRO_TEMPO_MAXIMO_ATENDIMENTO_TELEFONE, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_MONITOR_OPERACAO, ParametroConst.PARAMETRO_TEMPO_MAXIMO_ATENDIMENTO_CHAT, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_MONITOR_OPERACAO, ParametroConst.PARAMETRO_TEMPO_MAXIMO_ATENDIMENTO_SUPORTE_REMOTO, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_MONITOR_OPERACAO, ParametroConst.PARAMETRO_TEMPO_MAXIMO_ATENDIMENTO_RETORNO, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_MONITOR_OPERACAO, ParametroConst.PARAMETRO_ESTACAO_USUARIO_MONITOR_TV, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_MONITOR_OPERACAO, ParametroConst.PARAMETRO_INTERVALO_ATUALIZACAO_MONITOR_OPERACAO, '', '5'));
    params.push(new Parametro(0, ParametroConst.GRUPO_MONITOR_OPERACAO, ParametroConst.PARAMETRO_INTERVALO_GRAVACAO_AUTOMATICA_ORDEM_SERVICO, '', '5'));
    params.push(new Parametro(0, ParametroConst.GRUPO_MONITOR_OPERACAO, ParametroConst.PARAMETRO_TEMPO_MAXIMO_AGENDAMENTO_CAFE, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_DEPARTAMENTO_DESENVOLVIMENTO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_DEPARTAMENTO_QUALIDADE_INOVACAO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_CAFE, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_OUTRO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_DEPARTAMENTO_SUPORTE, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_DEPARTAMENTO_SUPORTE_ANALISE, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_AJUDA_SUPORTE, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_ATENDIMENTO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_PLANTAO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_APONTAMENTO_CORRECAO_ERRO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_CONTROLE_VISITA, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_DESLOCAMENTO_CONTROLE_VISITA, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_CODCLI_CONTROLE_VISITA, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_CAFE_PROGRAMADO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_ATUALIZACAO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_BANHEIRO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_REVIEW, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_APONTAMENTO_DESENVOLVIMENTO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_APONTAMENTO_CAFE, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_APONTAMENTO_GINASTICA, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_APONTAMENTO_CLEAN_CODE, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_APONTAMENTO_AUDITORIA_DD, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_TIPO_RETRABALHO_ERRO, '', ''));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_TEMPO_PESQUISA, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_DEPARTAMENTO_COMERCIAL, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_PROSPECCAO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_SATISFACAO_CLIENTE_DIAS, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_ATENDIMENTO_TELEFONICO_DIAS, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_CONTROLE_VISITA_DIAS, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_TEMPO_ALERTA_AGENDAMENTO, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_INTERVALO_ATUALIZACAO_NOTIFICACAO, '', '10'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_APONTAMENTO_TESTE, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_TEMPO_ATUALIZACAO_LISTAGEM_TELEFONE, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_TREINAMENTO_INSTRUTOR, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_TREINAMENTO_PARTICIPANTE, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_USUARIO_RETORNO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_STATUS_PROSPECCAO_COMERCIAL, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_CIDADE_PADRAO_SGROTA_COMERCIAL, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_AGENDAMENTO_CHECKLIST, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_CATEGORIA_OS_IMPLANTACAO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_CATEGORIA_OS_DESTACAR_NOTIFICACOES, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITA_MOTIVO_NAO_ACEITA, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_CATEGORIA_OS_SOLICITAR_MOTIVO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_SITUACAO_OS_SOLICITAR_MOTIVO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_ATRIBUICOES, ParametroConst.PARAMETRO_SITUACAO_OS_SUBIR_VERSAO, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_EMPRESA_PARCEIRA, ParametroConst.PARAMETRO_PARCEIRO_SITUACAO_PASSAR_OS_SG, '', '-1'));
    params.push(new Parametro(0, ParametroConst.GRUPO_EMPRESA_PARCEIRA, ParametroConst.PARAMETRO_PARCEIRO_CLIENTE_OS, '', ''));
    params.push(new Parametro(0, ParametroConst.GRUPO_EMPRESA_PARCEIRA, ParametroConst.PARAMETRO_PARCEIRO_EMAIL_ACOMPANHAMENTO_OS, '', ''));
    params.push(new Parametro(0, ParametroConst.GRUPO_EMPRESA_PARCEIRA, ParametroConst.PARAMETRO_PARCEIRO_MODULO_OS, '', ''));
    params.push(new Parametro(0, ParametroConst.GRUPO_EMPRESA_PARCEIRA, ParametroConst.PARAMETRO_PARCEIRO_PRODUTO_OS, '', ''));
    params.push(new Parametro(0, ParametroConst.GRUPO_EMPRESA_PARCEIRA, ParametroConst.PARAMETRO_PARCEIRO_SITUACAO_OS, '', ''));
    params.push(new Parametro(0, ParametroConst.GRUPO_EMPRESA_PARCEIRA, ParametroConst.PARAMETRO_PARCEIRO_TECNICO_OS, '', ''));
    params.push(new Parametro(0, ParametroConst.GRUPO_EMPRESA_PARCEIRA, ParametroConst.PARAMETRO_PARCEIRO_CODIGO_SITUACAO_FINALIZAR_OS_SG, '', ''));
    params.push(new Parametro(0, ParametroConst.GRUPO_EMPRESA_PARCEIRA, ParametroConst.PARAMETRO_AUTOMATICO_PRODUTO_OS_TREINAMENTO, '', ''));
    params.push(new Parametro(0, ParametroConst.GRUPO_EMPRESA_PARCEIRA, ParametroConst.PARAMETRO_AUTOMATICO_MODULO_OS_TREINAMENTO, '', ''));
    params.push(new Parametro(0, ParametroConst.GRUPO_EMPRESA_PARCEIRA, ParametroConst.PARAMETRO_AUTOMATICO_CATEGORIA_OS_TREINAMENTO, '', ''));
    params.push(new Parametro(0, ParametroConst.GRUPO_EMPRESA_PARCEIRA, ParametroConst.PARAMETRO_AUTOMATICO_TECNICO_OS_TREINAMENTO, '', ''));
    params.push(new Parametro(0, ParametroConst.GRUPO_EMPRESA_PARCEIRA, ParametroConst.PARAMETRO_AUTOMATICO_SITUACAO_OS_TREINAMENTO, '', ''));
    params.push(new Parametro(0, ParametroConst.GRUPO_CONTRATO, ParametroConst.PARAMETRO_VALORPDV, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_CONTRATO, ParametroConst.PARAMETRO_SALARIOMINIMO, '', '0'));
    params.push(new Parametro(0, ParametroConst.GRUPO_MONITOR_OPERACAO, ParametroConst.PARAMETRO_INTERVALO_ATUALIZACAO_MONITOR_OPERACAO_TV, '', '15'));
    return params;
  }

  static procurarParametro(parametros: Parametro[], valor: string) {
    let parametro: Parametro = new Parametro();
    parametros.forEach(paran => {
      if (paran.nomeParametro == valor) {
        parametro = paran;
      } else {
        parametro = new Parametro;
      }
    });

    return parametro;
  }

  public static findObjetosPorNomesParametros(paramStorage: ParametroStorageService, ...nomesParametros: ParametroConst[]) {
    const paramStorageService = paramStorage.get()
    const objetosAssociativos = new Map<ParametroConst, Parametro | undefined>();

    for (const nomeParametro of nomesParametros) {
      const parametroEncontrado = paramStorageService.find((parametro: Parametro) => parametro.nomeParametro === nomeParametro);

      objetosAssociativos.set(nomeParametro, parametroEncontrado);
    }
    return objetosAssociativos;
  }

}
