import { Component } from '@angular/core';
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
  titulo: string = "";
  tituloFeriado: string = "";

  _arrayOrdensServico: OrdemServico[] = [];
  ordemServico: OrdemServico[] = [];
  _arrayAuditoriaAlarme = new Array();
  feriados: any[] = [];

  projeto: Projeto = new Projeto();
  ticket: Ticket = new Ticket();

  loadSave: boolean = false
  visible: boolean = false;

  _tableConfig = TableUtil.getConfig();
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

    let dataOrdemServico: string;
    let dataOrdemServicoDate;
    let dataOrdemServicoArray;

    this._arrayOrdensServico.forEach(ordemServico => {
      dataOrdemServico = ordemServico.data;
      dataOrdemServicoArray = dataOrdemServico.split('/');
      dataOrdemServicoDate = new Date(dataOrdemServicoArray[2] + '-' + dataOrdemServicoArray[1] + '-' + dataOrdemServicoArray[0]);
      ordemServico.data = DateField.dateFormat('yyyy-mm-dd', ordemServico.data);
    });
    this.listarFeriados();
    this.visible = true;
  }

  mudarData(row: any, data: string) {
    let dateFormat = DateField.dateFormat('dd/mm/yy', data);
    this._arrayOrdensServico.forEach(ordemServico => {
      if (row.ticket.summary == ordemServico.ticket.summary) {
        ordemServico.ticket.summary = StringUtil.trim(ordemServico.ticket.summary).substring(0, StringUtil.trim(ordemServico.ticket.summary).length - 8) + dateFormat;
        ordemServico.suptec.descricao2 = dateFormat;
        ordemServico.data = data;
      }
    });
  }

  async listarFeriados() {
    try {
      let res = await this._feriadoService.listarParaApontamento(this.projeto.dtInicioProj, this.projeto.dtFimProj);
      this.feriados = res.data.body;
      this.tituloFeriado = "";
      if (this.feriados.length > 0) {
        this.onResultListarFeriados();
      }
    } catch (e: any) {
      console.error(e);
      this._notificationService.error(NotificationConst.TITLE_DEFAULT, e.message);
    }
  }

  isFeriado(row: any): boolean {
    let dataTicket = DateField.dateFormat("dd/mm/yyyy", row.data);
    for (let i = 0; i < this.feriados.length; i++) {
      if (dataTicket == this.feriados[i].data) {
        return true
      }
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

  async abrirOS() {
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
      if (expressao.test(ordemServico.ticket.summary)) {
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
    } catch (e: any) {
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
