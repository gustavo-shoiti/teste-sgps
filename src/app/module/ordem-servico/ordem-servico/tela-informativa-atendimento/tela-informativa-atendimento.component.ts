import { Component, OnInit, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { TicketHistoricoService } from 'src/app/service/web/ticket-historico.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AmfUtil } from 'src/app/util/amf-util';
import { OrdemServicoComponent } from '../ordem-servico.component';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';

@Component({
  selector: 'app-tela-informativa-atendimento',
  templateUrl: './tela-informativa-atendimento.component.html',
  styleUrls: ['./tela-informativa-atendimento.component.scss']
})
export class TelaInformativaAtendimentoComponent implements OnInit {

  @ViewChild("modal") modal!: ModalBasicComponent;
  codCli: number = 0;
  _atendimentos = new Array();
  telaAnterior!: OrdemServicoComponent;
  carregando = false;

  constructor(private _notificacaoService: NotificationService,
              private _ticketHistoricoService: TicketHistoricoService,
              private _cardManagerService: CardmanagerService) { }

  ngOnInit() {
  }

  open(){
    this._atendimentos = new Array();
    this.modal.show();
    this.listarAtendimento(this.codCli)
    this._cardManagerService.addCard("telaInformativaAtendtimento")
  }

  onClose() {
    this.modal.hide()
    this._cardManagerService.removeCard("telaInformativaAtendtimento");
  }

  private async listarAtendimento(codCliente: number){
    let filtros = new Array();
    filtros.push(new Filtro(FiltroConst.TICKET_HISTORICO_CODIGO_CLIENTE, codCliente.toString()));
    filtros.push(new Filtro(FiltroConst.TICKET_HISTORICO_TIPO_OR, "retorno"+FiltroConst.SEPARADOR_VALORES_FILTRO+"retornoProgramado"+FiltroConst.SEPARADOR_VALORES_FILTRO+"telefone"+FiltroConst.SEPARADOR_VALORES_FILTRO+"webChat"+FiltroConst.SEPARADOR_VALORES_FILTRO+"suporteRemoto"));
    filtros.push(new Filtro(FiltroConst.TICKET_HISTORICO_DATA_FIM_NULL, 'null'));

    try {
      this.carregando = true;
      let res = await this._ticketHistoricoService.listar(filtros);
      if(AmfUtil.validarResponse(res)){
        this._atendimentos = res.data.body;
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
    this.carregando = false;
  }

  async abrirOsTitulo(fkIdCodord: string){
    this.telaAnterior.txtReabrirOS = fkIdCodord;
    this.telaAnterior.buscarOrdemServico(fkIdCodord);
    this.modal.hide();
  }

}
