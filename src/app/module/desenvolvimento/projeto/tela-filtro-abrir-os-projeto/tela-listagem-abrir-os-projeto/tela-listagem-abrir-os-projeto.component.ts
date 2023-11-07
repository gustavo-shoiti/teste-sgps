import { Component, OnInit, ViewChild } from '@angular/core';
import { NotificationConst } from 'src/app/const/notification-const';
import { Ticket } from 'src/app/model/trac/ticket';
import { Auditoria } from 'src/app/model/web/auditoria';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { Projeto } from 'src/app/model/web/projeto';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { AuditoriaService } from 'src/app/service/web/auditoria.service';
import { FeriadoService } from 'src/app/service/web/feriado.service';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { DateField } from 'src/app/util/date-field-util';
import { StringUtil } from 'src/app/util/string-util';
import { TableUtil } from 'src/app/util/table-util';

@Component({
  selector: 'app-tela-listagem-abrir-os-projeto',
  templateUrl: './tela-listagem-abrir-os-projeto.component.html',
  styleUrls: ['./tela-listagem-abrir-os-projeto.component.scss']
})
export class TelaListagemAbrirOsProjetoComponent {
  // @ViewChild('modal') modal;

  titulo: String = "";
  tituloFeriado: String = "";

  _arrayOrdensServico: OrdemServico[] = [];
  ordenServico: OrdemServico[] = [];
  _arrayAuditoriaAlarme = new Array();

  feriados: any[] = [];

  projeto: Projeto = new Projeto();
  ticket: Ticket = new Ticket();

  loadSave: boolean = false

  _tableConfig = TableUtil.getConfig();

  visible = false;

  constructor(private _feriadoService: FeriadoService,
    private _ordemServicoService: OrdemServicoService,
    private _alertService: AlertService,
    private _auditoriaService: AuditoriaService,
    private _notificationService: NotificationService) { }

  open(projeto: Projeto, arrayOrdensServico: OrdemServico[]) {
    this._arrayOrdensServico = arrayOrdensServico;
    this.carregarInformacoes();

    this.titulo = projeto.milestoneAtivo;
    this.projeto = projeto;

    let dataOrdenServico: String;
    let dataOrdenServicoDate;
    let dataOrdenServicoArray;

    this._arrayOrdensServico.forEach(ordenServico => {
      dataOrdenServico = StringUtil.trim(ordenServico.descricaoOS).substr(StringUtil.trim(ordenServico.descricaoOS).length - 10, StringUtil.trim(ordenServico.descricaoOS).length);
      dataOrdenServicoArray = dataOrdenServico.split('/');
      dataOrdenServicoDate = new Date(dataOrdenServicoArray[2] + '-' + dataOrdenServicoArray[1] + '-' + dataOrdenServicoArray[0]);
      ordenServico.data = DateField.dateFormat('yyyy-mm-dd', (dataOrdenServicoArray[2] + '-' + dataOrdenServicoArray[1] + '-' + dataOrdenServicoArray[0])).toString();
    });

    this.listarFeriados();

    this.visible = true;
  }

  onActivate(row: any){

  }
  mudarData(row: any, data: string) {
    let descricaoOS: String = "";
    this._arrayOrdensServico.forEach(ordenServico => {

      if (row.descricaoOS == ordenServico.descricaoOS) {
        descricaoOS = ordenServico.descricaoOS.slice(0, -10);
        let dataF = new Date(data);

        ordenServico.descricaoOS = descricaoOS + '' + DateField.dateFormat('dd/mm/yyyy', data);
      }
    });
  }

  async listarFeriados() {
    try {
      let res = await this._feriadoService.listarParaApontamento(this.projeto.dtInicioProj, this.projeto.dtFimProj);
      this.feriados = res.data.body;
      this.tituloFeriado = "";
      if(this.feriados.length > 0){
        this.onResultListarFeriados();
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  isFeriado(row: any): boolean{
    let value = row.ticket.summary?? "";


    console.log(value);

    let dataTicket: string = StringUtil.trim( value ).substr( StringUtil.trim( value ).length - 8, StringUtil.trim( value ).length );

    console.log(dataTicket);

    for (let i = 0; i < this.feriados.length; i++) {
      if(dataTicket == this.feriados[i].data)
        return true
    }
    return false
  }

  onResultListarFeriados() {
    let feriados: any;
    this.tituloFeriado = "Feriados - "
    for (let i = 0; i < this.feriados.length; i++) {
      feriados = this.feriados[i];
      this.tituloFeriado += feriados.data + "  ";
    }
  }

  carregarInformacoes() {
    if (this._arrayOrdensServico.length == 0) {
      return;
    }
    this.ticket = this._arrayOrdensServico[0].ticket as Ticket;
  }

  async btnAbrirOS_clickHandler() {
    this.loadSave = true;
    try {
      await this._ordemServicoService.salvarLista(this._arrayOrdensServico);
      this.onResultSalvar();

    } catch (e: any) {
      this.loadSave = false;
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  onResultSalvar() {
    let expressao: RegExp = /AUDITORIA DE GC - /;
    this._arrayOrdensServico.forEach((ordemServico: OrdemServico) => {
      if (expressao.test(ordemServico.descricaoOS)) {
        let auditoria: Auditoria = new Auditoria();
        auditoria.fkIdProjeto = this.projeto.id;
        auditoria.realizado = 'N';
        auditoria.summaryTicket = ordemServico.ticket.summary;
        auditoria.data = ordemServico.suptec.descricao2;
        this._arrayAuditoriaAlarme.push(auditoria);
      }
    });

    this.salvaAuditoriaAlarme();
  }

  async salvaAuditoriaAlarme() {
    try {
      await this._auditoriaService.salvar(this._arrayAuditoriaAlarme);
    }catch(e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    } finally {
      this.loadSave = false;
      this._alertService.message(`Confirmação`, `Ordens de Serviços abertas com sucesso!`);
      this.hide();
    }
}

  onGetMessages() {
    return TableUtil.getMessagesDefault();
  }

  hide() {
    this.visible = false;
    this._arrayOrdensServico = [];

  }

}
