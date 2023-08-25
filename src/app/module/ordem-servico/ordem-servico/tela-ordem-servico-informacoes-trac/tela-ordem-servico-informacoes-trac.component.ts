import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FiltroConst } from 'src/app/const/filtro-const';
import { NotificationConst } from 'src/app/const/notification-const';
import { Filtro } from 'src/app/model/filtro/filtro';
import { Option } from 'src/app/model/shared/option';
import { Ticket } from 'src/app/model/trac/ticket';
import { OrdemServico } from 'src/app/model/web/ordem-servico';
import { OSTestadaObservacao } from 'src/app/model/web/ostestada-observacao';
import { Usuario } from 'src/app/model/web/usuario';
import { UsuarioFiltro } from 'src/app/model/web/usuario-filtro';
import { AlertService } from 'src/app/service/shared/alert.service';
import { NotificationService } from 'src/app/service/shared/notification.service';
import { OrdemServicoService } from 'src/app/service/web/ordem-servico.service';
import { TracService } from 'src/app/service/web/trac.service';
import { UsuarioFiltroService } from 'src/app/service/web/usuario-filtro.service';
import { ModalBasicComponent } from 'src/app/shared/modal-basic/modal-basic.component';
import { UsuarioStorageService } from 'src/app/storage/web/usuario-storage.service';
import { AmfUtil } from 'src/app/util/amf-util';
import { OrdemServicoComponent } from '../ordem-servico.component';

@Component({
  selector: 'app-tela-ordem-servico-informacoes-trac',
  templateUrl: './tela-ordem-servico-informacoes-trac.component.html',
  styleUrls: ['./tela-ordem-servico-informacoes-trac.component.scss']
})
export class TelaOrdemServicoInformacoesTracComponent implements OnInit {

  @ViewChild('modal') modal!: ModalBasicComponent;
  @ViewChild('cmbTipoHTML', { static: false }) cmbTipoHTML!: ElementRef;

  _cmbTipo = new Array();
  cmbTipo: string = "";
  _cmbMilestone = new Array();
  cmbMilestone: string = "";
  _cmbPrioridade = new Array();
  cmbPrioridade: string = "";

  txtMotivo: string = "";
  tipoFiltroTipoSelecionado: string = "";
  valorFiltroTipoSelecionado: string = "";
  tipoFiltroMillestoneSelecionado: string = "";
  valorFiltroMillestoneSelecionado: string = "";
  produto: string = "";
  txtTesteAutomatizado: string = "";

  isNP: boolean = false;
  isErro: boolean = false;
  botaoJaClicado: boolean = false;
  enterJaPressionado: boolean = false;
  vezesSalvas: number = 0;
  imprimirEmSeguida: boolean = false;
  isTesteAutomatizado: boolean = false;
  eventoF3: boolean = true;

  erroSelect: string = "";

  ticket: Ticket = new Ticket;
  ordemServico: OrdemServico = new OrdemServico;

  ordemServicoComponent!: OrdemServicoComponent;
  osTestadaObservacao: OSTestadaObservacao = new OSTestadaObservacao();

  constructor(private _notificacaoService: NotificationService,
    private _tracService: TracService,
    private _usuarioStorage: UsuarioStorageService,
    private _ordemServicoService: OrdemServicoService,
    private _alertService: AlertService,
    private _ususarioFiltroService: UsuarioFiltroService) { }

  ngOnInit() {
  }

  open() {
    this.modal.show();
    this.listarTipo();
    this.listarPrioridade();
  }

  private async listarTipo() {
    try {
      let res = await this._tracService.listarTicketType()
      if (AmfUtil.validarResponse(res)) {
        this._cmbTipo = res.data.body.map(
          (tipo: any) => new Option(`${tipo.name}`, tipo.name)
        );
        this.cmbTipo = "";
        this.listarMilestone();
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async listarMilestone() {
    try {
      let res = await this._tracService.listarMilestone(new Array(new Filtro(FiltroConst.MILESTONE_COMPLETED, "0")))
      if (AmfUtil.validarResponse(res)) {
        this._cmbMilestone = res.data.body.map(
          (milestone: any) => new Option(`${milestone.name}`, milestone.name)
        );
      }
      this.cmbMilestone = "";
      this.selecionarFiltroPadraoDoUsuario();
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private selecionarFiltroPadraoDoUsuario() {
    if (this._usuarioStorage.get().filtros != null && this._usuarioStorage.get().filtros.length > 0) {
      this._usuarioStorage.get().filtros.forEach(usuarioFiltro => {
        if (usuarioFiltro.nomeTela == UsuarioFiltro.TELA_ORDEM_SERVICO_INFORMACOES_TRAC) {
          if (usuarioFiltro.nomeFiltro == UsuarioFiltro.TIPO_ORDEM_SERVICO) {
            this.cmbTipo = usuarioFiltro.valorFiltro;
            console.log('cmbTipo ', this.cmbTipo);

          } else if (usuarioFiltro.nomeFiltro == UsuarioFiltro.MILLESTONE) {
            this.cmbMilestone = usuarioFiltro.valorFiltro;
          }
        }
      });
    }
    this.cmbTipo_changeHandler();
  }

  private async listarPrioridade() {
    try {
      let ordenacaoTelaOrdemServico: boolean = true;
      let res = await this._tracService.listarPriority(ordenacaoTelaOrdemServico)
      if (AmfUtil.validarResponse(res)) {
        this._cmbPrioridade = res.data.body.map(
          (prioridade: any) => new Option(`${prioridade.name}`, prioridade.name)
        );
      }
      this.cmbPrioridade = "";
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  salvar() {
    if (this.botaoJaClicado) {
      return;
    }

    this.botaoJaClicado = true;

    if (this.cmbTipo == "" || this.cmbPrioridade == "" || this.cmbMilestone == "") {
      this._notificacaoService.warning(NotificationConst.TITLE_DEFAULT, "Preencha o campo " + (this.cmbTipo == "" ? "Tipo " : "") + (this.cmbPrioridade == "" ? "Prioridade " : "") + (this.cmbMilestone == "" ? "Milestone" : ""));
      this.cmbTipoHTML.nativeElement.focus();
      this.botaoJaClicado = false;
      this.enterJaPressionado = false;
      return;
    }

    if (this.isNP && this.txtMotivo.length < 10) {
      this._notificacaoService.warning(NotificationConst.TITLE_WARNING, "O Campo Motivo deve ter no mínimo 10 caracteres.");
      this.botaoJaClicado = false;
      this.enterJaPressionado = false;
      return;
    }

    if (this.isErro && this.erroSelect == "") {
      this._notificacaoService.warning(NotificationConst.TITLE_WARNING, "O local do erro é obrigatorio quando o Ticket é um erro!");
      this.botaoJaClicado = false;
      this.enterJaPressionado = false;
      return;
    }

    this.ticket = new Ticket;
    this.ticket.id = this.ordemServico.id;
    this.ticket.type = this.cmbTipo;
    this.ticket.priority = this.cmbPrioridade;
    this.tipoFiltroTipoSelecionado = FiltroConst.TICKET_TIPO;
    this.valorFiltroTipoSelecionado = this.cmbTipo;

    this.ticket.owner = this._usuarioStorage.get().login;
    this.ticket.reporter = this._usuarioStorage.get().login;
    this.ticket.component = this.produto;
    this.ticket.milestone = this.cmbMilestone;
    this.tipoFiltroMillestoneSelecionado = FiltroConst.TICKET_MILESTONE;
    this.valorFiltroMillestoneSelecionado = this.cmbMilestone;
    this.ticket.status = Ticket.STATUS_NEW;
    this.ticket.summary = this.ordemServicoComponent.txtDescricaoServico;
    this.ticket.description = "Considerar a descricao do ticket.";
    let keywords: String = this.ordemServicoComponent.formularioCliente.controls['txtCliente'].value;
    keywords = keywords.substring(0, keywords.search("-")) + " - " + keywords.substring(keywords.search("-") + 1, keywords.length);
    this.ticket.keywords = keywords.toString();
    this.ticket.sla = this.ordemServicoComponent.formularioOs.controls['txtPrioridadeSLA'].value;
    this.ordemServico.suptec.codticket = this.ordemServico.id.toString();

    if (this.isErro) {
      this.ticket.localErro = this.erroSelect;
    }

    if (this.isNP) {
      this.ticket.motivo = this.txtMotivo;
    }

    this.ordemServico.ticket = this.ticket;
    this.ordemServico.suptec.integraComTrac = "S";

    if (this.isTesteAutomatizado && this.txtTesteAutomatizado.length > 0) {
      this.salvarOSComTesteComFiltro();
    } else {
      this.salvarOSEFiltro();
    }

  }

  private async salvarOSComTesteComFiltro() {
    this.osTestadaObservacao.fkIdOrdemServico = this.ordemServico.id;
    this.osTestadaObservacao.observacao = this.txtTesteAutomatizado;

    try {
      let res = await this._ordemServicoService.salvarobservacaoOSTestada(this.osTestadaObservacao)
      if (AmfUtil.validarResponse(res)) {
        this.salvarOSEFiltro();
      } else {
        this._alertService.message(NotificationConst.TITLE_DEFAULT, "Não salvou filtro de teste!")
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }

  }

  private async salvarOSEFiltro() {
    let usuarioFiltro: UsuarioFiltro = new UsuarioFiltro();
    usuarioFiltro.fkIdWebUsuario = this._usuarioStorage.get().id;
    usuarioFiltro.nomeTela = UsuarioFiltro.TELA_ORDEM_SERVICO_INFORMACOES_TRAC;
    usuarioFiltro.nomeFiltro = UsuarioFiltro.TIPO_ORDEM_SERVICO;
    usuarioFiltro.valorFiltro = this.tipoFiltroTipoSelecionado + UsuarioFiltro.SEPARADOR_VALORES + this.valorFiltroTipoSelecionado;

    try {
      let res = await this._ususarioFiltroService.salvar(usuarioFiltro)
      if (AmfUtil.validarResponse(res)) {
        this.onResultSalvarTipoOrdemServico();
      } else {
        this._alertService.message(NotificationConst.TITLE_DEFAULT, "Não salvou filtro de tipo de ticket!")
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async onResultSalvarTipoOrdemServico() {
    let usuarioFiltro: UsuarioFiltro = new UsuarioFiltro();
    usuarioFiltro.fkIdWebUsuario = this._usuarioStorage.get().id;
    usuarioFiltro.nomeTela = UsuarioFiltro.TELA_ORDEM_SERVICO_INFORMACOES_TRAC;
    usuarioFiltro.nomeFiltro = UsuarioFiltro.MILLESTONE;
    usuarioFiltro.valorFiltro = this.tipoFiltroMillestoneSelecionado + UsuarioFiltro.SEPARADOR_VALORES + this.valorFiltroMillestoneSelecionado;

    try {
      let res = await this._ususarioFiltroService.salvar(usuarioFiltro);
      if (AmfUtil.validarResponse(res)) {
        this.onResultSalvarMilestone();
      } else {
        this._alertService.message(NotificationConst.TITLE_DEFAULT, "Não salvou filtro de milestone!")
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private async onResultSalvarMilestone() {
    let filtros = new Array();
    filtros.push(new Filtro(FiltroConst.USUARIO_FILTRO_ID_USUARIO, this._usuarioStorage.get().id.toString()));

    try {
      let res = await this._ususarioFiltroService.listar(filtros);
      if (AmfUtil.validarResponse(res)) {
        this.onResultListarUsuarioFiltro(res)
      } else {
        this._alertService.message(NotificationConst.TITLE_DEFAULT, "Falha ao listar filtros de usuário!")
      }
    } catch (error: any) {
      console.error(error);
      this._notificacaoService.error(NotificationConst.TITLE_DEFAULT, error.message);
    }
  }

  private onResultListarUsuarioFiltro(res: any) {
    let usuario: Usuario = this._usuarioStorage.get();
    usuario.filtros = res.data.body;
    this._usuarioStorage.set(usuario);

    this.ordemServicoComponent.salvar(false, this.imprimirEmSeguida, this.eventoF3);
  }

  SGFilterComboBox_keyDownHandler(campo: string) {
    if (!this.enterJaPressionado) {
      switch (campo) {
        case "txtMotivo":
          this.enterJaPressionado = true;
          this.salvar();
          break;
        default:
          if (!this.isNP && campo == "cmbPrioridade") {
            this.enterJaPressionado = true;
            this.salvar();
          }
          break;
      }
    }
  }

  cmbTipo_changeHandler() {
    this.isNP = false;
    this.isErro = false;
    this.isTesteAutomatizado = false;
    this.erroSelect = "";
    this.txtTesteAutomatizado = "";

    console.log('tipo', this.cmbTipo);

    if (this.cmbTipo != "" && this.cmbTipo == Ticket.TIPO_NP) {
      this.isNP = true;
    } else if (this.cmbTipo != "" && (this.cmbTipo == Ticket.TIPO_ERRO || this.cmbTipo == Ticket.TIPO_ERRO_PARADA ||
      this.cmbTipo == Ticket.TIPO_ERRO_RETORNO)) {
      this.isErro = true;
    }
  }
}
