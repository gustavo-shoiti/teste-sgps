import { Projeto } from 'src/app/model/web/projeto';
import { AlertService } from '../service/shared/alert.service';
import { FunctionsUtil } from './functions-util';

export class ProjetoUtil {

    static dataPertenceAoProjeto(data: Date, dataInicio: Date, dataFim: Date): Boolean {
        return FunctionsUtil.diasDeDiferenca(dataInicio, data) >= 0 && FunctionsUtil.diasDeDiferenca(data, dataFim) >= 0;
    }

    static getSprint(data: Date, projeto: Projeto) {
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

    static getNumeroSemana(data: Date, usa13Mes: Boolean = false) {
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
}
