import {TipoPrazoPrevisao} from '../web/tipo-prazo-previsao';

export class Ordprev {

  _explicitType: string = 'sgps.Ordprev';

  sr_recno: number;
 codord: number;
 usuario: string;
 horainclus: string;
 data: string;
 dataversao: string;
 justificat: string;
 fkTipPrazo: number;
 tipoPrazoPrevisao: TipoPrazoPrevisao;

  constructor(sr_recno: number = 0,
              codord: number = 0,
              usuario?: string,
              horainclus?: string,
              data?: string,
              dataversao?: string,
              justificat?: string,
              fkTipPrazo: number = 0,
              tipoPrazoPrevisao: TipoPrazoPrevisao = new TipoPrazoPrevisao,
    ) {
		this.sr_recno = sr_recno;
		this.codord = codord;
		this.usuario = usuario || '';
		this.horainclus = horainclus || '';
		this.data = data || '';
		this.dataversao = dataversao || '';
		this.justificat = justificat || '';
		this.fkTipPrazo = fkTipPrazo;
		this.tipoPrazoPrevisao = tipoPrazoPrevisao;
	}

}
