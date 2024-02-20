import { Component } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { Cliente, DadosClienteHandler } from 'src/app/handler/dados-cliente-handler';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { DateField } from 'src/app/util/date-field-util';

@Component({
  selector: 'app-relatorio-sgbi-usabilidade-clientes',
  templateUrl: './relatorio-sgbi-usabilidade-clientes.component.html',
  styleUrls: ['./relatorio-sgbi-usabilidade-clientes.component.scss']
})
export class RelatorioSgbiUsabilidadeClientesComponent {
  visible = true;
  campos = new Date();
  dtDataDe = '';
  dtDataAte = '';
  _gdDadosCliente = [];
  _rowCliente: any[] = []
  datas: any[] = []
  private dadosClienteHandler = new DadosClienteHandler();

  constructor(
    private alertService: AlertService
  ) { 
  }

  open() {
    this.visible = !this.visible;  
  }

  onClose() {
    this.visible = !this.visible;
  }

  public async listar() {
    this._gdDadosCliente = [];

    const filtro = new Array();
    // if (this.validarDataEmIntervaloDeDoisMeses()) {
    //   return;
    // }

    filtro.push(
      new Filtro(FiltroConst.DADOS_CLIENTE_EXCLUIR_USUARIO, "admsgbi"),
      new Filtro(FiltroConst.DADOS_CLIENTE_EXCLUIR_USUARIO, "tecnico"),
      new Filtro(FiltroConst.DADOS_CLIENTE_DATA_INICIO, this.dtDataDe),
      new Filtro(FiltroConst.DADOS_CLIENTE_DATA_FIM, this.dtDataAte)
    );
        
    console.log(filtro);
    const dados = await this.dadosClienteHandler.listar(filtro);
    // this._gdDadosCliente = this.dadosClienteHandler.gerarColunas(dados);
    this._gdDadosCliente = dados

    console.log(JSON.stringify(dados))
    
  }

  public async datasEntreInicioEFim() {

    let dataIncio = this.instanciarDatas(this.dtDataDe);
    const dataFim = this.instanciarDatas(this.dtDataAte);
    this.datas = []
    while (dataIncio <= dataFim) {
      this.datas.push(DateField.dateToString2((dataIncio), "dd/mm/yyyy"));
      dataIncio = new Date(dataIncio.setDate(dataIncio.getDate() + 1));
    }

    await this.listar();
  }

  private instanciarDatas(date: string) {
    const dataString = date;
    const partesData = dataString.split('-');
    const ano = parseInt(partesData[0]);
    const mes = parseInt(partesData[1]) - 1; // Os meses em JavaScript são indexados de 0 a 11
    const dia = parseInt(partesData[2]);

    const data = new Date(ano, mes, dia);
    return data;
  }

  public validarDataEmIntervaloDeDoisMeses() {
    if (!this.dtDataDe || !this.dtDataAte) {
      this.alertService.message(AlertConst.TITLE_ATENCAO, 'As datas de início e fim devem ser preenchidas');
      return false;
    }

    const dataInicio = this.instanciarDatas(this.dtDataDe);
    const dataFim = this.instanciarDatas(this.dtDataAte);

    if (dataInicio > dataFim) {
      this.alertService.message(AlertConst.TITLE_ATENCAO, 'A data inicial deve ser menor que a final');
      return false;
    }

    const limite = new Date(dataInicio);
    limite.setMonth(limite.getMonth() + 2);

    if (dataFim > limite) {
      this.alertService.message(AlertConst.TITLE_ATENCAO, 'A data final deve ter no máximo 2 meses a partir da data inicial');
      return false;
    }
    return true;
  }

  somaValores(row: any) {
    let total = 0;
    this.datas.forEach(element => {
      // console.log(row[element]);
      
      total += +(row[element] ?? 0) ;
    });

    return total;
  }
}

