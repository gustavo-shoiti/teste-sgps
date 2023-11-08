import { DateField } from './../../util/date-field-util';
import { Feriado } from './../../model/web/feriado';
import { FunctionsUtil } from 'src/app/util/functions-util';
import { AlertService } from 'src/app/service/shared/alert.service';
import { Projeto } from 'src/app/model/web/projeto';
import { ServiceConst } from './../../const/service-const';
import { ResponseAmf } from './../../model/shared/response-amf';
import { AmfAbstractService } from '../amf.abstract.service';
import { Injectable } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { TokenCookieService } from 'src/app/cookie/token-cookie.service';

@Injectable({
  providedIn: 'root'
})
export class UtilitarioService extends AmfAbstractService<ResponseAmf>{

  constructor(_cookieService: CookieService) {
    super(UtilitarioService.name, ServiceConst.UTILITARIO,new TokenCookieService(_cookieService));
  }

  dataAtual(formatoData: string) {
    return super.invoke('dataAtual', [formatoData])
  }

  horarioAtual(formatoHora: String) {
    return super.invoke('horarioAtual', [formatoHora])
  }

  dataHoraAtual() {
    return super.invoke('dataHoraAtual', [])
  }

  getSprint(data: Date, projeto: Projeto) {
    if(!projeto.fkIdWebEquipe)
      return 0;

    let sprint: number = 0;
    let dataInicioProjeto: Date = new Date(projeto.dtInicioProj);
    let dataFimProjeto: Date = new Date(projeto.dtFimProj);

    let numeroSemanaData: number;
    let numeroSemanaFimProjeto: number;

    if (dataInicioProjeto.getFullYear() < dataFimProjeto.getFullYear()) {
      numeroSemanaFimProjeto = this.getNumeroSemana(dataFimProjeto, true);
    } else {
      numeroSemanaFimProjeto = this.getNumeroSemana(dataFimProjeto);
    }

    if (dataInicioProjeto.getFullYear() < data.getFullYear()) {
      numeroSemanaData = this.getNumeroSemana(data, true);
    } else {
      numeroSemanaData = this.getNumeroSemana(data);
    }

    if (this.dataPertenceAoProjeto(data, dataInicioProjeto, dataFimProjeto)) {
      sprint = 4 - (numeroSemanaFimProjeto - numeroSemanaData);
    } else {
      let alert = new AlertService();
      alert.message("Atenção", "Data (" + data.getDate() + "/" + data.getMonth() + "/" + data.getFullYear() + ") não pertence ao projeto " + projeto.milestoneAtivo + " (" + dataInicioProjeto.getDate() + "/" + dataInicioProjeto.getMonth() + "/" + dataInicioProjeto.getFullYear() + " até " + dataFimProjeto.getDate() + "/" + dataFimProjeto.getMonth() + "/" + dataFimProjeto.getFullYear() + ").");
    }

    if (sprint > 4) {
      return 4;
    } else if (sprint <= 0) {
      return 0;
    } else {
      return sprint;
    }
  }

  dataPertenceAoProjeto(data: Date, dataInicio: Date, dataFim: Date): Boolean {
    return FunctionsUtil.diasDeDiferenca(dataInicio, data) >= 0 && FunctionsUtil.diasDeDiferenca(data, dataFim) >= 0;
  }

  getNumeroSemana(data: Date, usa13Mes: Boolean = false) {
    let ultimoDiaMes: any = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    let ano: number = usa13Mes ? data.getFullYear() - 1 : data.getFullYear();
    let mes: number = usa13Mes ? 12 : data.getMonth();
    let anoBissexto: Boolean = (ano % 4 == 0) && (ano % 100 != 0) || (ano % 100 == 0) && (ano % 400 == 0);
    let totalDias: number = 0;
    let diasIniciaisDaSemanaDoAno: number = 0;

    let primeiraDataAno: Date = new Date(ano + "/01/01");
    let primeiroDiaAno: number = primeiraDataAno.getDay();

    if (anoBissexto) {
      ultimoDiaMes[1]++; //se for ano bissexto, adicionar um dia em fevereiro
    }


    if (primeiroDiaAno == 0) {
      primeiroDiaAno = 7;  // atribuimos ao domingo o valor 7, em vez de 0, para facilitar o cálculo abaixo
    }

    if (primeiroDiaAno != 1) { // a semana começa na segunda-feira. Se for segunda, não fazemos nada
      diasIniciaisDaSemanaDoAno = 7 - primeiroDiaAno + 1;
    }

    //somar dias dos meses anteriores
    for (let i: number = 0; i < mes; i++) {
      totalDias += ultimoDiaMes[i];
    }

    //somar a quantidade de dias do mês até o dia referente
    totalDias += data.getDate();

    //retorna o número da semana do ano
    return Math.ceil((totalDias - diasIniciaisDaSemanaDoAno) / 7);
  }

  calcularUltimoDiaTrabalhado(feriados: Feriado[], dataAtual: Date): Date {
    let doisDiasAtras: Date = new Date(dataAtual.getFullYear(), dataAtual.getMonth(), dataAtual.getDate(), 12);

    //volta um dia pra começar a fazer as contas
    this.adicionarDias(doisDiasAtras, -1);

    // //se o dia for sábado ou domingo, volta um dia
    while (doisDiasAtras.getDay() == 0 || doisDiasAtras.getDay() == 6) {
      //TALVES PRECISE ALTERAR TESTAR DEPOIS
      this.adicionarDias(doisDiasAtras, -1);
    }

    feriados.forEach((feriado: Feriado) => {
      if (feriado.data == DateField.dateToString(doisDiasAtras, "YYYY/MM/DD", doisDiasAtras.toString())) {
        this.adicionarDias(doisDiasAtras, -1);
      }

      //se o dia antes do feriado for sábado ou domingo, volta um dia
      while (doisDiasAtras.getDay() == 0 || doisDiasAtras.getDay() == 6) {
        this.adicionarDias(doisDiasAtras, -1);
      }

      if (feriado.data <= DateField.dateToString(doisDiasAtras, "YYYY/MM/DD", doisDiasAtras.toString()) && doisDiasAtras.getDay() != 6 && doisDiasAtras.getDay() != 0) {
        doisDiasAtras.setHours(0);
        return doisDiasAtras;
      }
      return '';
    })

    // se depois de calcular todos os sábados, domingos e feriados ainda for sábado ou domingo, volta um dia.
    while (doisDiasAtras.getDay() == 0 || doisDiasAtras.getDay() == 6) {
      doisDiasAtras = this.adicionarDias(doisDiasAtras, -1);
    }

    // doisDiasAtras.setHours(0);
    return doisDiasAtras;
  }

  calcularDatasNaoTrabalhadas( feriados: Feriado[], dataAtual?: Date ): any[] {
    var desabilitarDatas = new Array();

    // desabilita os feriados no dataField
    feriados.forEach((feriado: Feriado) => {
      desabilitarDatas.push(new Date (DateField.dateFormat(feriado.data, "YYYY/MM/DD")));
    })
    return desabilitarDatas;
  }

  adicionarDias(data: Date, dias: number): Date {
    const MILISEGUNDO_DIA = 1000 * 60 * 60 * 24;
    const MILISEGUNDO_MINUTO = 1000 * 60;

    var proxData: Date = new Date(data.getTime() + (dias * MILISEGUNDO_DIA));

    // Validação para alteração de timezone:
    // Verão para Normal: 01/01/2014 00:00:00 +1 dia = 01/01/2014 23:00:00 + 1h = 02/01/2014
    // ---
    // Normal para Verão: 01/01/2014 00:00:00 +1 dia = 02/01/2014 01:00:00. Não é possivel voltar a hora pois nesta condiçao irá voltar o dia para 01/01/2014 23:00:00
    var milisegundosDiferencaFusoHorario: number = ((proxData.getTimezoneOffset() - data.getTimezoneOffset()) * MILISEGUNDO_MINUTO);
    if (milisegundosDiferencaFusoHorario > 0) {
      proxData.setTime(proxData.getTime() + milisegundosDiferencaFusoHorario);
    } else if (milisegundosDiferencaFusoHorario < 0) {
      if (proxData.getDate() == new Date(proxData.getTime() + milisegundosDiferencaFusoHorario).getDate()) {
        proxData.setTime(proxData.getTime() + milisegundosDiferencaFusoHorario);
      }
    }
    data.setTime(proxData.getTime());
    return data;
  }

  calcularUltimoDiaCorrido( dias: number, dataServidor: Date ):Date {
    var dataAtual: Date = new Date( dataServidor.getFullYear(), dataServidor.getMonth(), dataServidor.getDate(),12);

    return this.adicionarDias(dataAtual, dias );
  }

}
