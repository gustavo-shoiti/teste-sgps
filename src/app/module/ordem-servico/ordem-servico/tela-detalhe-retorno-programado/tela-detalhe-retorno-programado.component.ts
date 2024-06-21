import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { NotificationConst } from 'src/app/const/notification-const';
import { TicketHistorico } from 'src/app/model/web/ticket-historico';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { UtilitarioService } from 'src/app/service/web/utilitario.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AmfUtil } from 'src/app/util/amf-util';
import { OrdemServicoComponent } from '../ordem-servico.component';
import { DateField } from 'src/app/util/date-field-util';

@Component({
  selector: 'app-tela-detalhe-retorno-programado',
  templateUrl: './tela-detalhe-retorno-programado.component.html',
  styleUrls: ['./tela-detalhe-retorno-programado.component.scss']
})
export class TelaDetalheRetornoProgramadoComponent implements OnInit {

  @ViewChild("modal") modal!: ModalBasicComponent;

  @ViewChild('dtDataRetornoHTML', { static: false }) dtDataRetornoHTML!: ElementRef;
  @ViewChild("txtHorarioRetornoHTML", { static: false }) txtHorarioRetornoHTML!: ElementRef;

  dataAtual: Date = new Date();
  horaFimAtualServidor: string = "";
  dtDataRetorno: string = "";
  txtHorarioRetorno: string = "";
  txtObservacao: string = "";

  ticketHistorico: TicketHistorico = new TicketHistorico();
  ordemServico!: OrdemServicoComponent;

  constructor(private _notificationService: NotificationService,
              private _utilitarioService: UtilitarioService) { }

  ngOnInit() {}

  open(){
    this.modal.show();

    this.horaAtualServidor();
    this.buscarDataServidor();
  }

  private async buscarDataServidor(){
    try {
      let res = await this._utilitarioService.dataAtual("YYYY/MM/DD");
      if(AmfUtil.validarResponse(res)){
        this.dataAtual = new Date(res.data.body)
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async horaAtualServidor(){
    try {
      let res = await this._utilitarioService.horarioAtual("HHMM");
      if(AmfUtil.validarResponse(res)){
        this.horaFimAtualServidor = res.data.body;
      }
    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async salvar(){
    try {
      if(!this.dtDataRetorno || !this.txtHorarioRetorno){
        this._notificationService.warning(NotificationConst.TITLE_WARNING, "Campo " + (!this.dtDataRetorno ?  "data retorno "  : "" ) + (!this.txtHorarioRetorno ? "hora retorno " : "") + "é obrigatório!")
        return;
      }

    let dataRetorno: string = "";
    let dataHoje: string = "";

    dataRetorno = this.dtDataRetorno.replace(/-/g, "")
    dataHoje = DateField.dateToString(this.dataAtual,"yyyymmdd")    

    if(dataHoje > dataRetorno){
      this._notificationService.warning(NotificationConst.TITLE_WARNING, "Data de retorno menor que a data atual");
      this.dtDataRetornoHTML.nativeElement.focus()
      return;
    } 
    
    if(Number(this.txtHorarioRetorno.replace(/:/g, "")) <= Number(this.horaFimAtualServidor)){
      this._notificationService.warning(NotificationConst.TITLE_WARNING, "Digite um horário de retorno posterior ao atual.");
      this.txtHorarioRetornoHTML.nativeElement.focus();
      return;
    }

    this.ticketHistorico.dataRetornoProgramado = this.dtDataRetorno.toString();
    this.ticketHistorico.horaRetornoProgramado = this.txtHorarioRetorno + ":00";
    this.ticketHistorico.observacao = !this.txtObservacao ? "" : this.txtObservacao.toString();
    this.ordemServico.ordemServico.ultimoHistorico = this.ticketHistorico;
    this.ordemServico.salvar(false);
    this.modal.hide();

    } catch (error: any) {
      console.error(error);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }
}
