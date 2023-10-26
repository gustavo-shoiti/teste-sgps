
export class TicketCustom {

  _explicitType: string = 'trac.TicketCustom';

  static NAME_REVISAO_ORIGEM_RETORNO: string = "revisaoorigemretorno";
  static NAME_REVISAR_MANUAL: string = "RevisarManual";

  ticket: number;
	name: String;
  value: String;

	constructor(ticket?: number,
              name?: String,
              value?: String) {
    this.ticket = ticket || 0;
    this.name = name || '';
    this.value = value || '';
	}

}
