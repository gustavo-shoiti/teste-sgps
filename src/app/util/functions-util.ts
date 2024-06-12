import { Ticket } from 'src/app/model/trac/ticket';
import { StringUtil } from './string-util';
import { AlertService } from '../service/shared/alert.service';
import { UsuarioAcao } from '../model/web/usuario-acao';
import { Usuario } from '../model/web/usuario';

export class FunctionsUtil {

  static diasDeDiferenca(inicio: Date, fim: Date) {
    const MILISEGUNDO_DIA: number = 1000 * 60 * 60 * 24;
    return this.tempoDeDiferenca(inicio, fim, MILISEGUNDO_DIA);
  }

  static tempoDeDiferenca(inicio: Date, fim: Date, milisegundosTempo: number) {
    var diferenca: number;

    if (inicio == null || fim == null) {
      throw new Error("Datas não podem ser nulas!");
    }

    diferenca = Math.ceil((fim.getTime() - inicio.getTime()) / milisegundosTempo);

    return diferenca;
  }

  static horaNumberToString(hora: number, padrao: string = "") {
    if (!hora) {
      return padrao;
    }
    let umaHora: number = 60;

    let horasString: string = Math.floor(hora / umaHora).toString();
    horasString = this.completaString(horasString, "0", 2, true);

    let minutosString: string = String(hora % umaHora);
    minutosString = this.completaString(minutosString, "0", 2, true);

    return horasString + ":" + minutosString;
  }


  static completaString(texto: string, complemento: string, tamanho: number, completaInicio: boolean = false) {
    if (texto == null) {
      return texto;
    }

    while (texto.length < tamanho) {
      if (completaInicio) {
        texto = complemento + texto;
      } else {
        texto = texto + complemento;
      }
    }

    if (texto.length > tamanho) {
      texto = texto.substring(0, tamanho);
    }
    return texto;
  }

  static converterXhtmlParaRtf(str: String) {

    var pattern: RegExp;

    if (str == null) {
      return str;
    }

    pattern = new RegExp("<b>", "gi");
    str = str.replace(pattern, "");

    pattern = new RegExp("</b>", "gi");
    str = str.replace(pattern, "");

    pattern = new RegExp("{{{(.*?)", "gi");
    pattern = new RegExp("{{{(.*?)", "gi");
    str = str.replace(pattern, "$1");

    pattern = new RegExp("(.*?)}}}", "gi");
    str = str.replace(pattern, "$1");

    pattern = new RegExp("#!html(.*?)", "gi");
    str = str.replace(pattern, "$1");

    str = StringUtil.trim(str);

    return str;
  }

  public static toDateString(data: Date) {
    return data.toISOString().substring(0, 10);
  }

  public static formataCnpj(Cnpj: String) {
    let erro: String = "Preencha corretamente o número do C.N.P.J.!!!"
    let retornoCnpj: String = "";

    if (Cnpj != "") {
      if (Cnpj.length == 14) {
        retornoCnpj = Cnpj.substring(0, 2) + '.' + Cnpj.substring(2, 5) + '.' + Cnpj.substring(5, 8) + '/' + Cnpj.substring(8, 12) + '-' + Cnpj.substring(12, 14);
        return retornoCnpj;
      } else {
        return erro;
      }
    } else {
      return erro;
    }
  }

  public static formataCpf(Cpf: String) {
    let erro: String = "Preencha corretamente o número do C.P.F.!!!"
    let retornoCpf: String = "";

    if (Cpf != "") {
      if (Cpf.length == 11) {
        retornoCpf = Cpf.substring(0, 3) + '.' + Cpf.substring(3, 6) + '.' + Cpf.substring(6, 9) + '-' + Cpf.substring(9, 11);
        return retornoCpf;
      } else {
        return erro;
      }
    } else {
      return erro;
    }
  }

  public static validadorDigitoCPF(inputCPF: string) {
    let soma = 0;
    let resto;
    let i;
    let alert = new AlertService();
    if (inputCPF == '00000000000' ||
      inputCPF == '11111111111' ||
      inputCPF == '22222222222' ||
      inputCPF == '33333333333' ||
      inputCPF == '44444444444' ||
      inputCPF == '55555555555' ||
      inputCPF == '66666666666' ||
      inputCPF == '77777777777' ||
      inputCPF == '88888888888' ||
      inputCPF == '99999999999') {
      alert.message("Atenção", "CPF inválido: " + inputCPF);
      return false;
    }
    for (i = 1; i <= 9; i++) soma = soma + parseInt(inputCPF.substring(i - 1, i)) * (11 - i);
    resto = (soma * 10) % 11;

    if ((resto == 10) || (resto == 11)) resto = 0;
    if (resto != parseInt(inputCPF.substring(9, 10))) {
      alert.message("Atenção", "CPF inválido: " + inputCPF);
      return false;
    }
    soma = 0;
    for (i = 1; i <= 10; i++) soma = soma + parseInt(inputCPF.substring(i - 1, i)) * (12 - i);
    resto = (soma * 10) % 11;

    if ((resto == 10) || (resto == 11)) resto = 0;
    if (resto != parseInt(inputCPF.substring(10, 11))) {
      alert.message("Atenção", "CPF inválido: " + inputCPF);
      return false;
    }
    return true;
  }

  public static validadorDigitoCNPJ(cnpj: string) {
    let alert = new AlertService();
    let tamanho
    let numeros: string;
    let digitos
    let soma
    let i
    let pos
    if (cnpj == '00000000000000' ||
      cnpj == '11111111111111' ||
      cnpj == '22222222222222' ||
      cnpj == '33333333333333' ||
      cnpj == '44444444444444' ||
      cnpj == '55555555555555' ||
      cnpj == '66666666666666' ||
      cnpj == '77777777777777' ||
      cnpj == '88888888888888' ||
      cnpj == '99999999999999') {
      alert.message("Atenção", "CNPJ inválido: " + cnpj);
      return false;
    }
    tamanho = cnpj.length - 2
    numeros = cnpj.substring(0, tamanho);
    digitos = cnpj.substring(tamanho);
    soma = 0;
    i;
    pos = tamanho - 7;
    for (i = tamanho; i >= 1; i--) {
      soma += Number(numeros.charAt(tamanho - i)) * pos--;
      if (pos < 2)
        pos = 9;
    }
    let resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
    if (resultado != Number(digitos.charAt(0))) {
      alert.message("Atenção", "CNPJ inválido: " + cnpj);
      return false;
    }
    tamanho = tamanho + 1;
    numeros = cnpj.substring(0, tamanho);
    soma = 0;
    pos = tamanho - 7;
    for (i = tamanho; i >= 1; i--) {
      soma += Number(numeros.charAt(tamanho - i)) * pos--;
      if (pos < 2)
        pos = 9;
    }
    resultado = soma % 11 < 2 ? 0 : 11 - soma % 11;
    if (resultado != Number(digitos.charAt(1))) {
      alert.message("Atenção", "CNPJ inválido: " + cnpj);
      return false;
    }
    return true;
  }

  static removeAcentos(str: string): string {

    var arrayCaracteres: Array<any> = new Array();
    arrayCaracteres.push({ pattern: /[äáàâãª]/g, char: 'a' });
    arrayCaracteres.push({ pattern: /[ÄÁÀÂÃ]/g, char: 'A' });
    arrayCaracteres.push({ pattern: /[ëéèê]/g, char: 'e' });
    arrayCaracteres.push({ pattern: /[ËÉÈÊ]/g, char: 'E' });
    arrayCaracteres.push({ pattern: /[íîïì]/g, char: 'i' });
    arrayCaracteres.push({ pattern: /[ÍÎÏÌ]/g, char: 'I' });
    arrayCaracteres.push({ pattern: /[öóòôõº]/g, char: 'o' });
    arrayCaracteres.push({ pattern: /[ÖÓÒÔÕ]/g, char: 'O' });
    arrayCaracteres.push({ pattern: /[üúùû]/g, char: 'u' });
    arrayCaracteres.push({ pattern: /[ÜÚÙÛ]/g, char: 'U' });
    arrayCaracteres.push({ pattern: /[ç]/g, char: 'c' });
    arrayCaracteres.push({ pattern: /[Ç]/g, char: 'C' });
    arrayCaracteres.push({ pattern: /[ñ]/g, char: 'n' });
    arrayCaracteres.push({ pattern: /[Ñ]/g, char: 'N' });

    if (str == null) {
      return str;
    }

    for (var i = 0; i < arrayCaracteres.length; i++) {
      str = str.replace(arrayCaracteres[i].pattern, arrayCaracteres[i].char);
    }

    return str;
  }

  static slugify(string: string): string {
    const pattern1: RegExp = /[^\w- .]/g; // Matches anything except word characters, space and -
    const pattern2: RegExp = / +/g; // Matches one or more space characters
    var s: string = string;
    s = s.replace(pattern1, "").replace(pattern2, "_").toLowerCase();
    s = this.removeAcentos(s);
    return s;
  }

  public static retornarDiaSemanaNumero(dia: String): number {
    if (dia != null) {
      let diasSemana: Array<any> = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];

      return diasSemana.indexOf(dia);
    }

    throw new Error("Data não pode ser nula!");
  }

  public static findSelectOptions(array1: Array<any>, formularioID: Number) {
    let array2 = array1.find(element => {
      return element.id == formularioID;
    });

    return array2;
  }

  static horaStringToNumber(hora: string): number {
    if (hora == null) {
      return 0;
    }
    let horasString: string = hora.substr(0, 2); // 2 primeiros dígitos representam as horas
    let minutosString: string = hora.substr(3, 2); // 2 últimos dígitos representam os minutos
    return parseInt(horasString) * 60 + parseInt(minutosString);
  }

  static validaTicket(ticket: Ticket, dataProviderGrid: Array<any>): Boolean {
    switch (Number(ticket.pontos)) {
      case 0:
      case 0.5:
      case 1:
      case 2:
      case 3:
      case 5:
      case 8:
      case 13:
      case 20:
      case 40:
      case 100:
        break;
      default:
        return false;
    }



    var duplicada: boolean = false;

    dataProviderGrid.forEach(element => {
      if (ticket.id == element.id) {
        duplicada = true;
        return;
      }
    });

    if (duplicada) {
      // Alert.show( "Ticket já adicionado!", "** Atenção **" );
      return false;
    } else {
      return true;
    }
  }

  static retornarDiaSemana(data: Date): string {
    if (data != null) {
      var diasSemana = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"];

      return diasSemana[data.getDay()];
    }

    throw new Error("Data não pode ser nula!");
  }

  static verificarAcaoUsuarioComplemento(tecnico: Number, acaoUsuario: String, _usuario: Usuario, _usuarioAcao: UsuarioAcao[]): Boolean {

    if (tecnico == _usuario.fkIdVendedor) {
      return true;
    }

    let permitirAcao: boolean = true;

    _usuarioAcao.forEach((usuarioAcao: UsuarioAcao) => {
      if (usuarioAcao.acao == acaoUsuario && usuarioAcao.complementoAcao == tecnico) {
        permitirAcao = false;
        if (usuarioAcao.fkIdUsuario == _usuario.id) {
          permitirAcao = true;
          return;
        }
      }
    });
    return permitirAcao;
  }

  static verificarAcaoUsuario(acaoUsuario: String, _acoes: UsuarioAcao[], usuarioId: number){
    let permitirAcao: Boolean = false;
    _acoes.forEach(usuarioAcao => {
      if (usuarioAcao.acao == acaoUsuario && usuarioAcao.fkIdUsuario == usuarioId){
        permitirAcao = true;
      }
    });

    return permitirAcao;
  }

  static converterRtfParaXhtml(str: String): String {
    var pattern: RegExp;
    if (str == null) {
      return str;
    }

    pattern = new RegExp("KERNING=\"(.*?)\"", "gi");
    str = str.replace(pattern, "");

    pattern = new RegExp("<TEXTFORMAT (.*?)>", "gi");
    str = str.replace(pattern, "");

    pattern = new RegExp("<\/TEXTFORMAT>", "gi");
    str = str.replace(pattern, "");

    pattern = new RegExp("COLOR=\"(.*?)\"", "gi");
    str = str.replace(pattern, "color:$1;");

    pattern = new RegExp("LETTERSPACING=\"(.*?)\"", "gi");
    str = str.replace(pattern, "letter-spacing:$1;");

    pattern = new RegExp("SIZE=\"(.*?)\"", "gi");
    str = str.replace(pattern, "font-size:$1px;");

    pattern = new RegExp("FACE=\"(.*?)\"", "gi");
    str = str.replace(pattern, "font-family:$1;");

    pattern = new RegExp("ALIGN=\"(.*?)\"", "gi");
    str = str.replace(pattern, "text-align:$1;");

    pattern = new RegExp("<FONT (.*?)>", "gi");
    str = str.replace(pattern, "<font style=\"$1\">");

    pattern = new RegExp("<\/FONT.*?>", "gi");
    str = str.replace(pattern, "<\/font>");

    pattern = new RegExp("<P (.*?)>", "gi");
    str = str.replace(pattern, "<p style=\"$1\">");

    pattern = new RegExp("<\/P>", "gi");
    str = str.replace(pattern, "<\/p>");

    pattern = new RegExp("<LI>", "gi");
    str = str.replace(pattern, "<li>");

    pattern = new RegExp("<\/LI>", "gi");
    str = str.replace(pattern, "</li>");

    pattern = new RegExp("<UL>", "gi");
    str = str.replace(pattern, "<ul>");

    pattern = new RegExp("<\/UL>", "gi");
    str = str.replace(pattern, "</ul>");

    pattern = new RegExp("text-align:RIGHT", "gi");
    str = str.replace(pattern, "text-align:right");

    pattern = new RegExp("text-align:LEFT", "gi");
    str = str.replace(pattern, "text-align:left");

    pattern = new RegExp("text-align:CENTER", "gi");
    str = str.replace(pattern, "text-align:center");

    pattern = new RegExp("text-align:JUSTIFY", "gi");
    str = str.replace(pattern, "text-align:justify");

    pattern = new RegExp("<A HREF", "gi");
    str = str.replace(pattern, "<a href");

    pattern = new RegExp("<\/A>", "gi");
    str = str.replace(pattern, "<\/a>");

    pattern = new RegExp("TARGET=\"_blank\"", "gi");
    str = str.replace(pattern, "target=\"_blank\"");

    pattern = new RegExp("<I>", "gi");
    str = str.replace(pattern, "<em>");

    pattern = new RegExp("<\/I>", "gi");
    str = str.replace(pattern, "</em>");

    pattern = new RegExp("<B>", "gi");
    str = str.replace(pattern, "<strong>");

    pattern = new RegExp("<\/B>", "gi");
    str = str.replace(pattern, "</strong>");

    pattern = new RegExp("<U>", "gi");
    str = str.replace(pattern, "<u>");

    pattern = new RegExp("<\/U>", "gi");
    str = str.replace(pattern, "</u>");

    return str;
  }

  static calculaQtdeDiasInverso(dataHora: Date, dataHoraAtual: Date) {
    const MS_DIAS = 86400;
    const MS_HORAS = 3600;
    const MS_MINUTOS = 60;

    let diferenca = Math.abs(dataHoraAtual.getTime() - dataHora.getTime()) / 1000;
    const dias = Math.floor(diferenca / MS_DIAS);
    diferenca -= MS_DIAS * dias;

    const horas = Math.floor(diferenca / MS_HORAS) % 24;
    diferenca -= MS_HORAS * horas;

    const minutos = Math.floor(diferenca / MS_MINUTOS) % 60;
    diferenca -= MS_MINUTOS * minutos;

    let retorno: String = "";

    if (dias > 0) {
      retorno += (dias < 10 ? "0" : "") + dias.toString() + "d";
      retorno += (horas < 10 ? "0" : "") + horas.toString() + "h";
    } else if (horas > 0 || minutos > 0) {
      retorno += (horas < 10 ? "0" : "") + horas.toString() + "h";
      retorno += (minutos < 10 ? "0" : "") + minutos.toString() + "m";
    } else {
      retorno = "< 1min";
    }

    return retorno;


  }

  private static getValueByPath(obj: any, path: any) {
    return path.split('.').reduce((acc: any, part: any) => acc && acc[part], obj);
  }

  static ordenarAsc(coluna: string, array: any[]){
    array.sort((a, b) => {
    let valorA = this.getValueByPath(a, coluna)
    let valorB = this.getValueByPath(b, coluna)

    if (valorA < valorB) {
      return -1
    }
    if (valorA > valorB) {
      return 1
    }
    return 0
    });  
  }

  static ordenarDesc(coluna: string, array: any[]){
    array.sort((a, b) => {
    let valorA = this.getValueByPath(a, coluna)
    let valorB = this.getValueByPath(b, coluna)

    if (valorA < valorB) {
      return 1
    }
    if (valorA > valorB) {
      return -1
    }
    return 0
    });  
  }
}
