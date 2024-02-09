import { AlertService } from '../service/shared/alert.service';
import { DatePipe } from '@angular/common'

export class DateField {

    static dateFormat(formato: String, dataString: String): string {
        //  yyyy/mm/dd, yyyy-mm-dd, dd/mm/yyyy, dd-mm-yyyy,
        // somente data yyyy-mm-dd podera ser transformada para dd/mm/yy,

        let format = formato.toLocaleLowerCase();
        let diaString;
        let mesString;
        let anoString;
        let separador: string;
        let novaData: string;
        let alert = new AlertService();
        dataString = dataString.slice(0, 10);

        if (format.indexOf("/") != -1) {
            separador = "/";
        } else if (format.indexOf("-") != -1) {
            separador = "-";
        } else {
            separador = "";
        }
        if (format.length == 8) {
            if (format.indexOf("y") == 6 && (dataString.indexOf("-") == 4)) {
                anoString = dataString.slice(0, 4);
                anoString = anoString.substring(2, 4)
                mesString = dataString.slice(5, 7);
                diaString = dataString.slice(8, 10);
                novaData = diaString + separador + mesString + separador + anoString;
                return novaData;
            } else {
                alert.message("Atenção", "Formato incorreta! para transforma em dd/mm/yy deve enviar data no formato yyyy-mm-dd." + dataString);
            }
        }
        if (format.indexOf("y") == 0 && (dataString.indexOf("-") == 2 || dataString.indexOf("/") == 2 || separador == "")) {
            diaString = dataString.slice(0, 2);
            mesString = dataString.slice(3, 5);
            anoString = dataString.slice(6, 10);
            novaData = anoString + separador + mesString + separador + diaString;
        } else if (format.indexOf("y") == 0 && (dataString.indexOf("-") == 4 || dataString.indexOf("/") == 4 || separador == "")) {
            diaString = dataString.slice(8, 10);
            mesString = dataString.slice(5, 7);
            anoString = dataString.slice(0, 4);
            novaData = anoString + separador + mesString + separador + diaString;
        } else if (format.indexOf("y") == 6 && (dataString.indexOf("-") == 2 || dataString.indexOf("/") == 2 || separador == "")) {
            diaString = dataString.slice(0, 2);
            mesString = dataString.slice(3, 5);
            anoString = dataString.slice(6, 10);
            novaData = diaString + separador + mesString + separador + anoString;
        } else if (format.indexOf("y") == 6 && (dataString.indexOf("-") == 4 || dataString.indexOf("/") == 4 || separador == "")) {
            diaString = dataString.slice(8, 10);
            mesString = dataString.slice(5, 7);
            anoString = dataString.slice(0, 4);
            novaData = diaString + separador + mesString + separador + anoString;
        } else {
            alert.message("Atenção", "Data incorreta: " + dataString);
            return '';
        }
        return novaData;
    }

    static dateToString(data: Date, formato: String, dataString: String): string {

        let ano = data.getFullYear();
        let mes = ((data.getMonth() + 1) > 9 ? data.getMonth() + 1 : '0' + (data.getMonth() + 1));
        let dia = (data.getDate() > 9 ? data.getDate() : '0' + data.getDate());
        let format = formato.toLocaleLowerCase();
        let diaString;
        let result;

        let separador: string;
        let novaData: string;

        if (format.indexOf("/") > 0) {
            separador = "/";
        } else if (format.indexOf("-") > 0) {
            separador = "-";
        } else {
            return '';
        }

        if (format.indexOf("y") == 0) {
            diaString = dataString.slice(8, 10);
            result = this.verificaDiaMenor(diaString, dia.toString());
            novaData = ano + separador + mes + separador + (result ? ((Number(dia) + 1) > 9 ? Number(dia) + 1 : "0" + (Number(dia) + 1)) : diaString);
        } else if (format.indexOf("y") == 6) {
            diaString = dataString.slice(0, 2);
            result = this.verificaDiaMenor(diaString, dia.toString());
            novaData = (result ? ((Number(dia) + 1) > 9 ? Number(dia) + 1 : "0" + (Number(dia) + 1)) : diaString) + separador + mes + separador + ano;
        } else {
            return '';
        }

        return novaData;
    }

    public static verificaDiaMenor(dataString: String, data: String): Boolean {

        if (dataString > data) {
            return true;
        } else {
            return false;
        }
    }

    public static getDataAtual(format: string): string {
        let datePipe = new DatePipe('pt-BR');
        let date = new Date();
        return datePipe.transform(date, format) || '';
    }

    static dateToString2(data: Date, formato: String): string {

        let ano = data.getFullYear();
        let mes = ((data.getMonth() + 1) > 9 ? data.getMonth() + 1 : '0' + (data.getMonth() + 1));
        let dia = (data.getDate() > 9 ? data.getDate() : '0' + data.getDate());
        let format = formato.toLocaleLowerCase();
        let separador: string = '';
        let novaData: string = '';

        if (format.indexOf("/") > 0) {
            separador = "/";
        } else if (format.indexOf("-") > 0) {
            separador = "-";
        } else {
            separador = '';
        }

        if (format.indexOf("y") == 0) {
            novaData = ano + separador + mes + separador + dia;
        } else if (format.indexOf("y") == 6) {
            novaData = dia + separador + mes + separador + ano;
        } else {
            return '';
        }

        return novaData;
    }

    static getMysqlDateFormat(data: Date): string {
        let ano: number = data.getFullYear();
        let mes: number = data.getMonth() + 1;
        let dia: number = data.getDate();
        return ano + "-" + (mes < 10 ? "0" + mes : mes) + "-" + (dia < 10 ? "0" + dia : dia);
    }

    static dateToString3(data: Date, formato: String) {

        let ano = data.getFullYear();
        let mes = ((data.getMonth() + 1) > 9 ? data.getMonth() + 1 : '0' + (data.getMonth() + 1));
        let dia = (data.getDate() > 9 ? data.getDate() : '0' + data.getDate());
        let format = formato.toLocaleLowerCase();
        let separador: string;
        let novaData: string;

        if (format.indexOf("/") > 0) {
            separador = "/";
        } else if (format.indexOf("-") > 0) {
            separador = "-";
        } else {
            separador = '';
        }

        if (format.indexOf("y") == 0) {
            novaData = ano + separador + mes + separador + dia;
        } else if (format.indexOf("y") == 6) {
            novaData = dia + separador + mes + separador + ano;
        } else {
            return "";
        }

        return novaData;
    }

    static dataAno2Digitos(dataString: String) {
        let diaString;
        let mesString;
        let anoString;
        let novaData: string = '';

        if (dataString.indexOf("-") == 2 || dataString.indexOf("/") == 2) {
            diaString = dataString.slice(0, 2);
            mesString = dataString.slice(3, 5);
            anoString = dataString.slice(6, 8);
            novaData = anoString + mesString + diaString;
        }
        return novaData;
    }

    static horaPraMinutos(hora: number, minutos: number) {
        let minutosFormat = hora * 60 + minutos;
        return minutosFormat;
    }

    static minutosParaHoras(minutos: number) {
        let horas = Math.floor(minutos / 60);
        let minuto = minutos % 60;

        return (horas <= 9 ? '0' + horas : horas) + ":" + (minuto <= 9 ? '0' + minuto : minuto);
    }

    
    public static verificarDiferencaDatas(dataInicio: Date, dataFim: Date): boolean {

        const diferencaEmMilisssegundos = dataFim.getTime() - dataInicio.getTime();
        return diferencaEmMilisssegundos >= 0;
    }

    public static obterDatasDoInput(dataInicio: string, dataFim: string): { dataDe: Date, dataAte: Date, dataDeFormatada: string, dataAteFormatada: string } | null {

        if (dataInicio && dataFim) {

            const dataDe = new Date(dataInicio);
            const dataAte = new Date(dataFim);

            const dataDeFormatada = DateField.dateFormat('dd/mm/yyyy', dataInicio);
            const dataAteFormatada = DateField.dateFormat('dd/mm/yyyy', dataFim);

            return { dataDe, dataAte, dataDeFormatada, dataAteFormatada };
        }
        return null;
    }


  public static verificaDataMenor(dataString: string, data: string): boolean {
    const data1: Date = new Date(dataString);
    const data2: Date = new Date(data);

    // Comparação de datas
    if (data1 < data2) {
        return true;  // dataString é menor que data
    } else {
        return false; // dataString não é menor que data
    }
}

 public static criarListaAnos(anoInicial: number, anoFinal: number) {
    const anos = [];

    for (let ano: number = anoFinal; ano >= anoInicial; ano--) {
        anos.push(ano);
    }

    return anos;
}


}
