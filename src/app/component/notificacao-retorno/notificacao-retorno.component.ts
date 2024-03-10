import { Component, OnInit } from '@angular/core';
import { AlertConst } from 'src/app/const/alert-const';
import { TipoAtendimento } from 'src/app/const/tipo-atendimento';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { MonitorOperacaoAtendimentoService } from 'src/app/service/web/monitor-operacao-atendimento.service';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { AmfUtil } from 'src/app/util/amf-util';

@Component({
  selector: 'app-notificacao-retorno',
  templateUrl: './notificacao-retorno.component.html',
  styleUrls: ['./notificacao-retorno.component.scss']
})
export class NotificacaoRetornoComponent implements OnInit {

  _gdNotificacoes = new Array()
  horaAtual: string = "00:00"
  dataHoraAtual = ""
  title = "";
  constructor(private notificationService: NotificationService,
              private _monitorOperacoesAtendimentoService: MonitorOperacaoAtendimentoService,
              private _utilitarioService: UtilitarioService){

  }

  ngOnInit() {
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

}
