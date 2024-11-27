import { Component, HostListener, OnInit, ViewChild } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { TipoAtendimento } from 'src/app/const/tipo-atendimento';
import { ModalAtendimentoOrdemServicoComponent } from 'src/app/module/suporte/monitor-operacoes/modal-atendimento-ordem-servico/modal-atendimento-ordem-servico.component';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { ObjetoUtil } from 'src/app/service/util/objeto-util';
import { MonitorOperacaoAtendimentoService } from 'src/app/service/web/monitor-operacao-atendimento.service';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { FunctionsUtil } from 'src/app/util/functions-util';

@Component({
  selector: 'app-notificacao-retorno',
  templateUrl: './notificacao-retorno.component.html',
  styleUrls: ['./notificacao-retorno.component.scss']
})
export class NotificacaoRetornoComponent {
  @ViewChild('modalAtendimentoOS') modalAtendimentoOS!: ModalAtendimentoOrdemServicoComponent
  _gdNotificacoes = new Array()
  horaAtual: string = "00:00"
  dataHoraAtual = ""
  title = ""

  left = 0
  top = 0

  larguraTotal = window.innerWidth
  alturaTotal = window.innerHeight

  notificacaRetorno = false

  constructor(private notificationService: NotificationService,
              private _monitorOperacoesAtendimentoService: MonitorOperacaoAtendimentoService,
              private _utilitarioService: UtilitarioService){}

  open(status: boolean) {
    this.notificacaRetorno =  status
    this.lista()
    this.atualizaRelogio()
  }

  private async lista(){
    try {
      let res = await this._monitorOperacoesAtendimentoService.listarOSTipoRetorno()

      if(AmfUtil.validarResponse(res)){
        let arrayGridAdicionado = new Array();
        let retorno = res.data.body
        if(retorno.length > 0){
            let arrayGrid: any[] = retorno[0].ticketsHistorico
            for (let i = 0; i < arrayGrid.length; i++) {
              if(arrayGrid[i].tipoAtendimento == TipoAtendimento.VALOR_RETORNO || arrayGrid[i].tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO) {
                arrayGridAdicionado.push(arrayGrid[i]);
              }
            }
        }
        this._gdNotificacoes = arrayGridAdicionado ;
      }
    } catch (error: any) {
      console.error(error)
      this.notificationService.error(AlertConst.TITLE_DEFAULT, error.message)
    }
  }

  private async atualizaRelogio(){
    try {
      let res = await this._utilitarioService.dataAtual("MM/DD/YYYY HH:NN:SS")
      if(AmfUtil.validarResponse(res)){
        this.horaAtual = res.data.body.toString().substr(11,8)
        this.title = "Monitor de Operações Suporte Técnico " + "(" + this.horaAtual + ")"
        this.dataHoraAtual = res.data.body
      }
    } catch (error: any) {
      console.error(error)
      this.notificationService.error(AlertConst.TITLE_DEFAULT, error.message)
    }
  }

  posicionar(left: number, top: number, buttonHeight: number = 40) {
    this.top = top - 280 - buttonHeight;
    if (this.top < 0) {
      this.top = 10;
    }
    this.left = left;
    if (this.left + 300 > this.larguraTotal) {
      this.left = this.larguraTotal - 310;
    }
  }

  abrirAtendimento(item: any){
    this.modalAtendimentoOS.alterarTipoAtendimento(item.fkIdCodord);
    this.modalAtendimentoOS.open(() => this.closed());
  }

  closed(){
    this.notificacaRetorno = false
    this._gdNotificacoes = []
  }

  formatarLabel(texto: String) {
    return texto.slice(0, 8)
  }

  calculaQtdeDiasInverso(atendimento: any) {
    if (atendimento.tipoAtendimento != TipoAtendimento.VALOR_RETORNOPROGRAMADO) {
      let dataRetornoProramadoFormat = atendimento.dataInicial.split(/[\/\s]/gm);
      let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
      return FunctionsUtil.calculaQtdeDiasInverso(new Date(), dataFormatada)
    } else {
      if (atendimento.dataRetornoProgramado == "" || atendimento.dataRetornoProgramado == null) {
        let dataRetornoProramadoFormat = atendimento.primeiraDataInicial.split(/[\/\s]/gm);
        let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
        return FunctionsUtil.calculaQtdeDiasInverso(new Date(), dataFormatada)
      } else {
        if (atendimento.tipoAtendimento == TipoAtendimento.VALOR_RETORNOPROGRAMADO && this.dateCompare(atendimento.dataRetornoProgramado) > 0) {
          let dataRetornoProramadoFormat = atendimento.dataRetornoProgramado.split(/[\/\s]/gm);
          let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
          return FunctionsUtil.calculaQtdeDiasInverso(dataFormatada, new Date())
        } else {
          let dataRetornoProramadoFormat = atendimento.dataRetornoProgramado.split(/[\/\s]/gm);
          let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
          return FunctionsUtil.calculaQtdeDiasInverso(new Date(), dataFormatada)
        }
      }
    }
  }

  dateCompare(dataRetornoProgramado: string) {
    let dataFormatada = new Date("");
    if (dataRetornoProgramado != null && dataRetornoProgramado != "") {
      let dataRetornoProramadoFormat = dataRetornoProgramado.split(/[\/\s]/gm);
      dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
    }
    return ObjetoUtil.dateCompare(new Date(), dataFormatada)
  }

  calculaQtdeDias(atendimento: any) {
    let dataRetornoProramadoFormat = atendimento.primeiraDataInicial.split(/[\/\s]/gm);
    let dataFormatada = new Date(dataRetornoProramadoFormat[2] + '-' + dataRetornoProramadoFormat[0] + '-' + dataRetornoProramadoFormat[1] + ' ' + dataRetornoProramadoFormat[3]);
    return FunctionsUtil.calculaQtdeDiasInverso(new Date(), dataFormatada)
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.notificacaRetorno = false
    }
  }

}
