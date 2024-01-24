import { Component, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { environment } from 'src/environments/environment';
import { RelatorioSuporteService } from '../shared/relatorio-suporte.service';

@Component({
  selector: 'app-relatorio-atendimento-faixa-horario',
  templateUrl: './relatorio-atendimento-faixa-horario.component.html',
  styleUrls: ['./relatorio-atendimento-faixa-horario.component.scss']
})
export class RelatorioAtendimentoFaixaHorarioComponent {

  @ViewChild('modal') modal!: ModalBasicComponent;

  cmbProduto: string = '';
  _cmbProduto: HTMLOptionElement[] = [];
  _cmbModulos: HTMLOptionElement[] = [];
  cmbModulo: string = '';
  dtDataDe: string = '';
  dtDataAte: string = '';
  txtHorarioFinal: string = '';
  txtHorarioInicial: string = '';

  constructor(
    private _relatorioSuporteService: RelatorioSuporteService,
    private _alertService: AlertService,
  ) { }

  open() {
    this.modal.show();
    this.carregarProdutos();
  }

  closed() {
    this.modal.hide();
  }

  private async carregarProdutos() {
    this._cmbProduto = await this._relatorioSuporteService.listarProdutos();
  }

  private async carregarModulos() {
    let filtro = new Array();
    filtro.push(new Filtro(FiltroConst.PRODUTO_MODULO_CODIGO_PRODUTO, this.cmbProduto));
    this._cmbModulos = await this._relatorioSuporteService.listarModulos(filtro);
  }

  cmbProdutoChange() {
    this.cmbModulo = '';
    this._relatorioSuporteService.recarregaListaDeModulos(this.cmbProduto,() => this.carregarModulos())
  }

  gerarRelatorio(): void {
    const datas = this._relatorioSuporteService.obterDatasDoInput(this.dtDataDe, this.dtDataAte);
    const valoresTratados = this._relatorioSuporteService.atribuirStringVaziaSeNulo(this.cmbProduto, this.cmbModulo);

    if (datas === null || !this.validarOrdemHorarios()) {
      this._alertService.message(AlertConst.TITLE_ATENCAO, `A data e a hora inicial devem ser menor que a final.`);
      return;
    }

    const link: string = `/relatorio/RelatorioAtendimentoPorFaixaDeHorario.php?produto=${valoresTratados[0]}&modulo=${valoresTratados[1]}&dataDe=${datas.dataDeFormatada}&dataAte=${datas.dataAteFormatada}horaIni=${this.txtHorarioInicial}&horaFim=${this.txtHorarioFinal}`;
    const relatorioS = environment.urlHost + link;
    window.open(relatorioS, "_blank");
  }

  private validarOrdemHorarios(): boolean {
    this.txtHorarioInicial = this.txtHorarioInicial ?? "00:00";
    this.txtHorarioFinal = this.txtHorarioFinal ?? "23:59";

    const horInicio = this.converterParaMinutos(this.txtHorarioInicial);
    const horFinal = this.converterParaMinutos(this.txtHorarioFinal);

    return horInicio < horFinal;
  }

  private converterParaMinutos(horario: string) {
    // Divide a string do horário para obter horas e minutos
    const partes = horario.split(':');
    const horas = parseInt(partes[0], 10);
    const minutos = parseInt(partes[1], 10);

    // Converte as horas para minutos e soma aos minutos
    return horas * 60 + minutos;
  }
}
