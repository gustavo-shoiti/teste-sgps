export class Protec {

  _explicitType: string = 'sgps.Protec';

  codord: number;
  data: string;
  hora: string;
  tecnico: number;
  nomeTecnico: string;
  dataini: string;
  horaini: string;
  datafim: string;
  horafim: string;
  codsit: number;
  descricaoSituacao: string;
  descricaoCategoria: string;
  sr_recno: number;
  usuario: string;
  codcat: number;

	constructor(codord: number = 0,
              data?: string,
              hora?: string,
              tecnico?: number,
              nomeTecnico: string = "",
              dataini?: string,
              horaini?: string,
              datafim?: string,
              horafim?: string,
              codsit: number = 0,
              descricaoSituacao?: string,
              descricaoCategoria?: string,
              sr_recno: number = 0,
              usuario?: string,
              codcat: number = 0
    ) {
		this.codord = codord || 0;
		this.data = data || '';
		this.hora = hora || '';
		this.tecnico = tecnico || 0;
		this.nomeTecnico = nomeTecnico || '';
		this.dataini = dataini || '';
		this.horaini = horaini || '';
		this.datafim = datafim || '';
		this.horafim = horafim || '';
		this.codsit = codsit || 0;
		this.descricaoSituacao = descricaoSituacao || '';
		this.descricaoCategoria = descricaoCategoria || '';
		this.sr_recno = sr_recno || 0;
		this.usuario = usuario || '';
		this.codcat = codcat || 0;
	}

}

