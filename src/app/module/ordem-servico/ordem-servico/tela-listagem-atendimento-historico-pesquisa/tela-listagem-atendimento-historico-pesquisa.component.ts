import { Component, OnInit, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { TipoAtendimento } from 'src/app/const/tipo-atendimento';
import { Filtro } from 'src/app/model/filtro/filtro';
import { TicketHistorico } from 'src/app/model/web/ticket-historico';
import { CardmanagerService } from 'src/app/service/sgps/cardmanager.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { TicketHistoricoService } from 'src/app/service/web/ticket-historico.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { AmfUtil } from 'src/app/util/amf-util';


@Component({
  selector: 'app-tela-listagem-atendimento-historico-pesquisa',
  templateUrl: './tela-listagem-atendimento-historico-pesquisa.component.html',
  styleUrls: ['./tela-listagem-atendimento-historico-pesquisa.component.scss']
})
export class TelaListagemAtendimentoHistoricoPesquisaComponent implements OnInit {

  @ViewChild('modal') modal!: ModalBasicComponent;

  dtDataAtualizacaoDe: string = "";
  dtDataAtualizacaoAte : string = "";
  cmbTipoAtendimento: string = "";
  idOS: string = "";
  txtProcurarPor: string = ""
  cmbFiltros: string = "";

  ticketHistorico: TicketHistorico = new TicketHistorico();

  editarAtendimento = false;

  _tipoDeAtendimento = new Array(
    { valor: TipoAtendimento.VALOR_NENHUM, label: TipoAtendimento.LABEL_NENHUM },
    { valor: TipoAtendimento.VALOR_TELEFONE, label: TipoAtendimento.LABEL_TELEFONE },
    { valor: TipoAtendimento.VALOR_WEBCHAT, label: TipoAtendimento.LABEL_WEBCHAT },
    { valor: TipoAtendimento.VALOR_WHATSAPP, label: TipoAtendimento.LABEL_WHATSAPP },
    { valor: TipoAtendimento.VALOR_SUPORTEREMOTO, label: TipoAtendimento.LABEL_SUPORTEREMOTO },
    { valor: TipoAtendimento.VALOR_RETORNO, label: TipoAtendimento.LABEL_RETORNO },
    { valor: TipoAtendimento.VALOR_RETORNOPROGRAMADO, label: TipoAtendimento.LABEL_RETORNOPROGRAMADO });

  _gdAtendimentoHistorico = new Array();

  constructor(private _ticketHistoricoService: TicketHistoricoService,
              private _notificacaoService: NotificationService,
              private _cardManagerService: CardmanagerService) { }

  ngOnInit() {
  }

  open(){
    this.txtProcurarPor = this.idOS;
    this.lista();
    this.modal.show();
    this._cardManagerService.addCard("modalListagemAtendimentoHistoricoPesquisa")
  }

  onClose() {
    this.modal.hide()
    this._cardManagerService.removeCard("modalListagemAtendimentoHistoricoPesquisa");
  }

  async lista(){
    var filtro = new Array();

    if( this.txtProcurarPor != "" ) {
      filtro.push(new Filtro(FiltroConst.TICKET_HISTORICO_CODIGO_ORDEM_SERVICO, this.txtProcurarPor.toString()));
    }

    try {
      let res = await this._ticketHistoricoService.listar(filtro);
      if(AmfUtil.validarResponse(res)){
        this._gdAtendimentoHistorico = res.data.body;
      }
    } catch (error: any) {
      console.error(error)
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }

  }

  fecharEditarAtendimento(){
    this.editarAtendimento = this.editarAtendimento ? false : true;
  }

  alterarTipoAtendimento(row: any){
    this.editarAtendimento = true;

    this.ticketHistorico = Object.assign(new TicketHistorico(), row);
    this.cmbTipoAtendimento = row.tipoAtendimento;
  }

  async salvar() {
    if (this.cmbTipoAtendimento == "") {
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, "Insira algum tipo de atendimento!");
      return;
    }

    this.ticketHistorico.tipoAtendimento = this.cmbTipoAtendimento.toString();

    try {
      let res = await this._ticketHistoricoService.alterarHistorico(this.ticketHistorico);
      if(AmfUtil.validarResponse(res)){

        this.cmbTipoAtendimento = "";
        this.editarAtendimento = false;

				this.lista();
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error);
    }
  }

}
