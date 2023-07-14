
export class TicketChange{

  public static TIPO_ENCERRAMENTO_PROJETO: string = 'Encerramento do Projeto';
  public static TIPO_ALTERACAO_TICKET: string = "Alteração Ticket";
  public static TIPO_RETROSPECTIVA: string = "Retrospectiva";
  public static TIPO_REUNIAO_MENSAL: string = "Reuniao Mensal";
  public static TIPO_REUNIAO_SEMANAL: string = "Reuniao Semanal";
  public static TIPO_SP1_2: string = "SP1/2"
  public static TIPO_REVIEW: string = "Review";


  _explicitType: string = 'trac.TicketChange';

  ticket: number;
  author: string;
  field: string;
  newValue: string;
  enviaEmail: boolean;
  enviarEmailParaGrupo: boolean;
  emailsDosParticipantes: any[];
  tipo: string;
  data: string;
  emailStatusEnvio: string;
  emailStatusEnvioParaGrupo: string;
  sprint: number;
  milestone: string;

  constructor(ticket?: number,
              author?: string,
              field?: string,
              newValue?: string,
              enviaEmail?: boolean,
              enviarEmailParaGrupo?: boolean,
              emailsDosParticipantes?: any[],
              tipo?: string,
              data?: string,
              emailStatusEnvio?: string,
              emailStatusEnvioParaGrupo?: string,
              sprint?: number,
              milestone?: string) {
    this.ticket = ticket || 0;
    this.author = author || '';
    this.field = field || '';
    this.newValue = newValue || '';
    this.enviaEmail = enviaEmail || false;
    this.enviarEmailParaGrupo = enviarEmailParaGrupo || false;
    this.emailsDosParticipantes = emailsDosParticipantes || [];
    this.tipo = tipo || '';
    this.data = data || '';
    this.emailStatusEnvio = emailStatusEnvio || '';
    this.emailStatusEnvioParaGrupo = emailStatusEnvioParaGrupo || '';
    this.sprint = sprint || 0;
    this.milestone = milestone || '';
  }

}
