import { Component, OnInit, ViewChild } from '@angular/core';
import { Option } from 'src/app/model/shared/option';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Usuario } from 'src/app/model/web/usuario';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { ProjetoService } from 'src/app/service/web/projeto.service';
import { TicketChangeService } from 'src/app/service/web/ticket-change.service';
import { UsuarioService } from 'src/app/service/web/usuario.service';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { TableUtil } from 'src/app/util/table-util';
import { Router } from '@angular/router';

export class UsuarioAta {
  nome: String;
  visto: boolean;

  constructor(nome?: String,
    visto?: boolean) {
    this.nome = nome;
    this.visto = visto;
  }
}

@Component({
  selector: 'app-lista-parcipantes-atas',
  templateUrl: './lista-parcipantes-atas.component.html',
  styleUrls: ['./lista-parcipantes-atas.component.scss']
})

export class ListaParcipantesAtasComponent implements OnInit {

  @ViewChild('modal') modal;

  rows = new Array();
  participante = new Array();
  participantesAta = new Array<UsuarioAta>();
  participantesAtaAssinado = new Array<UsuarioAta>();
  milestonesOption = new Array();

  usuario: Usuario;

  atas: string = "";
  projetos: string = "";
  sprint: string = "";

  ticketAta: number;

  tableConfig = TableUtil.getConfig();

  atasOption: Option[] = [{ value: 'SP1/2', label: "Ata-SP1/SP2" },
  { value: 'RETROSPECTIVA', label: "Ata-Retrospectiva" },
  { value: 'ALTERACAO TICKET', label: "Ata-Alteração de Ticket" },
  { value: 'REVIEW', label: "Ata-REVIEW" }]

  sprintOption: Option[] = [{ value: '1', label: "1" },
  { value: '2', label: "2" },
  { value: '3', label: "3" },
  { value: '4', label: "4" }]

  constructor(private _ticketchangeService: TicketChangeService,
    private _notificacaoService: NotificationService,
    private _usuarioService: UsuarioService,
    private _projetoService: ProjetoService,
    private _usuarioStorage: UsuarioStorageService,
    private _router: Router) {
    this.usuario = this._usuarioStorage.get();
  }

  ngOnInit() {
    this.modal.show();
    this.listarMilestones();
    this.listarParticipantes();
  }

  async abrirAta(event) {
    if (event.type == "dblclick") {
      window.open("http://projetos.sgsistemas.com.br/sgsistemas/ticket/" + this.ticketAta, '_blank');
    }
  }

  onClosed() {
    this._router.navigate(['/home']);
  }

  onGetMessages() {
    return TableUtil.getMessagesDefault();
  }

  async localizarAtaProjeto() {
    try {
      let res = await this._ticketchangeService.localizarAtaProjeto(this.projetos, this.atas, this.sprint);
      if (AmfUtil.validarResponse(res)) {
        this.ticketAta = res.data.body
        await this.localizarParticipantesAtaAssinado();
      }
    } catch (error) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async listarMilestones() {
    let filtros = new Array<Filtro>();
    filtros.push(new Filtro(FiltroConst.MILESTONE_COMPLETED, "0"));
    filtros.push(new Filtro(FiltroConst.MILESTONE_DUE, "0"));
    filtros.push(new Filtro(FiltroConst.PROJETO_ID_EQUIPE, (this.usuario.equipeSelecionada.equipe ? this.usuario.equipeSelecionada.equipe.id : this.usuario.equipes[0].equipe.id).toString()));

    try {
      let res = await this._projetoService.listlistarMilestonear(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.milestonesOption = res.data.body.map(milestone => new Option(`${milestone.name}`, milestone.name));
      }
    } catch (error) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async localizarParticipantesAtaAssinado() {
    this.participantesAtaAssinado = new Array();

    try {
      let res = await this._ticketchangeService.localizarParticipantesAtaAssinado(this.ticketAta);
      if (AmfUtil.validarResponse(res)) {
        res.data.body.ticket.forEach(user => {
          if (user.newvalue.toLocaleLowerCase().indexOf("visto") != -1) {
            let part = new UsuarioAta;
            part.nome = user.author;
            part.visto = false;
            this.participantesAtaAssinado.push(part)
          }
        });
        await this.localizarParticipantes();
      }
    } catch (error) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async localizarParticipantes() {
    try {
      let res = await this._ticketchangeService.localizarParticipantesAta(this.ticketAta);
      this.participantesAta = new Array();
      if (AmfUtil.validarResponse(res)) {
        this.participante.forEach(partici => {
          if (res.data.body.indexOf(partici.nome) != -1) {
            let part = new UsuarioAta;
            part.nome = partici.nome;
            part.visto = false;
            this.participantesAta.push(part);
          }
        });

        this.participantesAtaAssinado.forEach(partAtaAss => {
          this.participantesAta.forEach(part => {
            let usuario: string = partAtaAss.nome.substring(0, partAtaAss.nome.indexOf('.') == -1 ? partAtaAss.nome.length : partAtaAss.nome.indexOf('.'))
            if (usuario.length > 0 && part.nome.normalize('NFD').replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase().toString().indexOf(usuario) != -1) {
              part.visto = true;
            }
          })
        })
      }
    } catch (error) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  async listarParticipantes() {
    let filtros = new Array<Filtro>();
    filtros.push(new Filtro(FiltroConst.USUARIO_EQUIPE, '1'));
    filtros.push(new Filtro(FiltroConst.USUARIO_BLOQUEADO, "N"));

    try {
      let res = await this._usuarioService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.participante = Object.assign(new Array(), res.data.body);
      }
    } catch (error) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

}
