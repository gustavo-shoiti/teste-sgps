
import { environment } from './../../environments/environment';
import Swal from 'sweetalert2';

export class ExportaGrid{

  static getVariableValue(variable: any, propriedade: string, type: string, formatarDados: boolean): any {
    let valor: any = variable;
    propriedade.split('.').forEach(campo => {
      if (valor !== null) valor = valor[campo];
      else valor = '';
    });
    if (formatarDados==true) {
      return ExportaGrid.formatColumn(valor, type);
    } else return valor;
  }

  static exportToXLS(colunas: any[], rows: any[], nomeArquivo: string, nomePlanilha: string, formatarDados: boolean) {
    let colunasSelecionadas: Array<any> = Array();
    let arrayDados: Array<any> = new Array();
    let row: string = '';

    colunas.forEach(coluna => {
      if (coluna.visible == true) colunasSelecionadas.push(coluna);
    });

    rows.forEach(obj => {
      colunasSelecionadas.forEach(coluna => {
        let valor = obj;
        let field = coluna.field !== undefined ? coluna.field.split('.') : coluna.prop.split('.');
        field.pop();
        field.forEach((campo: any )=> valor = valor[campo]);
        if (valor !== null) {
          for (const v in valor) {
            if (v === coluna.field || v === coluna.prop) {
              row += this.getVariableValue(obj, coluna.field !== undefined ? coluna.field : coluna.prop, coluna.type, formatarDados) + "#|#";
            }
            if (field.join('.') + '.' + v === coluna.field || field.join('.') + '.' + v === coluna.prop) {
              row += this.getVariableValue(obj, coluna.field !== undefined ? coluna.field : coluna.prop, coluna.type, formatarDados) + "#|#";
            }
          }
        } else row += "#|#";
      });
      arrayDados.push(row);
      row = '';
    });
    console.log(arrayDados);
    this.exportarListagemParaXLS(colunasSelecionadas, arrayDados, nomeArquivo, nomePlanilha);
  }

  static alertMessage(titulo: string, mensagem: string) {
    Swal({
      title: titulo,
      text: mensagem,
      confirmButtonColor: '#3085d6',
      confirmButtonText: 'Voltar',
    }).catch(Swal.noop);
  }

  static async exportarListagemParaXLS(colunas: Array<any>,rowsDados: Array<any>,nomeArquivo: string, nomeTela: string){

    if(colunas.length < 2) {
      await this.alertMessage( "Atenção", "Não é possivel exportar uma listagem com menos de 2 colunas!");
      return;
    }

    if( rowsDados != null && rowsDados.length > 0) {
      let arrayCabecalho: Array<any> = new Array();
      let arrayTamanho: Array<any> = new Array();
      let arrayTipo: Array<any> = new Array();
      let corDados: Array<any> = new Array();

      colunas.forEach(coluna => {
        arrayCabecalho.push(coluna.header);
        arrayTamanho.push(coluna.width);
        arrayTipo.push(coluna.tipo);
        corDados.push("FF");
      });

      let dados = rowsDados.join("#||#");
      let cabecalho = arrayCabecalho.join(",");
      let tamanho = arrayTamanho.join(",");
      let nomearquivo = nomeArquivo;
      let nometela = nomeTela;
      let cordados = corDados.join( "#||#" )
      let tipo = arrayTipo.join(",");

      let link: string;
      if(rowsDados.length > 5){
        link = environment.urlHost + "/utils/ExportaExcelSpout.php";
      }else{
         link = environment.urlHost + '/utils/ExportaExcel.php';
      }

      this.enviarParaXls(dados,cabecalho,tamanho,nomearquivo,nometela,cordados,tipo,link);
    }else{
      await this.alertMessage( "Atenção", "Não é possivel exportar uma listagem vazia!");
    }
  }

  static async enviarParaXls(dados: any, cabecalho: any, tamanho: any, nomearquivo: any, nometela: any, cordados: any, tipo: any, link: any): Promise<any> {
    this.openWindowWithPost(link, {
      dados: dados,
      cabecalho: cabecalho,
      tamanho: tamanho,
      nomearquivo: nomearquivo,
      nometela: nometela,
      cordados: cordados,
      tipo: tipo
    });
  }

  static openWindowWithPost(url: string, data: any) {
      var form = document.createElement("form");
      form.target = "_blank";
      form.method = "POST";
      form.action = url;
      form.style.display = "none";

      for (var key in data) {
          var input = document.createElement("input");
          input.type = "hidden";
          input.name = key;
          input.value = data[key];
          form.appendChild(input);
      }

      document.body.appendChild(form);
      form.submit();
      document.body.removeChild(form);
  }

  static formatColumn(column: string, type: string) {
    if (column == null) return '';
    switch (type) {
      case 'string':
        return this.toStringUpperCase(column);
      case 'number':
        return column;
      case 'date':
        return this.toDate(column);
      case 'cpf/cnpj':
        return this.toCPFCNPJ(column);
      case 'telefone':
        return this.toTelephone(column);
      case 'cep':
        return this.toCEP(column);
      case 'currency':
        return this.toCurrency(column);
    }
  }

  static toStringUpperCase(column: string): string {
    return column.toUpperCase();
  }

  static toDate(column: string): string {
    return column.split('-').reverse().join('/');
  }

  static toCPFCNPJ(column: string) {
    let cpfcnpj = [];
    let str = '';
    if (column.length < 11) {
      cpfcnpj = column.split('').reverse();
      for (let i = 0; i < (11 - column.length); i++) {
        cpfcnpj.push('0');
      }
      str = cpfcnpj.reverse().join('');
      return str.substring(0,3) + '.' +
             str.substring(3,6) + '.' +
             str.substring(6,9) + '-' +
             str.substring(9,11);
    }
    if (column.length == 11) {
    str = column;
    	return str.substring(0,3) + '.' +
             str.substring(3,6) + '.' +
             str.substring(6,9) + '-' +
             str.substring(9,11);
    }
    if (column.length > 11 && column.length < 14) {
      cpfcnpj = column.split('').reverse();
      for (let i = 0; i < (14 - column.length); i++) {
        cpfcnpj.push('0');
      }
      str = cpfcnpj.reverse().join('');
      return str.substring(0,2) + '.' +
             str.substring(2,5) + '.' +
             str.substring(5,8) + '/' +
             str.substring(8,12) + '-' +
             str.substring(12,14);
    }
    if (column.length == 14) {
    str = column;
      return str.substring(0,2) + '.' +
             str.substring(2,5) + '.' +
             str.substring(5,8) + '/' +
             str.substring(8,12) + '-' +
             str.substring(12,14);
    }
  }

  static toTelephone(column: string) {
    let tel = column.split(' ').join('');
    if (tel.length == 10) return '(' + tel.substring(0,2) + ') ' +
                                       tel.substring(2,6) + '-' +
                                       tel.substring(6,10);
    if (tel.length == 11) return '(' + tel.substring(0,2) + ') ' +
                                       tel.substring(2,7) + '-' +
                                       tel.substring(7,11);
  }

  static toCEP(column: string): string {
    return column.substring(0,5) + '-' + column.substring(5,8);
  }

  static toCurrency(column: string): string {
    return 'R$ ' + column.split('.').join(',');
  }

}
