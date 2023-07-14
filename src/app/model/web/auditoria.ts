export class Auditoria {

  _explicitType: string = 'web.Auditoria';
  id: number;
  fkIdProjeto: number;
  data: string;
  realizado: string;
  summaryTicket: string;

  constructor(id?: number,
              fkIdProjeto?: number,
              data?: string,
              realizado?: string,
              summaryTicket?: string) {
    this.id = id || 0;
    this.fkIdProjeto = fkIdProjeto || 0;
    this.data = data || '';
    this.realizado = realizado || '';
    this.summaryTicket = summaryTicket || '';
  }
}
