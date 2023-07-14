
export class TicketCustom {

  _explicitType: string = 'trac.TicketCustom';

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
